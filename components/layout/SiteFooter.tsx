import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Wrench, UserCheck } from 'lucide-react';
import { VIKASA_CONFIG } from '@/lib/constants';
import { SEO_BRAND } from '@/lib/seo/config';

const FOOTER_SERVICE_LINKS = [
  { label: 'All Services', href: '/services' },
  { label: 'Interior Design', href: '/services/interior-design' },
  { label: 'Modular Kitchen', href: '/services/modular-kitchen' },
  { label: 'Custom Wardrobes', href: '/services/custom-wardrobes' },
  { label: 'TV Unit Design', href: '/services/tv-unit-design' },
  { label: 'False Ceiling', href: '/services/false-ceiling' },
  { label: 'Carpentry', href: '/services/carpentry' },
  { label: 'Plywood Work', href: '/services/plywood-work' },
  { label: 'Electrical', href: '/services/electrical' },
  { label: 'Plumbing', href: '/services/plumbing' },
  { label: 'Painting', href: '/services/painting' },
  { label: 'AC Service', href: '/services/ac-service' },
  { label: 'Washing Machine Repair', href: '/services/washing-machine-repair' },
  { label: 'Cleaning', href: '/services/cleaning' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 px-4 text-xs border-t border-slate-900">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Logo and Verified Business Details (NAP) */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm ring-1 ring-emerald-500/30 shrink-0 bg-slate-900 flex items-center justify-center">
                <Image
                  src={VIKASA_CONFIG.logoPath}
                  alt="Vikasa Services & Interiors logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <div>
                <span className="text-base font-black text-white block">VIKASA INTERIORS</span>
                <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold">
                  Interior Design &amp; Home Services
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Erode&apos;s trusted team for custom modular kitchens, designer wardrobes, living room entertainment units, turnkey interiors, and verified home trade technicians.
            </p>

            <address className="not-italic pt-2 text-xs font-semibold text-slate-300 space-y-1">
              <p>
                {SEO_BRAND.legalName} — {VIKASA_CONFIG.address.street}, {VIKASA_CONFIG.address.city},{' '}
                {VIKASA_CONFIG.address.state} - {VIKASA_CONFIG.address.postalCode}
              </p>
              <p>
                Phone:{' '}
                <a href={VIKASA_CONFIG.telUrl} className="text-emerald-400 hover:underline">
                  {VIKASA_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href={VIKASA_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  {VIKASA_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>Working Hours: {SEO_BRAND.openingHoursDisplay}</p>
            </address>
          </div>

          {/* Core Services Links */}
          <div className="md:col-span-3 space-y-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Services in Erode</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 pt-1 text-slate-400">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-emerald-400 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h2>
            <ul className="space-y-2 pt-1 text-slate-400">
              <li>
                <Link
                  href="/request"
                  className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors flex items-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Book a Service</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/worker-register"
                  className="text-amber-400 font-bold hover:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Register as Technician</span>
                </Link>
              </li>
              <li>
                <Link href="/#portfolio" className="hover:text-emerald-400 transition-colors">
                  Portfolio Showcase
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-emerald-400 transition-colors">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-emerald-400 transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-emerald-400 transition-colors">
                  Track Your Project
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="md:col-span-3 space-y-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider">
              Service Coverage in Erode &amp; Surrounding
            </h2>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px] text-slate-400">
              {VIKASA_CONFIG.serviceAreas.map((loc) => (
                <span key={loc} className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                  {loc}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 pt-2">
              Outstation turnkey interior projects supported across Coimbatore, Salem, Tiruppur, and Namakkal upon prior consultation.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} Vikasa Services &amp; Interiors (vikasaservices.in). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="/services"
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Services
            </Link>
            <Link
              href="/request"
              className="text-emerald-400 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Book a Service
            </Link>
            <Link
              href="/worker-register"
              className="text-amber-400 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Register as Technician
            </Link>
            <Link
              href="/track"
              rel="nofollow"
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Track Request
            </Link>
            <Link
              href="/privacy"
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/technician"
              rel="nofollow"
              className="hover:text-amber-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Technician Portal
            </Link>
            <Link
              href="/admin/dashboard"
              rel="nofollow"
              className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-sm"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
