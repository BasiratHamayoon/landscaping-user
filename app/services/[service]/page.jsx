// app/services/[service]/page.jsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  ChevronRight,
  PhoneCall,
  MessageCircle,
} from 'lucide-react';
import { fetchServiceBySlugApi } from '@/lib/api';
import ServiceSidebar from '@/components/services/ServiceSidebar';
import ServiceContactCard from '@/components/services/ServiceContactCard';

export const revalidate = 0;

export async function generateMetadata({ params }) {
  const { service: serviceSlug } = await params;
  try {
    const data = await fetchServiceBySlugApi(serviceSlug);
    if (!data?.service) return { title: 'Service Not Found' };
    return {
      title: `${data.service.title} | The Maple Landscaping LLC`,
      description:
        data.description?.overview ||
        data.service.shortDescription ||
        data.service.description ||
        'Architectural landscaping services in Dubai & Abu Dhabi.',
    };
  } catch {
    return { title: 'Services | The Maple Landscaping LLC' };
  }
}

export default async function ServicePillarPage({ params }) {
  const { service: serviceSlug } = await params;

  let data;
  try {
    data = await fetchServiceBySlugApi(serviceSlug);
  } catch (err) {
    return notFound();
  }

  const { service, description, isSubService } = data;
  if (!service) return notFound();

  const subItems = service.subItems || [];

  return (
    <div className="bg-[#fafbfa] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 uppercase tracking-wider">
          <Link href="/" className="hover:text-emerald-800 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-emerald-800 transition-colors">
            Services
          </Link>
          <span>/</span>
          <span className="text-emerald-900 font-bold">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: Sidebar & Inquiries */}
          <div className="lg:col-span-1 space-y-6">
            <ServiceSidebar currentSlug={serviceSlug} />
            <ServiceContactCard />
          </div>

          {/* Right Column: Division Overview & Photo Sub-Services */}
          <main className="lg:col-span-3 space-y-10">
            
            {/* IMAGE-FREE DIVISION EDITORIAL MANIFESTO */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-50/60 rounded-full blur-3xl pointer-events-none -mr-24 -mt-24" />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900 text-white text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles size={12} />
                    Primary Division
                  </span>

                  <span className="text-xs font-mono font-bold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-800/10">
                    {subItems.length} {subItems.length === 1 ? 'Specialized Package' : 'Specialized Packages'}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1b3d24] leading-tight">
                  {description?.title || service.title}
                </h1>

                {service.tagline && (
                  <p className="mt-3 text-sm sm:text-base font-medium text-emerald-800/90 italic">
                    "{service.tagline}"
                  </p>
                )}

                <p className="mt-5 text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
                  {description?.overview || service.description || service.shortDescription}
                </p>

                {/* Division Benchmarks Bar */}
                <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 gap-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Division Baseline Investment
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#1b3d24] font-mono">
                      AED {Number(service.startingPrice || 0).toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Average Lead Time
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <Clock size={13} className="text-emerald-700" />
                      {service.duration || 'N/A'}
                    </span>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Structural Guarantee
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <ShieldCheck size={13} className="text-emerald-700" />
                      {service.warranty || 'Included'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* HERE ARE THE DETAILED SUB-SERVICES WITH FULL PHOTOGRAPHS */}
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#1b3d24]">
                    Specialized Packages Under This Division
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Select a package below for exact specifications, materials, and direct booking.
                  </p>
                </div>
              </div>

              {subItems.length === 0 ? (
                <div className="bg-white rounded-2xl p-8 text-center text-slate-500 text-sm border border-slate-200">
                  No specialized packages currently published under this division.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {subItems.map((sub) => {
                    const subImage =
                      sub.image ||
                      sub.coverImage ||
                      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80';
                    const subPrice = sub.price || sub.startingPrice || 0;

                    return (
                      <div
                        key={sub._id || sub.id || sub.slug}
                        className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                      >
                        {/* Sub-Service Image with Badges */}
                        <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                          <img
                            src={subImage}
                            alt={sub.title || sub.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70" />

                          {/* Price Tag Overlay */}
                          <div className="absolute top-3.5 right-3.5 bg-[#1b3d24]/95 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg font-mono">
                            AED {Number(subPrice).toLocaleString()}
                          </div>

                          {/* Warranty Badge Overlay */}
                          {sub.warranty && (
                            <div className="absolute bottom-3.5 left-3.5 bg-white/95 backdrop-blur-md text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow">
                              <ShieldCheck size={12} className="text-emerald-700" />
                              {sub.warranty}
                            </div>
                          )}
                        </div>

                        {/* Sub-Service Details */}
                        <div className="p-6 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-1.5">
                              <Clock size={12} className="text-slate-400" />
                              <span>{sub.duration || 'Execution: N/A'}</span>
                            </div>

                            <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-900 transition-colors line-clamp-1">
                              {sub.title || sub.name}
                            </h3>

                            <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                              {sub.shortDescription || sub.description}
                            </p>

                            {/* Package Features Checklist */}
                            {Array.isArray(sub.features) && sub.features.length > 0 && (
                              <ul className="mt-4 pt-3.5 border-t border-slate-100 space-y-1.5">
                                {sub.features.slice(0, 3).map((feat, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-center gap-2 text-[11px] text-slate-600 font-medium"
                                  >
                                    <CheckCircle2 size={12} className="text-emerald-700 flex-shrink-0" />
                                    <span className="line-clamp-1">{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          {/* Card CTA Footer */}
                          <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                              Turnkey Package
                            </span>

                            <Link
                              href={`/services/${service.slug}/${sub.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 transition-colors"
                            >
                              View Scope & Specs
                              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}