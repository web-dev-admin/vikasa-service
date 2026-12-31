import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  HelpCircle,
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
import {
  SERVICE_PAGES,
  getRelatedServices,
  getServiceBySlug,
} from '@/lib/seo/services';
import { buildServiceDetailGraph } from '@/lib/seo/schema';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: 'Service Not Found',
      robots: { index: false, follow: false },
    };
  }

  const canonical = absoluteUrl(`/services/${service.slug}`);
  const ogImage = service.image
    ? {
        url: service.image.src,
        alt: service.image.alt,
      }
    : {
        url: SEO_BRAND.ogImagePath,
        width: SEO_BRAND.ogImageWidth,
        height: SEO_BRAND.ogImageHeight,
        alt: SEO_BRAND.ogImageAlt,
      };

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${service.seoTitle} | Vikasa Services`,
      description: service.metaDescription,
      url: canonical,
      siteName: SEO_BRAND.shortName,
      locale: 'en_IN',
      type: 'website',
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.seoTitle} | Vikasa Services`,
      description: service.metaDescription,
      images: [ogImage.url],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service);
  const bookingUrl = `/request?cat=${service.bookingCat}`;
  const coverageAreas = service.extendedCoverage
    ? [...SEO_BRAND.localServiceAreas, ...SEO_BRAND.extendedInteriorAreas]
    : [...SEO_BRAND.localServiceAreas];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-600 selection:text-white flex flex-col">
      <JsonLd data={buildServiceDetailGraph(service)} />

      <HeaderNav />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 border-b border-slate-200/70 py-10 sm:py-14 px-4">
          <div className="max-w-6xl mx-auto space-y-6">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-600"
            >
              <Link href="/" className="hover:text-emerald-700 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <Link href="/services" className="hover:text-emerald-700 transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-900 font-bold" aria-current="page">
                {service.shortName}
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={service.image ? 'lg:col-span-7 space-y-5' : 'lg:col-span-9 space-y-5'}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{service.eyebrow}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {service.h1}
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                  {service.intro}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
                  <Link
                    href={bookingUrl}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-lg shadow-emerald-700/20 transition-all"
                  >
                    <Wrench className="w-4 h-4 text-emerald-200" />
                    <span>Book {service.shortName}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href={VIKASA_CONFIG.telUrl}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-900 border border-slate-200 font-bold text-sm transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-emerald-700" />
                    <span>Call {VIKASA_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={VIKASA_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-700" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {service.image && (
                <div className="lg:col-span-5">
                  <figure className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                    <div className="relative h-64 sm:h-72 w-full bg-slate-100">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs text-slate-600 bg-white border-t border-slate-100">
                      {service.image.caption}
                    </figcaption>
                  </figure>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Detailed Overview & Highlights */}
        <section className="max-w-6xl mx-auto py-12 sm:py-16 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                What to Expect with Vikasa {service.shortName}
              </h2>
              {service.overviewParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-sm sm:text-base text-slate-600 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <aside className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-xs space-y-4">
              <h2 className="text-base font-black text-slate-900">
                Why Choose Vikasa Services
              </h2>
              <ul className="space-y-3">
                {service.highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 space-y-0.5">
                <p className="font-semibold text-emerald-800">
                  Category: {service.serviceCategory}
                </p>
                <p className="font-semibold text-slate-800">{SEO_BRAND.legalName}</p>
                <p>
                  {VIKASA_CONFIG.address.street}, {VIKASA_CONFIG.address.city},{' '}
                  {VIKASA_CONFIG.address.state} - {VIKASA_CONFIG.address.postalCode}
                </p>
                <p>{SEO_BRAND.openingHoursDisplay}</p>
              </div>
            </aside>
          </div>
        </section>

        {/* Scope / Offerings */}
        <section className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-200/70">
          <div className="mb-8 space-y-1">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              Service Scope
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {service.shortName} Solutions We Offer
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.offerings.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-2"
              >
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-200/70">
          <div className="mb-8 space-y-1">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Our 4-Step {service.shortName} Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, index) => (
              <div
                key={step.title}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2"
              >
                <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">
                  0{index + 1}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Coverage Areas */}
        <section className="max-w-6xl mx-auto py-10 px-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-600" />
              <span>Service Coverage</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Areas Covered for {service.shortName}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              {service.extendedCoverage
                ? `We provide ${service.shortName.toLowerCase()} across Erode city and surrounding towns, as well as scheduled turnkey projects in Coimbatore, Salem, Tiruppur, and Namakkal.`
                : `Our coordinator dispatches verified technicians for ${service.shortName.toLowerCase()} across Erode city and surrounding localities listed below.`}
            </p>
            <div className="flex flex-wrap gap-2">
              {coverageAreas.map((area) => (
                <span
                  key={area}
                  className="text-xs font-semibold bg-emerald-50/70 text-emerald-900 border border-emerald-200/70 px-3 py-1 rounded-full"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-5xl mx-auto py-12 px-4 border-t border-slate-200/70">
          <div className="text-center mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Common Questions</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {service.shortName} FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {service.faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"
              >
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-2 flex items-start gap-2.5">
                  <span className="text-emerald-600 font-black">Q{index + 1}.</span>
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Services */}
        <section className="max-w-6xl mx-auto py-12 px-4 border-t border-slate-200/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Related Services in Erode
            </h2>
            <Link
              href="/services"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    {item.groupLabel}
                  </span>
                  <h3 className="text-sm font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.shortName}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.eyebrow}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 pb-16">
          <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl space-y-4">
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
              Ready to Get Started?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight max-w-2xl">
              Book {service.shortName} in Erode with Verified Coordination
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-2xl leading-relaxed">
              Submit your requirement online in under a minute or speak directly with our Erode coordination desk for scheduling and consultation.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <Link
                href={bookingUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-emerald-50 font-bold text-sm transition-colors"
              >
                <Wrench className="w-4 h-4 text-emerald-700" />
                <span>Book Now Online</span>
              </Link>
              <a
                href={VIKASA_CONFIG.telUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-sm border border-emerald-500/40 transition-colors"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call {VIKASA_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={VIKASA_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
