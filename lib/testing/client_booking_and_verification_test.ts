import assert from 'assert';
import fs from 'fs';
import path from 'path';

// 1. Load environment variables
const envContent = fs.readFileSync(path.resolve(process.cwd(), '.env.local'), 'utf8');
for (const line of envContent.split('\n')) {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    const key = match[1].trim();
    const val = match[2].trim().replace(/^["']|["']$/g, '');
    process.env[key] = val;
  }
}

import { createClient } from '@supabase/supabase-js';
import { POST as createRequestPost } from '../../app/api/requests/route';
import { PATCH as updateStatusPatch } from '../../app/api/requests/[id]/status/route';
import { POST as assignWorkerPost } from '../../app/api/requests/[id]/assign/route';
import { calculateDistanceKm, matchServiceOrTrade, matchDistrict } from '../../lib/matching/algorithm';
import { getDistrictCoordinates } from '../../lib/constants';
import { dataStore } from '../../lib/data/store';
import { NextRequest } from 'next/server';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function runTests() {
  console.log('=== CLIENT BOOKING & VERIFIED CUSTOMER COLUMN COMPREHENSIVE TEST ===\n');

  let testTrackingToken: string | null = null;
  let testRequestId: string | null = null;
  const testPhone = '9876543210';

  try {
    // -------------------------------------------------------------
    // Test 1: Client Booking Insertion Into Supabase
    // -------------------------------------------------------------
    console.log('--- 1. Testing Client Booking Creation & Supabase Storage ---');
    const mockBookingPayload = {
      customer_name: 'Test Booking Client',
      customer_phone: testPhone,
      requester_type: 'client',
      service_name: 'Interior Design',
      service_id: 'srv-interior',
      category_name: 'Interior Design',
      description: 'Comprehensive interior design consultation',
      formatted_address: 'Perundurai Road, Erode, Tamil Nadu',
      district: 'Erode',
      latitude: 11.341,
      longitude: 77.7172,
      preferred_date: new Date().toISOString().split('T')[0],
      preferred_time_slot: 'Today (Within 2 Hours)',
    };

    const req = new NextRequest('http://localhost:3000/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mockBookingPayload),
    });

    const response = await createRequestPost(req);
    const json = await response.json();

    assert.strictEqual(response.status, 200, `Booking creation must return 200, got ${response.status}`);
    assert.strictEqual(json.success, true, 'Booking response must indicate success');
    assert.ok(json.data.request_number, 'Generated booking must have a request_number');
    assert.ok(json.data.tracking_token, 'Generated booking must have a tracking_token');

    testTrackingToken = json.data.tracking_token;
    testRequestId = json.data.full_request?.id || null;

    console.log(`Generated Booking: Request #${json.data.request_number}, Token: ${testTrackingToken}, ID: ${testRequestId}`);

    // Verify it is actually stored in Supabase service_requests table
    const { data: dbRecord, error: dbErr } = await supabase
      .from('service_requests')
      .select('*')
      .eq('tracking_token', testTrackingToken)
      .maybeSingle();

    assert.ok(!dbErr, `Supabase select must not error: ${dbErr?.message}`);
    assert.ok(dbRecord, 'Client booking MUST be permanently saved in Supabase service_requests');
    assert.strictEqual(dbRecord.customer_name, 'Test Booking Client');
    assert.strictEqual(dbRecord.status, 'NEW');
    assert.strictEqual(dbRecord.customer_confirmed, false);
    console.log('✅ PASSED: Client booking is successfully stored in Supabase service_requests');

    // -------------------------------------------------------------
    // Test 2: Customer Phone Interview Verification & Status Update
    // -------------------------------------------------------------
    console.log('\n--- 2. Testing Customer Verification Status Update & Supabase Sync ---');
    const verifyReq = new NextRequest(`http://localhost:3000/api/requests/${encodeURIComponent(dbRecord.id)}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-portal': 'true',
      },
      body: JSON.stringify({
        status: 'CUSTOMER_CONFIRMED',
        note: 'Customer called and verified requirements in Erode',
      }),
    });

    const patchRes = await updateStatusPatch(verifyReq, {
      params: Promise.resolve({ id: dbRecord.id }),
    });
    const patchJson = await patchRes.json();

    assert.strictEqual(patchRes.status, 200, `Status update must return 200, got ${patchRes.status}`);
    assert.strictEqual(patchJson.success, true, 'Status update must indicate success');
    assert.strictEqual(patchJson.data.status, 'CUSTOMER_CONFIRMED');
    assert.strictEqual(patchJson.data.customer_confirmed, true);

    // Verify update was synced to Supabase database
    const { data: updatedDbRecord, error: updateErr } = await supabase
      .from('service_requests')
      .select('*')
      .eq('id', dbRecord.id)
      .maybeSingle();

    assert.ok(!updateErr, `Supabase fetch updated record error: ${updateErr?.message}`);
    assert.ok(updatedDbRecord, 'Updated record must exist in Supabase');
    assert.strictEqual(updatedDbRecord.status, 'CUSTOMER_CONFIRMED', 'Status in Supabase must be CUSTOMER_CONFIRMED');
    assert.strictEqual(updatedDbRecord.customer_confirmed, true, 'customer_confirmed in Supabase must be TRUE');
    assert.ok(updatedDbRecord.customer_confirmed_at, 'customer_confirmed_at must be populated with timestamp');
    console.log('✅ PASSED: Customer verification persists status and customer_confirmed: true in Supabase');

    // -------------------------------------------------------------
    // Test 3: Verified Customers Column / Filter Logic Verification
    // -------------------------------------------------------------
    console.log('\n--- 3. Testing Verified Customer Column Partitioning ---');
    const { data: allReqs } = await supabase.from('service_requests').select('*');
    assert.ok(Array.isArray(allReqs) && allReqs.length > 0, 'Database must contain requests');

    const verifiedList = allReqs.filter(
      (r) =>
        r.customer_confirmed ||
        r.status === 'CUSTOMER_CONFIRMED' ||
        r.status === 'MATCHING' ||
        r.status === 'WORKER_CONTACTING'
    );
    const newInquiriesList = allReqs.filter(
      (r) => r.status === 'NEW' || r.status === 'CUSTOMER_TO_CALL'
    );

    assert.ok(
      verifiedList.some((r) => r.id === dbRecord.id),
      'The confirmed request must be present in the Verified Customers column/list'
    );
    assert.ok(
      !newInquiriesList.some((r) => r.id === dbRecord.id),
      'The confirmed request must NOT be in the New Inquiries list'
    );
    console.log(`✅ PASSED: Confirmed request correctly moves into Verified Customers (${verifiedList.length}) and out of New Inquiries (${newInquiriesList.length})`);

    // -------------------------------------------------------------
    // Test 4: Verification Refinement Flow (Category & Location)
    // -------------------------------------------------------------
    console.log('\n--- 4. Testing Client Verification Refinements (Category & District) ---');
    const refinementReq = new NextRequest(`http://localhost:3000/api/requests/${encodeURIComponent(dbRecord.id)}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-portal': 'true',
      },
      body: JSON.stringify({
        status: 'CUSTOMER_CONFIRMED',
        note: 'Customer confirmed requirement on phone: Needs Electrical Works in Erode North',
        service_name: 'Electrical Works & Rewiring',
        service_id: 'srv-electrical',
        district: 'Erode',
        formatted_address: 'Brough Road, Erode North, Tamil Nadu',
      }),
    });

    const refRes = await updateStatusPatch(refinementReq, {
      params: Promise.resolve({ id: dbRecord.id }),
    });
    const refJson = await refRes.json();
    assert.strictEqual(refRes.status, 200);
    assert.strictEqual(refJson.data.service_name, 'Electrical Works & Rewiring');
    assert.strictEqual(refJson.data.district, 'Erode');
    assert.strictEqual(refJson.data.formatted_address, 'Brough Road, Erode North, Tamil Nadu');
    console.log('✅ PASSED: Client verification allows updating category & location based on phone interview');

    // -------------------------------------------------------------
    // Test 5: Matching & Technician Assignment Based on Location & Category
    // -------------------------------------------------------------
    console.log('\n--- 5. Testing Technician Location & Category Matching Algorithm ---');
    // Ensure test technician exists in dataStore
    const testTech = dataStore.registerWorker({
      full_name: 'Murugan Electricals',
      phone: '9865012345',
      skills: ['Electrical Works & Rewiring', 'Wiring', 'Inverter Installation'],
      service_ids: ['srv-electrical'],
      district: 'Erode',
      base_location_name: 'Erode City',
      latitude: 11.341,
      longitude: 77.7172,
      service_radius_km: 30,
      service_area_names: ['Erode City', 'Perundurai'],
      experience_years: 6,
      verification_status: 'verified',
      availability: 'available',
    });

    // Test location distance calculation
    const custCoords = getDistrictCoordinates('Erode');
    const techCoords = getDistrictCoordinates(testTech.district);
    const distanceKm = calculateDistanceKm(custCoords.lat, custCoords.lon, techCoords.lat, techCoords.lon);
    assert.ok(typeof distanceKm === 'number', 'Distance should be a valid number');

    // Test trade match
    const isTradeMatch = matchServiceOrTrade(testTech.skills, testTech.service_ids, 'Electrical Works & Rewiring');
    assert.strictEqual(isTradeMatch, true, 'Murugan must match Electrical Works & Rewiring');

    // Test district match
    const isDistrictMatch = matchDistrict(testTech.district, 'Erode');
    assert.strictEqual(isDistrictMatch, true, 'Murugan in Erode must match Erode district');

    // Test assigning technician to verified request
    const assignReq = new NextRequest(`http://localhost:3000/api/requests/${encodeURIComponent(dbRecord.id)}/assign`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-portal': 'true',
      },
      body: JSON.stringify({
        technician_id: testTech.id,
        bypass_acceptance_check: true,
      }),
    });

    const assignRes = await assignWorkerPost(assignReq, {
      params: Promise.resolve({ id: dbRecord.id }),
    });
    const assignJson = await assignRes.json();
    assert.strictEqual(assignRes.status, 200, `Technician assignment must return 200, got ${assignRes.status}`);
    assert.strictEqual(assignJson.success, true);
    assert.strictEqual(assignJson.data.request.assigned_worker_id, testTech.id);
    assert.strictEqual(assignJson.data.request.status, 'ASSIGNED');

    // Verify in Supabase
    const { data: assignedDbRecord } = await supabase
      .from('service_requests')
      .select('*')
      .eq('id', dbRecord.id)
      .maybeSingle();

    assert.ok(assignedDbRecord);
    assert.strictEqual(assignedDbRecord.status, 'ASSIGNED');
    assert.strictEqual(assignedDbRecord.assigned_worker_name, testTech.full_name);
    console.log(`✅ PASSED: Matched and assigned technician ${testTech.full_name} to request #${dbRecord.request_number} based on category & location`);

  } finally {
    // -------------------------------------------------------------
    // Cleanup Test Records
    // -------------------------------------------------------------
    console.log('\n--- Cleanup: Removing test records from Supabase ---');
    if (testTrackingToken) {
      await supabase.from('service_requests').delete().eq('tracking_token', testTrackingToken);
    }
    if (testRequestId) {
      await supabase.from('service_requests').delete().eq('id', testRequestId);
    }
    await supabase.from('customers').delete().eq('phone', testPhone);
    console.log('✅ Cleanup complete.');
  }

  console.log('\n==================================================================');
  console.log('🎉 ALL CLIENT BOOKING & VERIFICATION TESTS PASSED SUCCESSFULLY!');
  console.log('==================================================================');
}

runTests().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
