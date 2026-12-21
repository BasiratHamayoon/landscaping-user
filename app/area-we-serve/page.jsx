import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, MessageSquare, ArrowRight, CheckCircle2 } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Areas We Serve | The Maple Landscaping LLC - Dubai & UAE',
  description: 'The Maple Landscaping LLC delivers turnkey architectural landscaping, swimming pool construction, and horticultural management across Dubai and UAE premier communities.',
};

async function getAreas() {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:5001/api/v1';
  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/areas`, {
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return json?.data?.areaList || json?.data?.areas || json?.areas || json?.areaList || [];
  } catch {
    return [];
  }
}

export default async function AreaWeServePage() {
  const areas = await getAreas();

  return (
    <div className="min-h-screen bg-[#fafbfa]">
      <section className="relative h-[340px] md:h-[440px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1800&q=80&auto=format&fit=crop"
          alt="Dubai luxury communities landscaping"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 sm:px-12 lg:px-20 max-w-4xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-emerald-400 mb-3 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/50">
            Operational Coverage & Zones
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-playfair tracking-tight mb-3">
            Areas We Serve Across the UAE
          </h1>
          <p className="text-white/85 text-sm sm:text-base md:text-lg leading-relaxed">
            From private villa estates in Palm Jumeirah and Emirates Hills to desert sanctuaries across Dubai and Abu Dhabi, The Maple Landscaping LLC deploys dedicated horticultural crews and engineering teams.
          </p>
        </div>
      </section>

      <section className="px-6 sm:px-12 lg:px-20 xl:px-28 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-[0.18em] text-emerald-800">
              Regional Operations
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair mt-1">
              Premier Communities Under Our Care
            </h2>
          </div>
          <p className="text-slate-600 text-sm max-w-md">
            All zones operate with Municipality compliance, direct DEWA irrigation tap authorizations, and dedicated on-site supervisors.
          </p>
        </div>

        {areas.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <MapPin size={32} className="mx-auto text-slate-400 mb-2" />
            <p className="text-base font-semibold text-slate-800">Updating Operational Service Zones</p>
            <p className="text-xs text-slate-500 mt-1">Our current regional project map is being refreshed. Please contact us directly for coverage validation.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((area) => {
              const coverImg = area.image || area.coverImage || 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?w=800&q=80';
              return (
                <Link
                  key={area.slug || area.id}
                  href={`/area-we-serve/${area.slug}`}
                  className="group relative rounded-2xl overflow-hidden h-[260px] md:h-[300px] shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 bg-slate-900"
                >
                  <Image
                    src={coverImg}
                    alt={area.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent group-hover:from-emerald-950/90 transition-colors duration-300" />
                  
                  <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    {area.sectorCode || area.emirate || 'Dubai'}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-center gap-2 mb-1.5">
                      <MapPin size={16} className="text-emerald-400 shrink-0" />
                      <h3 className="text-white font-bold text-lg font-playfair tracking-wide group-hover:text-emerald-200 transition-colors">
                        {area.name}
                      </h3>
                    </div>
                    {area.description && (
                      <p className="text-white/75 text-xs line-clamp-2 leading-relaxed mb-3">
                        {area.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-semibold text-emerald-300">
                      <span>{area.activeContractsCount || 1}+ Active Contracts</span>
                      <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Explore Zone <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="px-6 sm:px-12 lg:px-20 xl:px-28 py-14 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
            Expanding Footprint
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-playfair mt-3 mb-3">
            Don't See Your Community Listed?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
            The Maple Landscaping LLC undertakes high-specification private residential estates and commercial developments across all seven emirates. Reach out to verify logistical feasibility for your site survey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-7 py-3 bg-emerald-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-emerald-900 transition-colors shadow-md"
            >
              Request Site Feasibility
            </Link>
            <a
              href="https://wa.me/971586453671"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#20ba59] transition-colors shadow-md"
            >
              <MessageSquare size={14} /> WhatsApp +971 58 645 3671
            </a>
            <a
              href="tel:+971586453671"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-slate-50 transition-colors"
            >
              <Phone size={14} /> Call Operations
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}