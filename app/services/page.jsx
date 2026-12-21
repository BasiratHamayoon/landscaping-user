// app/services/page.jsx
import Link from 'next/link';
import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Clock,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { fetchAllServicesApi } from '@/lib/api';

export const revalidate = 0;

export const metadata = {
  title: 'Landscape & Architectural Divisions | The Maple Landscaping LLC Dubai',
  description:
    'Turnkey master-planned divisions: softscaping, desert horticulture, hardscaping, swimming pools, and outdoor living environments across Dubai & Abu Dhabi.',
};

export default async function ServicesPage() {
  let services = [];
  try {
    services = await fetchAllServicesApi();
  } catch (err) {
    console.error('Failed to load services on /services page:', err.message);
  }

  return (
    <div className="bg-[#fafbfa] min-h-screen py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-800/15 text-emerald-900 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles size={13} className="text-emerald-700" />
            Master-Planned Divisions
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1b3d24] tracking-tight leading-tight">
            Architectural Landscape Services
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Engineered specifically for the UAE climate. Explore our specialized divisions below to discover custom packages, engineering scopes, and turnkey pricing.
          </p>
        </div>

        {/* Empty State Guard */}
        {services.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200/80 shadow-sm">
            <p className="text-slate-500 font-medium">No active service divisions found in database.</p>
          </div>
        ) : (
          /* STUNNING IMAGE-FREE PILLAR DIVISION CARDS */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const title = service.title || service.name;
              const slug = service.slug;
              const subItems = service.subItems || [];
              const startingPrice = service.startingPrice || service.price || 0;
              const divisionNumber = String(index + 1).padStart(2, '0');

              return (
                <div
                  key={service._id || service.id || slug}
                  className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-emerald-600/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle Background Accent Gradient on Hover */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50/50 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:bg-emerald-100/60 transition-colors" />

                  {/* Card Content */}
                  <div className="relative z-10">
                    {/* Top Meta Strip */}
                    <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-900 text-white">
                          DIV {divisionNumber}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Turnkey Division
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-bold border border-emerald-800/10">
                        <Layers size={12} className="text-emerald-700" />
                        {subItems.length} {subItems.length === 1 ? 'Package' : 'Packages'}
                      </span>
                    </div>

                    {/* Division Name & Tagline */}
                    <div className="mt-6">
                      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-[#1b3d24] transition-colors leading-snug">
                        {title}
                      </h2>

                      {service.tagline && (
                        <p className="mt-2 text-xs sm:text-sm font-medium text-emerald-800/90 italic">
                          "{service.tagline}"
                        </p>
                      )}

                      <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {service.shortDescription || service.description || 'Turnkey outdoor planning, micro-climate adaptation, and high-specification architectural execution.'}
                      </p>
                    </div>

                    {/* Included Packages Chips (Previews what's inside) */}
                    {subItems.length > 0 && (
                      <div className="mt-6 pt-5 border-t border-slate-100">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                          Specialized Packages Available:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {subItems.map((sub) => (
                            <Link
                              key={sub.slug}
                              href={`/services/${slug}/${sub.slug}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-100/70 border border-slate-200/80 hover:border-emerald-600/30 text-xs font-semibold text-slate-700 hover:text-emerald-950 transition-colors"
                            >
                              <CheckCircle2 size={12} className="text-emerald-700" />
                              <span className="line-clamp-1">{sub.title || sub.name}</span>
                              <ChevronRight size={11} className="text-slate-400" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Specs & CTA */}
                  <div className="relative z-10 mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-6">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                          Starting Investment
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#1b3d24] font-mono">
                          AED {Number(startingPrice).toLocaleString()}
                        </span>
                      </div>

                      {service.warranty && (
                        <div className="border-l border-slate-200 pl-6">
                          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                            Guarantee
                          </span>
                          <span className="text-xs font-semibold text-slate-700 flex items-center gap-1 mt-0.5">
                            <ShieldCheck size={12} className="text-emerald-700" />
                            {service.warranty}
                          </span>
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/services/${slug}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 group-hover:bg-[#1b3d24] text-white text-xs font-bold transition-all shadow-sm group-hover:shadow-md"
                    >
                      <span>Explore Packages</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}