import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import HeaderNav from '@/components/navigation/HeaderNav';
import SiteFooter from '@/components/layout/SiteFooter';
import JsonLd from '@/components/seo/JsonLd';
import { VIKASA_CONFIG } from '@/lib/constants';
import { SEO_BRAND, absoluteUrl } from '@/lib/seo/config';
import { SERVICE_GROUPS, SERVICE_PAGES } from '@/lib/seo/services';
import { buildServicesHubGraph } from '@/lib/seo/schema';

export const metadata: Metadata = {
  title: 'Interior Design & Home Services in Erode',
  description:
    'Explore Interior Design, Carpentry & Plywood Work, Painting & Wall Finish, Electrical & Lighting, Plumbing, AC & Appliances, Deep Cleaning & Other Services in Erode.',
  alternates: {
    canonical: absoluteUrl('/services'),
  },
  openGraph: {
    title: 'Interior Design & Home Services in Erode | Vikasa Services',
    description:
      'Explore dedicated turnkey interior design, plywood woodwork, and verified home repair services across Erode and Tamil Nadu.',
    url: absoluteUrl('/services'),
    siteName: SEO_BRAND.shortName,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: SEO_BRAND.ogImagePath,
        width: SEO_BRAND.ogImageWidth,
        height: SEO_BRAND.ogImageHeight,
        alt: SEO_BRAND.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Design & Home Services in Erode | Vikasa Services',
    description:
      'Turnkey interiors, modular kitchens, wardrobes, and verified home technicians in Erode & Tamil Nadu.',
    images: [SEO_BRAND.ogImagePath],
  },
};

export default function ServicesHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-600 selection:text-white flex flex-col">
      <JsonLd data={buildServicesHubGraph(SERVICE_PAGES)} />

      <HeaderNav />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 border-b border-slate-200/70 py-10 sm:py-14 px-4">
          <div className="max-w-6xl mx-auto space-y-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <Link href="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold" aria-current="page">
                Services
              </span>
            </nav>

            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Verified Home Services &amp; Turnkey Interiors</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Interior Design &amp; Home Services in <span className="text-emerald-700">Erode</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From Interior Design and Carpentry &amp; Plywood Work (IS:710 marine plywood modular kitchens, wardrobes, TV units, and false ceilings) to coordinator-verified Electrical &amp; Lighting, Plumbing, Painting &amp; Wall Finish, AC &amp; Appliances, Deep Cleaning, and custom Other Services enquiries across Erode and surrounding Tamil Nadu towns.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/request"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition-all"
              >
                <Wrench className="w-4 h-4" />
                <span>Book a Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={VIKASA_CONFIG.telUrl}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 font-bold text-sm transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-emerald-700" />
                <span>{VIKASA_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={VIKASA_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </section>

        {/* Grouped Service Catalog */}
        <section className="max-w-6xl mx-auto py-12 sm:py-16 px-4 space-y-14">
          {SERVICE_GROUPS.map((group) => {
            const items = SERVICE_PAGES.filter((s) => s.group === group.id);
            return (
              <div key={group.id} className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {group.label}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((service) => (
                    <article
                      key={service.slug}
                      className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-lg hover:border-emerald-500/50 transition-all flex flex-col justify-between group"
                    >
                      <div>
                        {service.image && (
                          <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                            <Image
                              src={service.image.src}
                              alt={service.image.alt}
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        )}
                        <div className="p-6 space-y-3">
                          <span className="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                            {service.eyebrow}
                          </span>
                          <h3 className="text-lg font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                            <Link href={`/services/${service.slug}`} className="focus:outline-none">
                              {service.shortName}
                            </Link>
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {service.metaDescription}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                        <Link
                          href={`/request?cat=${service.bookingCat}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          <span>Book</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Other Services Enquiry Card (no unsupported service claims) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                Custom Home Service Requests
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                Other Services in Erode
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Have a home maintenance or interior requirement that does not fit cleanly into one of our core categories? Submit it under <strong>Other Services</strong> and our Erode coordinator will call to confirm whether we can support your specific task.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/request?cat=other"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-colors"
              >
                <span>Request Other Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Service Coverage Summary */}
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Service Areas</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Serving Erode City, Nearby Towns &amp; Western Tamil Nadu
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              On-demand home trade technicians serve Erode and nearby localities including Perundurai, Thindal, Bhavani, Gobichettipalayam, Chithode, Modakkurichi, Veerappanchatram, Surampatti, Solar, and Komarapalayam. Complete turnkey interior projects are also undertaken across Coimbatore, Salem, Tiruppur, and Namakkal upon prior consultation.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[...SEO_BRAND.localServiceAreas, ...SEO_BRAND.extendedInteriorAreas].map((area) => (
                <span
                  key={area}
                  className="text-xs font-semibold bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1 rounded-full"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
