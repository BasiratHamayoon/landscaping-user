import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Phone,
  MessageSquare,
  ShieldCheck,
  Clock,
  Award,
  CheckCircle2,
  FileCheck2,
  ChevronRight,
  ArrowRight,
  Layers,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getAreaBySlug(slug) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:5001/api/v1';
  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/areas/${slug}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || json;
  } catch {
    return null;
  }
}

async function getServices() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:5001/api/v1';
  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/services`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.serviceCategories || json?.data?.pillars || json?.data || [];
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { area } = await params;
  const result = await getAreaBySlug(area);
  const areaData = result?.area || result?.areaData;
  if (!areaData) {
    return { title: 'Service Zone Not Found | The Maple Landscaping' };
  }
  return {
    title: `Architectural Landscaping in ${areaData.name} | The Maple Landscaping LLC`,
    description: `Complete turnkey landscaping, swimming pool construction, and garden maintenance services in ${areaData.name}, ${areaData.emirate || 'Dubai'}. Consult The Maple Landscaping LLC.`,
  };
}

export default async function AreaPage({ params }) {
  const { area } = await params;
  const [areaPayload, services] = await Promise.all([
    getAreaBySlug(area),
    getServices(),
  ]);

  if (!areaPayload) notFound();

  const areaData = areaPayload.area || areaPayload.areaData || areaPayload;
  const otherAreas = areaPayload.otherAreas || areaPayload.areaList || [];
  const coverImg = areaData.image || areaData.coverImage || 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80';

  return (
    <div className="min-h-screen bg-[#fafbfa]">
      <section className="relative h-[360px] md:h-[460px] overflow-hidden">
        <Image
          src={coverImg}
          alt={areaData.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-900/30" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 sm:px-12 lg:px-20 xl:px-28 pb-10 max-w-5xl">
          <nav className="flex items-center gap-2 text-xs font-semibold text-white/70 mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link href="/area-we-serve" className="hover:text-white transition-colors">Areas We Serve</Link>
            <ChevronRight size={12} />
            <span className="text-emerald-400 font-bold">{areaData.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 backdrop-blur-md">
              <MapPin size={12} /> {areaData.emirate || 'Dubai'} • {areaData.sectorCode || 'DXB-SEC'}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900/80 text-slate-300 border border-slate-700 backdrop-blur-md">
              Status: {areaData.status || 'Active Operations'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-playfair tracking-tight">
            Landscaping & Pools in {areaData.name}
          </h1>
          <p className="text-white/85 text-sm sm:text-base mt-2 max-w-2xl">
            Turnkey outdoor architecture, desert horticulture acclimatization, and DEWA-compliant irrigation engineering.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-12 lg:px-20 xl:px-28 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.18em] text-emerald-800">
                Community Profile & Scope
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair mt-1 mb-4">
                Operational Overview in {areaData.name}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base mb-4">
                {areaData.description || `The Maple Landscaping LLC maintains a full operational cohort servicing residential properties across ${areaData.name}. Our dedicated horticultural crews are trained on the community master developer guidelines, environmental codes, and water preservation parameters.`}
              </p>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
                Whether retrofitting mature palm canopies, engineering temperature-regulated swimming pools, or installing custom pergolas and porcelain outdoor flooring, our teams deliver enduring results built for UAE desert conditions.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-playfair mb-4">
                Services Available in {areaData.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((service) => {
                  const sName = service.title || service.name;
                  const sSlug = service.slug;
                  return (
                    <Link
                      key={sSlug || sName}
                      href={`/services/${sSlug}`}
                      className="group p-5 rounded-2xl border border-slate-200 bg-white hover:border-emerald-600 hover:shadow-md transition-all"
                    >
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-emerald-800 transition-colors mb-1">
                        {sName}
                      </h3>
                      <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed">
                        {service.tagline || service.shortDescription || service.description || 'Turnkey engineering and maintenance.'}
                      </p>
                      <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-emerald-800 opacity-80 group-hover:opacity-100 transition-opacity">
                        View Specification Packages <ArrowRight size={12} />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-playfair mb-5">
                Why Choose The Maple Landscaping in {areaData.name}?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex gap-3.5 p-4 rounded-xl border border-slate-100 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center shrink-0">
                    <Award size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Community Compliance</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Deep familiarity with {areaData.name} developer NOC approvals, access gate permissions, and site working hour restrictions.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-4 rounded-xl border border-slate-100 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Rapid On-Site Mobilization</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Local crew positioning ensures prompt routine maintenance cycles and fast-turnaround emergency irrigation response.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-4 rounded-xl border border-slate-100 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center shrink-0">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Municipal Water Protocols</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Authorized DEWA tap connections, smart Hunter/Rain Bird controller integration, and water permit compliance ({areaData.waterPermitStatus || 'DEWA Approved'}).
                    </p>
                  </div>
                </div>

                <div className="flex gap-3.5 p-4 rounded-xl border border-slate-100 bg-white">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100/80 text-emerald-800 flex items-center justify-center shrink-0">
                    <FileCheck2 size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">Transparent Architectural BOQs</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">
                      Detailed itemized contracts covering material certifications, plant health guarantees, and structured milestone billing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800">
                Zone Metrics
              </span>
              <h3 className="text-lg font-bold text-slate-900 font-playfair mt-1 mb-4">
                Operational Statistics
              </h3>
              <dl className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <dt className="text-slate-500">Zone Code</dt>
                  <dd className="font-mono font-bold text-slate-800">{areaData.customId || areaData.sectorCode || 'DXB-SEC-01'}</dd>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <dt className="text-slate-500">Emirate Jurisdiction</dt>
                  <dd className="font-bold text-slate-800">{areaData.emirate || 'Dubai'}</dd>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <dt className="text-slate-500">Active Contracts</dt>
                  <dd className="font-bold text-emerald-800">{areaData.activeContractsCount || 1} Sites</dd>
                </div>
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <dt className="text-slate-500">Water Permitting</dt>
                  <dd className="font-bold text-slate-800">{areaData.waterPermitStatus || 'DEWA Compliant'}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Avg Property Scope</dt>
                  <dd className="font-bold text-slate-800">{areaData.avgProjectBudget || 'AED 150,000+'}</dd>
                </div>
              </dl>

              {areaData.propertyTypes && areaData.propertyTypes.length > 0 && (
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Serviced Typologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {areaData.propertyTypes.map((ptype, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 text-slate-700">
                        {ptype}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-emerald-900 bg-[#1b3d24] text-white p-6 shadow-md">
              <h3 className="text-lg font-bold font-playfair mb-2">
                Consult With Our {areaData.name} Engineer
              </h3>
              <p className="text-white/80 text-xs leading-relaxed mb-6">
                Book a site inspection with our landscaping architect to review existing soil, elevation, and design possibilities.
              </p>
              <div className="space-y-2.5">
                <Link
                  href="/contact"
                  className="block w-full py-2.5 text-center bg-white text-emerald-900 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-emerald-50 transition-colors"
                >
                  Book Free Site Survey
                </Link>
                <a
                  href="https://wa.me/971586453671"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 text-center bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#20ba59] transition-colors"
                >
                  <MessageSquare size={14} /> WhatsApp Inquiry
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {otherAreas.length > 0 && (
        <section className="px-6 sm:px-12 lg:px-20 xl:px-28 py-10 bg-slate-100/70 border-t border-slate-200">
          <h2 className="text-base font-bold text-slate-900 font-playfair mb-4 text-center uppercase tracking-wider">
            Other Premier Communities We Service
          </h2>
          <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
            {otherAreas
              .filter((a) => a.slug !== areaData.slug)
              .map((a) => (
                <Link
                  key={a.slug || a.id}
                  href={`/area-we-serve/${a.slug}`}
                  className="px-4 py-1.5 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-700 hover:border-emerald-600 hover:text-emerald-800 hover:bg-emerald-50/50 transition-colors shadow-2xs"
                >
                  {a.name}
                </Link>
              ))}
          </div>
        </section>
      )}
    </div>
  );
}