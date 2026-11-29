'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { dataStore } from '@/lib/data/store';
import {
  STANDARDIZED_SERVICES,
  TAMIL_NADU_DISTRICTS,
  REQUEST_STATUS_LABELS,
  getStatusBadgeInfo,
  VIKASA_CONFIG,
  getDistrictCoordinates,
} from '@/lib/constants';
import {
  calculateDistanceKm,
  matchServiceOrTrade,
  matchDistrict,
} from '@/lib/matching/algorithm';
import { ServiceRequest, Worker, RequestStatus } from '@/types';
import { useSmartPolling } from '@/lib/hooks/useSmartPolling';
import { CircuitBreaker } from '@/lib/utils/circuitBreaker';
import {
  PhoneCall,
  MessageCircle,
  UserCheck,
  CheckCircle2,
  Clock,
  MapPin,
  Calendar,
  X,
  Search,
  Filter,
  Check,
  Navigation,
  ChevronRight,
  ShieldCheck,
  Wrench,
  AlertCircle,
  Sparkles,
  Share2,
  ExternalLink,
  Copy,
} from 'lucide-react';
import {
  getTelUrl,
  getWhatsAppUrl,
  getGoogleMapsUrl,
  generateShareableJobLocationWhatsAppMessage,
  getUniversalWhatsAppShareUrl,
} from '@/lib/utils/phone';

type CategoryFilter = 'NEW' | 'CONFIRMED' | 'ASSIGNED' | 'COMPLETED' | 'ALL';

export default function AdminDashboardPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>(() => dataStore.getRequests());
  const [workers, setWorkers] = useState<Worker[]>(() => dataStore.getWorkers());
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('NEW');

  // Customer Detail Modal
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

  // Client Verification Modal State
  const [verifyingRequest, setVerifyingRequest] = useState<ServiceRequest | null>(null);
  const [verifyNotes, setVerifyNotes] = useState('');
  const [verifyConfirmed, setVerifyConfirmed] = useState(false);
  const [verifyService, setVerifyService] = useState('');
  const [verifyDistrict, setVerifyDistrict] = useState('Erode');
  const [verifyAddress, setVerifyAddress] = useState('');
  const [verifyDate, setVerifyDate] = useState('');
  const [verifyTimeSlot, setVerifyTimeSlot] = useState('');
  const [isVerifyingClient, setIsVerifyingClient] = useState(false);

  // Technician Assignment Modal
  const [assigningRequest, setAssigningRequest] = useState<ServiceRequest | null>(null);
  const [techFilterService, setTechFilterService] = useState<string>('ALL');
  const [techFilterDistrict, setTechFilterDistrict] = useState<string>('ALL');
  const [techFilterAvailability, setTechFilterAvailability] = useState<string>('ALL');

  // Toast message
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadData = useCallback(() => {
    // 1. Immediately hydrate from local store
    const allRequests = dataStore.getRequests();
    const allWorkers = dataStore.getWorkers();
    setRequests(allRequests);
    setWorkers(allWorkers);

    // Keep active selected request in sync if open
    setSelectedRequest((prev) => {
      if (!prev) return null;
      return allRequests.find((r) => r.id === prev.id) || null;
    });

    // 2. Fetch latest server queue
    const token = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('vikasa_admin_auth') || '{}').token
      : null;

    fetch('/api/requests', {
      headers: {
        'x-admin-portal': 'true',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((res) => {
        CircuitBreaker.reportStatus(res.status, 'requests');
        return res.ok ? res.json() : null;
      })
      .then((json) => {
        if (json?.success && Array.isArray(json.data)) {
          dataStore.mergeRequests(json.data);
          const current = dataStore.getRequests();
          setRequests(current);
          setSelectedRequest((prev) => {
            if (!prev) return null;
            return current.find((r: ServiceRequest) => r.id === prev.id) || null;
          });
        }
      })
      .catch((err) => {
        CircuitBreaker.reportError(err, 'requests');
      });

    fetch('/api/technicians', {
      headers: {
        'x-admin-portal': 'true',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    })
      .then((res) => {
        CircuitBreaker.reportStatus(res.status, 'technicians');
        return res.ok ? res.json() : null;
      })
      .then((json) => {
        if (json?.success && Array.isArray(json.data)) {
          dataStore.mergeWorkers(json.data);
          setWorkers(dataStore.getWorkers());
        }
      })
      .catch((err) => {
        CircuitBreaker.reportError(err, 'technicians');
      });
  }, []);

  // Conservative smart visibility-aware polling (60s interval, zero compute in background)
  useSmartPolling(loadData, { intervalMs: 60000, endpoint: 'dashboard' });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Status Counts
  const countNew = requests.filter(
    (r) => (r.status === 'NEW' || r.status === 'CUSTOMER_TO_CALL') && !r.customer_confirmed
  ).length;
  const countConfirmed = requests.filter(
    (r) =>
      r.customer_confirmed ||
      r.status === 'CUSTOMER_CONFIRMED' ||
      r.status === 'MATCHING' ||
      r.status === 'WORKER_CONTACTING'
  ).length;
  const countAssigned = requests.filter((r) => r.status === 'ASSIGNED' || r.status === 'IN_PROGRESS').length;
  const countCompleted = requests.filter((r) => r.status === 'COMPLETED').length;

  // Filter requests by active category
  const filteredRequests = requests.filter((r) => {
    if (activeCategory === 'NEW') {
      return (r.status === 'NEW' || r.status === 'CUSTOMER_TO_CALL') && !r.customer_confirmed;
    }
    if (activeCategory === 'CONFIRMED') {
      return (
        r.customer_confirmed ||
        r.status === 'CUSTOMER_CONFIRMED' ||
        r.status === 'MATCHING' ||
        r.status === 'WORKER_CONTACTING'
      );
    }
    if (activeCategory === 'ASSIGNED') {
      return r.status === 'ASSIGNED' || r.status === 'IN_PROGRESS';
    }
    if (activeCategory === 'COMPLETED') {
      return r.status === 'COMPLETED';
    }
    return true;
  });

  // Action: Open Client Verification Modal
  const openVerifyClientModal = (req: ServiceRequest, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setVerifyingRequest(req);
    const stdMatch = STANDARDIZED_SERVICES.find((s) =>
      matchServiceOrTrade([req.service_name], [req.service_id], s.name, s.id)
    );
    setVerifyService(stdMatch ? stdMatch.name : req.service_name);
    setVerifyDistrict(req.district || 'Erode');
    setVerifyAddress(req.formatted_address || '');
    setVerifyDate(req.preferred_date || '');
    setVerifyTimeSlot(req.preferred_time_slot || '');
    setVerifyNotes(req.admin_notes || '');
    setVerifyConfirmed(Boolean(req.customer_confirmed));
  };

  // Action: Complete Client Verification
  const handleCompleteClientVerification = async (assignImmediately: boolean = false) => {
    if (!verifyingRequest || !verifyConfirmed || isVerifyingClient) return;
    setIsVerifyingClient(true);

    const targetReq = verifyingRequest;
    const notes = verifyNotes.trim() || 'Telephonic verification completed by Admin';
    const coords = getDistrictCoordinates(verifyDistrict);

    const updatePayload = {
      status: 'CUSTOMER_CONFIRMED' as RequestStatus,
      note: notes,
      service_name: verifyService || targetReq.service_name,
      district: verifyDistrict || targetReq.district,
      formatted_address: verifyAddress || targetReq.formatted_address,
      latitude: coords.lat,
      longitude: coords.lon,
      preferred_date: verifyDate || targetReq.preferred_date,
      preferred_time_slot: verifyTimeSlot || targetReq.preferred_time_slot,
    };

    // 1. Immediate local store update
    dataStore.confirmCustomerRequirement(targetReq.id, notes, {
      service_name: updatePayload.service_name,
      district: updatePayload.district,
      formatted_address: updatePayload.formatted_address,
      latitude: updatePayload.latitude,
      longitude: updatePayload.longitude,
      preferred_date: updatePayload.preferred_date,
      preferred_time_slot: updatePayload.preferred_time_slot,
    });

    // 2. Immediate React state update
    const updatedReq: ServiceRequest = {
      ...targetReq,
      customer_confirmed: true,
      customer_confirmed_at: new Date().toISOString(),
      status: 'CUSTOMER_CONFIRMED' as RequestStatus,
      service_name: updatePayload.service_name,
      district: updatePayload.district,
      formatted_address: updatePayload.formatted_address,
      latitude: updatePayload.latitude,
      longitude: updatePayload.longitude,
      preferred_date: updatePayload.preferred_date,
      preferred_time_slot: updatePayload.preferred_time_slot,
      admin_notes: notes,
    };

    setRequests((prev) =>
      prev.map((r) => (r.id === targetReq.id ? updatedReq : r))
    );

    if (selectedRequest && selectedRequest.id === targetReq.id) {
      setSelectedRequest(updatedReq);
    }

    // 3. API & Supabase persistence
    const token = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('vikasa_admin_auth') || '{}').token
      : null;

    try {
      await fetch(`/api/requests/${encodeURIComponent(targetReq.id)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-portal': 'true',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(updatePayload),
      });
    } catch (e) {
      console.warn('API error during customer verification:', e);
    }

    setVerifyingRequest(null);
    setIsVerifyingClient(false);

    if (assignImmediately) {
      showToast(`Booking #${targetReq.request_number} verified! Opening technician allocation...`);
      openAssignModal(updatedReq);
    } else {
      setActiveCategory('CONFIRMED');
      showToast(`Booking #${targetReq.request_number} verified and moved to Verified Customers!`);
    }

    loadData();
  };

  // Action: Confirm Customer Request
  const handleConfirmRequest = async (requestId: string) => {
    const target = requests.find((r) => r.id === requestId);
    if (target) {
      openVerifyClientModal(target);
      return;
    }
    dataStore.confirmCustomerRequirement(requestId, 'Confirmed with customer by Admin');
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'CUSTOMER_CONFIRMED' as RequestStatus,
              customer_confirmed: true,
              customer_confirmed_at: new Date().toISOString(),
            }
          : r
      )
    );
    showToast('Customer requirement verified & confirmed!');

    const token = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('vikasa_admin_auth') || '{}').token
      : null;

    try {
      await fetch(`/api/requests/${encodeURIComponent(requestId)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-portal': 'true',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          status: 'CUSTOMER_CONFIRMED',
          note: 'Confirmed with customer by Admin',
        }),
      });
    } catch (e) {
      console.warn('Confirm request API error:', e);
    }
    loadData();
  };

  // Action: Open Assign Modal
  const openAssignModal = (request: ServiceRequest, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setAssigningRequest(request);
    // Find matching standardized service if available, otherwise 'ALL'
    const stdMatch = STANDARDIZED_SERVICES.find((s) =>
      matchServiceOrTrade([request.service_name], [request.service_id], s.name, s.id)
    );
    setTechFilterService(stdMatch ? stdMatch.name : 'ALL');

    // Smart district matching: check if workers exist in customer's district
    const reqDistrict = request.district || 'Erode';
    const hasSameDistrict = workers.some((w) => matchDistrict(w.district, reqDistrict));
    // If technicians are registered in this district, set district filter; otherwise default to ALL with distances sorted!
    setTechFilterDistrict(hasSameDistrict ? reqDistrict : 'ALL');
    setTechFilterAvailability('ALL');
  };

  // Action: Assign Technician
  const handleAssignTechnician = async (technicianId: string) => {
    if (!assigningRequest) return;
    try {
      const worker = workers.find((w) => w.id === technicianId);
      if (worker && worker.verification_status !== 'verified') {
        dataStore.verifyWorker(technicianId, 'admin-1', 'Verified on assignment dispatch');
      }
      dataStore.assignWorker(assigningRequest.id, technicianId);
      showToast('Technician assigned successfully.');

      const token = typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('vikasa_admin_auth') || '{}').token
        : null;

      try {
        await fetch(`/api/requests/${encodeURIComponent(assigningRequest.id)}/assign`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-portal': 'true',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
          body: JSON.stringify({
            technician_id: technicianId,
            bypass_acceptance_check: true,
          }),
        });
      } catch (assignApiErr) {
        console.warn('Assign API error:', assignApiErr);
      }

      setAssigningRequest(null);
      if (selectedRequest && selectedRequest.id === assigningRequest.id) {
        setSelectedRequest(null);
      }
      loadData();
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Failed to assign technician');
    }
  };

  // Action: Complete Job
  const handleCompleteJob = async (requestId: string) => {
    dataStore.completeJob(requestId);
    showToast('Work completed successfully.');
    if (selectedRequest && selectedRequest.id === requestId) {
      setSelectedRequest(null);
    }

    const token = typeof window !== 'undefined'
      ? JSON.parse(localStorage.getItem('vikasa_admin_auth') || '{}').token
      : null;

    try {
      await fetch(`/api/requests/${encodeURIComponent(requestId)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-portal': 'true',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status: 'COMPLETED' }),
      });
    } catch (e) {
      console.warn('Complete job API error:', e);
    }
    loadData();
  };

  // Ranked recommended technicians for matching modal
  const recommendedTechnicians = assigningRequest
    ? workers
        .map((w) => {
          const custCoords = (assigningRequest.latitude && assigningRequest.longitude)
            ? { lat: assigningRequest.latitude, lon: assigningRequest.longitude }
            : getDistrictCoordinates(assigningRequest.district);

          const techCoords = (w.latitude && w.longitude)
            ? { lat: w.latitude, lon: w.longitude }
            : getDistrictCoordinates(w.district);

          const dist = calculateDistanceKm(
            custCoords.lat,
            custCoords.lon,
            techCoords.lat,
            techCoords.lon
          );

          const matchesService = matchServiceOrTrade(
            w.skills,
            w.service_ids,
            assigningRequest.service_name,
            assigningRequest.service_id
          );

          const matchesDistrict = matchDistrict(w.district, assigningRequest.district);

          return {
            ...w,
            distance_km: dist,
            matchesService,
            matchesDistrict,
          };
        })
        .filter((w) => {
          if (techFilterService !== 'ALL') {
            const hasService = matchServiceOrTrade(
              w.skills,
              w.service_ids,
              techFilterService
            );
            if (!hasService) return false;
          }

          if (techFilterDistrict !== 'ALL' && !matchDistrict(w.district, techFilterDistrict)) {
            return false;
          }

          if (techFilterAvailability !== 'ALL' && w.availability !== techFilterAvailability) {
            return false;
          }

          return true;
        })
        .sort((a, b) => {
          // 1. Both Trade Match AND District Match first
          const aBoth = a.matchesService && a.matchesDistrict ? 1 : 0;
          const bBoth = b.matchesService && b.matchesDistrict ? 1 : 0;
          if (aBoth !== bBoth) return bBoth - aBoth;

          // 2. Matching trade service first
          if (a.matchesService && !b.matchesService) return -1;
          if (!a.matchesService && b.matchesService) return 1;

          // 3. Same district first
          if (a.matchesDistrict && !b.matchesDistrict) return -1;
          if (!a.matchesDistrict && b.matchesDistrict) return 1;

          // 4. Available first
          if (a.availability === 'available' && b.availability !== 'available') return -1;
          if (a.availability !== 'available' && b.availability === 'available') return 1;

          // 5. Distance nearest first
          if (a.distance_km !== b.distance_km) return a.distance_km - b.distance_km;

          // 6. Higher experience first
          return (b.experience_years || 0) - (a.experience_years || 0);
        })
    : [];

  return (
    <div className="flex-1 bg-slate-100 p-3 sm:p-6 space-y-4 max-w-4xl mx-auto w-full">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 p-3.5 bg-emerald-700 text-white font-bold text-xs rounded-2xl shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Greeting & Header */}
      <div className="bg-white p-4 sm:p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block">
            Admin Request Manager
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Requests Management
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Are you sure you want to remove all dummy test data (requests, customers, technicians)?')) {
                dataStore.clearAllOperationalData();
                loadData();
                showToast('All dummy test data cleared. Ready for live operations.');
              }
            }}
            className="px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs cursor-pointer"
            title="Wipe test data and start with an empty production queue"
          >
            <span>Purge Dummy Data</span>
          </button>

          <Link
            href="/admin/contacts"
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Contacts Directory</span>
          </Link>
        </div>
      </div>

      {/* Simple 4 Category Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('NEW')}
          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
            activeCategory === 'NEW'
              ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">New Requests</span>
            <span
              className={`text-xs font-black px-2 py-0.5 rounded-full ${
                activeCategory === 'NEW' ? 'bg-white text-blue-700' : 'bg-blue-50 text-blue-700'
              }`}
            >
              {countNew}
            </span>
          </div>
          <span className="text-2xl font-black block mt-1">{countNew}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveCategory('CONFIRMED')}
          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
            activeCategory === 'CONFIRMED'
              ? 'bg-amber-600 text-white border-amber-600 shadow-md shadow-amber-600/20'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">Verified Customers</span>
            <span
              className={`text-xs font-black px-2 py-0.5 rounded-full ${
                activeCategory === 'CONFIRMED' ? 'bg-white text-amber-700' : 'bg-amber-50 text-amber-700'
              }`}
            >
              {countConfirmed}
            </span>
          </div>
          <span className="text-2xl font-black block mt-1">{countConfirmed}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveCategory('ASSIGNED')}
          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
            activeCategory === 'ASSIGNED'
              ? 'bg-emerald-700 text-white border-emerald-700 shadow-md shadow-emerald-700/20'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">Assigned</span>
            <span
              className={`text-xs font-black px-2 py-0.5 rounded-full ${
                activeCategory === 'ASSIGNED' ? 'bg-white text-emerald-800' : 'bg-emerald-50 text-emerald-800'
              }`}
            >
              {countAssigned}
            </span>
          </div>
          <span className="text-2xl font-black block mt-1">{countAssigned}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveCategory('COMPLETED')}
          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
            activeCategory === 'COMPLETED'
              ? 'bg-slate-800 text-white border-slate-800 shadow-md'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider">Completed</span>
            <span
              className={`text-xs font-black px-2 py-0.5 rounded-full ${
                activeCategory === 'COMPLETED' ? 'bg-white text-slate-800' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {countCompleted}
            </span>
          </div>
          <span className="text-2xl font-black block mt-1">{countCompleted}</span>
        </button>
      </div>

      {/* Customer Tiles List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {activeCategory === 'ALL' ? 'All Requests' : activeCategory === 'CONFIRMED' ? 'Verified Customers' : `${activeCategory} Requests`} ({filteredRequests.length})
          </span>
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`text-xs font-bold ${activeCategory === 'ALL' ? 'text-emerald-700 underline' : 'text-slate-500 hover:text-slate-800'}`}
          >
            Show All
          </button>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="text-sm font-bold text-slate-800">
              No {activeCategory.toLowerCase()} requests
            </h3>
            <p className="text-xs text-slate-400">
              Requests will automatically appear here when submitted by customers.
            </p>
          </div>
        ) : (
          filteredRequests.map((req) => {
            const badge = getStatusBadgeInfo(req.status);
            const isAssigned = req.status === 'ASSIGNED' || req.status === 'IN_PROGRESS';
            const isCompleted = req.status === 'COMPLETED';

            return (
              /* Simple Customer Tile */
              <div
                key={req.id}
                onClick={() => setSelectedRequest(req)}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 hover:border-emerald-500/80 hover:shadow-md transition-all cursor-pointer space-y-3"
              >
                {/* Tile Header: Name, Service, Date · District */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-black text-slate-900 leading-tight">
                        {req.customer_name}
                      </h3>
                      <span className="text-[10px] text-slate-400 font-bold">
                        #{req.request_number}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                        {req.service_name}
                      </span>
                      <span className="text-xs text-slate-500">
                        Today · <strong className="text-slate-800">{req.district || 'Erode'}</strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {req.customer_confirmed || req.status === 'CUSTOMER_CONFIRMED' ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Verified</span>
                      </span>
                    ) : req.status === 'NEW' || req.status === 'CUSTOMER_TO_CALL' || !req.customer_confirmed ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openVerifyClientModal(req, e);
                        }}
                        className="text-[10px] font-bold px-2.5 py-1 rounded-xl bg-amber-500 hover:bg-amber-600 text-white shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1"
                        title="Click to start telephonic verification for this customer"
                      >
                        <Check className="w-3 h-3" />
                        <span>Verify Customer</span>
                      </button>
                    ) : null}
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.className}`}>
                      {badge.label}
                    </span>
                  </div>
                </div>

                {/* Assigned Technician Banner if assigned */}
                {isAssigned && req.assigned_worker_name && (
                  <div className="p-2.5 bg-emerald-50/70 border border-emerald-200 text-xs rounded-xl flex items-center justify-between text-emerald-900">
                    <span>Assigned Tech: <strong>{req.assigned_worker_name}</strong></span>
                    <span className="text-[11px] text-emerald-700 font-bold">{req.assigned_worker_phone}</span>
                  </div>
                )}

                {/* Exactly Three Main Actions */}
                <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                  <a
                    href={getTelUrl(req.customer_phone)}
                    className="py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors text-center"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Call</span>
                  </a>

                  <a
                    href={getWhatsAppUrl(
                      req.customer_phone,
                      `Vanakkam ${req.customer_name}, this is VIKASA coordination regarding your ${req.service_name} request #${req.request_number}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors text-center"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp</span>
                  </a>

                  {isCompleted ? (
                    <span className="py-2.5 px-2 rounded-xl bg-slate-50 text-slate-400 text-xs font-bold flex items-center justify-center text-center">
                      Completed
                    </span>
                  ) : isAssigned ? (
                    <button
                      type="button"
                      onClick={() => handleCompleteJob(req.id)}
                      className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Complete</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => openAssignModal(req, e)}
                      className="py-2.5 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer text-center"
                    >
                      <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Assign</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* ========================================================================= */}
      {/* 8. CUSTOMER DETAIL MODAL / PANEL */}
      {/* ========================================================================= */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl animate-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Customer Request Details
                </span>
                <h2 className="text-xl font-black text-slate-900">
                  {selectedRequest.customer_name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Details Fields */}
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">Service Required:</span>
                <span className="font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                  {selectedRequest.service_name}
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">Mobile Number:</span>
                <span className="font-mono font-bold text-slate-900">{selectedRequest.customer_phone}</span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">WhatsApp Number:</span>
                <span className="font-mono font-bold text-slate-900">
                  {selectedRequest.customer_whatsapp || selectedRequest.customer_phone}
                </span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">District:</span>
                <span className="font-bold text-slate-900">{selectedRequest.district || 'Erode'}</span>
              </div>

              <div className="py-2 border-b border-slate-100 space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-slate-400 font-semibold shrink-0">Exact Location:</span>
                  <div className="text-right space-y-1">
                    <span className="font-bold text-slate-900 block leading-snug">{selectedRequest.formatted_address}</span>
                    {typeof selectedRequest.latitude === 'number' && typeof selectedRequest.longitude === 'number' && selectedRequest.latitude !== 0 && (
                      <span className="font-mono text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md inline-block">
                        GPS: {selectedRequest.latitude.toFixed(5)}, {selectedRequest.longitude.toFixed(5)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-end">
                  <a
                    href={getGoogleMapsUrl(
                      selectedRequest.latitude,
                      selectedRequest.longitude,
                      selectedRequest.formatted_address,
                      selectedRequest.district
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold transition-all shadow-2xs"
                    title="Open turn-by-turn navigation in Google Maps"
                  >
                    <Navigation className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Open Google Maps Navigation</span>
                    <ExternalLink className="w-3 h-3 text-emerald-500" />
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">Requested Date:</span>
                <span className="font-bold text-slate-800">{selectedRequest.preferred_date || 'Today'}</span>
              </div>

              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-400 font-semibold">Current Status:</span>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeInfo(selectedRequest.status).className}`}>
                  {getStatusBadgeInfo(selectedRequest.status).label}
                </span>
              </div>

              {selectedRequest.description && (
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Problem Description:
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed italic">
                    &quot;{selectedRequest.description}&quot;
                  </p>
                </div>
              )}

              {selectedRequest.assigned_worker_name && (
                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block mb-1">
                    Assigned Technician:
                  </span>
                  <p className="font-bold text-emerald-950 text-sm">
                    {selectedRequest.assigned_worker_name}
                  </p>
                  <p className="text-xs text-emerald-700">{selectedRequest.assigned_worker_phone}</p>
                </div>
              )}

              {/* Share Exact Location via WhatsApp */}
              <div className="p-3.5 bg-emerald-50/70 rounded-2xl border border-emerald-300/80 space-y-2">
                <div className="flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-emerald-700" />
                  <span className="text-[11px] font-black uppercase tracking-wider text-emerald-950">
                    Share Exact Location via WhatsApp
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  Sends customer details, exact address, and clickable Google Maps GPS navigation link.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 pt-0.5">
                  <a
                    href={getUniversalWhatsAppShareUrl(generateShareableJobLocationWhatsAppMessage({
                      requestNumber: selectedRequest.request_number,
                      customerName: selectedRequest.customer_name,
                      customerPhone: selectedRequest.customer_phone,
                      serviceName: selectedRequest.service_name,
                      district: selectedRequest.district,
                      formattedAddress: selectedRequest.formatted_address,
                      latitude: selectedRequest.latitude,
                      longitude: selectedRequest.longitude,
                      preferredDate: selectedRequest.preferred_date,
                      preferredTimeSlot: selectedRequest.preferred_time_slot,
                      description: selectedRequest.description,
                      customServiceNote: selectedRequest.custom_service_note,
                      technicianName: selectedRequest.assigned_worker_name,
                    }))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors text-center"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Share on WhatsApp (Any Chat/Group)</span>
                  </a>

                  {selectedRequest.assigned_worker_phone && (
                    <a
                      href={getWhatsAppUrl(
                        selectedRequest.assigned_worker_phone,
                        generateShareableJobLocationWhatsAppMessage({
                          requestNumber: selectedRequest.request_number,
                          customerName: selectedRequest.customer_name,
                          customerPhone: selectedRequest.customer_phone,
                          serviceName: selectedRequest.service_name,
                          district: selectedRequest.district,
                          formattedAddress: selectedRequest.formatted_address,
                          latitude: selectedRequest.latitude,
                          longitude: selectedRequest.longitude,
                          preferredDate: selectedRequest.preferred_date,
                          preferredTimeSlot: selectedRequest.preferred_time_slot,
                          description: selectedRequest.description,
                          customServiceNote: selectedRequest.custom_service_note,
                          technicianName: selectedRequest.assigned_worker_name,
                        })
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors text-center"
                    >
                      <Navigation className="w-4 h-4 text-emerald-400" />
                      <span>Send to Assigned Tech</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Exactly 3 Actions at bottom of Customer Detail Modal */}
            <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2">
              <a
                href={getTelUrl(selectedRequest.customer_phone)}
                className="py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                <span>Call</span>
              </a>

              <a
                href={getWhatsAppUrl(
                  selectedRequest.customer_phone,
                  `Vanakkam ${selectedRequest.customer_name}, VIKASA here regarding your ${selectedRequest.service_name} request #${selectedRequest.request_number}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp</span>
              </a>

              {selectedRequest.status === 'NEW' || selectedRequest.status === 'CUSTOMER_TO_CALL' || !selectedRequest.customer_confirmed ? (
                <button
                  type="button"
                  onClick={() => openVerifyClientModal(selectedRequest)}
                  className="py-3 px-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Verify</span>
                </button>
              ) : selectedRequest.status === 'ASSIGNED' ? (
                <button
                  type="button"
                  onClick={() => handleCompleteJob(selectedRequest.id)}
                  className="py-3 px-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold flex items-center justify-center gap-1 shadow-sm transition-colors cursor-pointer text-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Complete</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => openAssignModal(selectedRequest)}
                  className="py-3 px-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer text-center"
                >
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>Assign</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CLIENT BOOKING TELEPHONIC VERIFICATION MODAL */}
      {/* ========================================================================= */}
      {verifyingRequest && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl animate-in slide-in-from-bottom-4">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 uppercase tracking-wider inline-flex items-center gap-1">
                  <PhoneCall className="w-3 h-3 text-amber-600" />
                  <span>Client Telephonic Verification</span>
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">
                  Verify Booking #{verifyingRequest.request_number} — {verifyingRequest.customer_name}
                </h2>
                <p className="text-xs text-slate-500">
                  {verifyingRequest.service_name} • {verifyingRequest.district || 'Erode'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVerifyingRequest(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Calling & Messaging Quick Triggers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={getTelUrl(verifyingRequest.customer_phone)}
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                <span>Call Client (+91 {verifyingRequest.customer_phone})</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  verifyingRequest.customer_phone,
                  `Vanakkam ${verifyingRequest.customer_name}, this is VIKASA Services regarding your ${verifyingRequest.service_name} booking #${verifyingRequest.request_number}. We are confirming your service requirements and address at ${verifyingRequest.formatted_address || verifyingRequest.district} to allocate the nearest qualified technician.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-white" />
                <span>WhatsApp Client</span>
              </a>
            </div>

            {/* Requirement Details & Editable Call Refinements */}
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                  Requirement &amp; Location Refinements
                </span>
                <span className="text-[10px] text-slate-400 font-medium">Update based on call</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">
                    Confirmed Service / Trade Category
                  </label>
                  <select
                    value={verifyService}
                    onChange={(e) => setVerifyService(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-amber-500"
                  >
                    {!STANDARDIZED_SERVICES.some((s) => s.name === verifyService) && (
                      <option value={verifyService}>{verifyService} (Current / Custom)</option>
                    )}
                    {STANDARDIZED_SERVICES.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">
                    Confirmed District
                  </label>
                  <select
                    value={verifyDistrict}
                    onChange={(e) => setVerifyDistrict(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:ring-2 focus:ring-amber-500"
                  >
                    {TAMIL_NADU_DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-1">
                  Confirmed Address / Landmark
                </label>
                <input
                  type="text"
                  value={verifyAddress}
                  onChange={(e) => setVerifyAddress(e.target.value)}
                  placeholder="Door No, Street, Landmark, Area"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={verifyDate}
                    onChange={(e) => setVerifyDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-600 mb-1">
                    Preferred Time Slot
                  </label>
                  <input
                    type="text"
                    value={verifyTimeSlot}
                    onChange={(e) => setVerifyTimeSlot(e.target.value)}
                    placeholder="e.g. 10:00 AM - 01:00 PM"
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              {(verifyingRequest.custom_service_note || verifyingRequest.description) && (
                <div className="p-2 bg-amber-50/70 border border-amber-200 rounded-xl text-xs space-y-0.5">
                  <span className="text-[10px] font-bold text-amber-900 uppercase tracking-wider block">
                    Original Customer Note:
                  </span>
                  <p className="text-slate-700 italic">
                    &quot;{verifyingRequest.custom_service_note || verifyingRequest.description}&quot;
                  </p>
                </div>
              )}
            </div>

            {/* Telephonic Verification Notes */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 block">
                Verification Call Notes &amp; Scope Details
              </label>
              <textarea
                rows={3}
                value={verifyNotes}
                onChange={(e) => setVerifyNotes(e.target.value)}
                placeholder="e.g. Spoke with client by phone, confirmed 2 ceiling fan installations and 1 switchboard replacement. Site available tomorrow 10 AM, landmark opposite Bus Stand."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-amber-500 bg-white resize-none"
              />
            </div>

            {/* Mandatory Verification Gate Checkbox */}
            <label className="p-3 bg-amber-50/70 border border-amber-200 rounded-2xl flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={verifyConfirmed}
                onChange={(e) => setVerifyConfirmed(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
              />
              <span className="text-xs text-amber-950 font-medium leading-snug">
                I have spoken with <strong>{verifyingRequest.customer_name}</strong> by phone and verified their service requirement, location, and timing.
              </span>
            </label>

            {/* Actions */}
            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setVerifyingRequest(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={!verifyConfirmed || isVerifyingClient}
                  onClick={() => handleCompleteClientVerification(false)}
                  className="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-800 text-xs font-bold cursor-pointer flex items-center gap-1.5"
                  title="Verify customer requirement and move to Verified Active queue"
                >
                  <Check className="w-3.5 h-3.5 text-slate-600" />
                  <span>Verify Only</span>
                </button>

                <button
                  type="button"
                  disabled={!verifyConfirmed || isVerifyingClient}
                  onClick={() => handleCompleteClientVerification(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
                  title="Verify customer and immediately open nearby technician matching"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>{isVerifyingClient ? 'Verifying...' : 'Verify & Assign Technician Now'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. TECHNICIAN MATCHING & ASSIGNMENT MODAL */}
      {/* ========================================================================= */}
      {assigningRequest && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 space-y-4 shadow-2xl animate-in slide-in-from-bottom-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>Nearby Technician Matching</span>
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-0.5">
                  Assign for: {assigningRequest.customer_name}
                </h2>
                <p className="text-xs text-slate-500">
                  {assigningRequest.service_name} • <strong>{assigningRequest.district || 'Erode'}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAssigningRequest(null)}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Filters: Service, District, Availability */}
            <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Service Trade</label>
                <select
                  value={techFilterService}
                  onChange={(e) => setTechFilterService(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <option value="ALL">All Services</option>
                  {STANDARDIZED_SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-0.5">District Filter</label>
                <select
                  value={techFilterDistrict}
                  onChange={(e) => setTechFilterDistrict(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <option value="ALL">All Districts (By Distance)</option>
                  {assigningRequest.district && (
                    <option value={assigningRequest.district}>
                      📍 {assigningRequest.district} (Customer)
                    </option>
                  )}
                  {TAMIL_NADU_DISTRICTS.filter((d) => d !== assigningRequest.district).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 mb-0.5">Availability</label>
                <select
                  value={techFilterAvailability}
                  onChange={(e) => setTechFilterAvailability(e.target.value)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <option value="ALL">All</option>
                  <option value="available">Available</option>
                  <option value="busy">Busy</option>
                </select>
              </div>
            </div>

            {techFilterDistrict === 'ALL' && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50/70 border border-emerald-200/60 rounded-xl text-[11px] text-emerald-800 font-medium">
                <Navigation className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  Technicians ranked by proximity to <strong>{assigningRequest.district || 'Erode'}</strong> &amp; trade match.
                </span>
              </div>
            )}

            {/* Recommended Technicians List */}
            <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
              {recommendedTechnicians.length === 0 ? (
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-3">
                  <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-800">No matching technicians for current filter</p>
                    <p className="text-[11px] text-slate-500">
                      Total in directory: {workers.length} technician{workers.length === 1 ? '' : 's'}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setTechFilterService('ALL');
                        setTechFilterDistrict('ALL');
                        setTechFilterAvailability('ALL');
                      }}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
                    >
                      Reset Filters (Show All Nearby)
                    </button>
                    <Link
                      href="/admin/workers"
                      className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-colors"
                    >
                      + Add Technician
                    </Link>
                  </div>
                </div>
              ) : (
                recommendedTechnicians.map((tech, idx) => (
                  /* Technician Card */
                  <div
                    key={tech.id}
                    className="p-3.5 bg-slate-50 hover:bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 transition-all space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-slate-200 text-slate-700">
                            #{idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-slate-900">{tech.full_name}</h4>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              tech.availability === 'available'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {tech.availability.toUpperCase()}
                          </span>
                          {tech.verification_status !== 'verified' ? (
                            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                              PENDING REVIEW
                            </span>
                          ) : (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              ✓ VERIFIED
                            </span>
                          )}
                          {tech.matchesService && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              TRADE MATCH
                            </span>
                          )}
                          {tech.matchesDistrict && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                              <MapPin className="w-2.5 h-2.5" />
                              SAME DISTRICT
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-slate-600 mt-0.5">
                          {tech.skills.join(', ') || 'Technician'} • <strong>{tech.distance_km} km away</strong> • {tech.district || 'Erode'}
                        </p>
                      </div>

                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                        {tech.experience_years}+ Yrs
                      </span>
                    </div>

                    {(() => {
                      const techDispatchMsg = generateShareableJobLocationWhatsAppMessage({
                        requestNumber: assigningRequest.request_number,
                        customerName: assigningRequest.customer_name,
                        customerPhone: assigningRequest.customer_phone,
                        serviceName: assigningRequest.service_name,
                        district: assigningRequest.district,
                        formattedAddress: assigningRequest.formatted_address,
                        latitude: assigningRequest.latitude,
                        longitude: assigningRequest.longitude,
                        preferredDate: assigningRequest.preferred_date,
                        preferredTimeSlot: assigningRequest.preferred_time_slot,
                        description: assigningRequest.description,
                        customServiceNote: assigningRequest.custom_service_note,
                        technicianName: tech.full_name,
                      });

                      return (
                        <div className="space-y-1.5 pt-1 border-t border-slate-200/60">
                          <div className="grid grid-cols-3 gap-2">
                            <a
                              href={getTelUrl(tech.phone)}
                              className="py-2 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors text-center"
                            >
                              <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Call</span>
                            </a>

                            <a
                              href={getWhatsAppUrl(tech.phone, techDispatchMsg)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="py-2 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center justify-center gap-1.5 transition-colors text-center"
                              title="Send exact location & Google Maps navigation to technician"
                            >
                              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                              <span>WhatsApp</span>
                            </a>

                            <button
                              type="button"
                              onClick={() => handleAssignTechnician(tech.id)}
                              className="py-2 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer text-center shadow-xs"
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>{tech.verification_status === 'verified' ? 'Assign' : 'Verify & Assign'}</span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              handleAssignTechnician(tech.id);
                              if (typeof window !== 'undefined') {
                                window.open(getWhatsAppUrl(tech.phone, techDispatchMsg), '_blank');
                              }
                            }}
                            className="w-full py-1.5 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                          >
                            <Navigation className="w-3 h-3 text-emerald-400" />
                            <span>Assign &amp; WhatsApp Location to {tech.full_name.split(' ')[0]}</span>
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
