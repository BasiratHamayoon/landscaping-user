// app/services/[service]/[subService]/page.jsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Phone,
  MessageCircle,
  FileCheck,
} from 'lucide-react';
import { fetchSubServiceBySlugApi } from '@/lib/api';
import ServiceSidebar from '@/components/services/ServiceSidebar';
import ServiceContactCard from '@/components/services/ServiceContactCard';

export const revalidate = 0;

export async function generateMetadata({ params }) {
  const { service: serviceSlug, subService: subServiceSlug } = await params;
  try {
    const data = await fetchSubServiceBySlugApi(serviceSlug, subServiceSlug);
    if (!data?.service) return { title: 'Package Not Found' };
    return {
      title: `${data.service.title} | ${data.parent?.title || 'Services'} | The Maple Landscaping LLC`,
      description:
        data.description?.overview ||
        data.service.description ||
        data.service.shortDescription ||
        'Turnkey architectural landscaping package in Dubai & Abu Dhabi.',
    };
  } catch {
    return { title: 'Service Package | The Maple Landscaping LLC' };
  }
}

export default async function SubServicePage({ params }) {
  const { service: serviceSlug, subService: subServiceSlug } = await params;

  let data;
  try {
    data = await fetchSubServiceBySlugApi(serviceSlug, subServiceSlug);
  } catch (err) {
    return notFound();
  }

  const { parent, service, description } = data;
  if (!service) return notFound();

  // Resolve Image from service or description with clean fallback
  const subImage =
    service.image ||
    service.coverImage ||
    description?.image ||
    'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80';

  const price = service.price || service.startingPrice || description?.startingPrice || 0;
  const features = service.features || description?.features || [];
  const benefits = service.benefits || description?.benefits || [];
  const processSteps = service.process || description?.process || [];
  const galleryImages = Array.isArray(service.galleryImages) ? service.galleryImages : [];
  const relatedSubs = Array.isArray(service.relatedSubServices) ? service.relatedSubServices : [];

  return (
    <div className="bg-[#fafbfa] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs Navigation */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8 uppercase tracking-wider flex-wrap">
          <Link href="/" className="hover:text-emerald-800 transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-emerald-800 transition-colors">
            Services
          </Link>
          <span>/</span>
          <Link
            href={`/services/${parent?.slug || serviceSlug}`}
            className="hover:text-emerald-800 transition-colors"
          >
            {parent?.title || 'Division'}
          </Link>
          <span>/</span>
          <span className="text-emerald-900 font-bold">{service.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sticky Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <ServiceSidebar
              currentSlug={parent?.slug || serviceSlug}
              activeSubSlug={subServiceSlug}
            />
            <ServiceContactCard />
          </div>

          {/* Main Content Area */}
          <main className="lg:col-span-3 space-y-8">
            
            {/* HERO CARD WITH PRIMARY SUB-SERVICE IMAGE */}
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm">
              <div className="relative h-72 sm:h-96 w-full bg-slate-100 overflow-hidden">
                <img
                  src={subImage}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                {/* Floating Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-800/90 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles size={12} />
                    {parent?.title || 'Specialized Package'}
                  </span>

                  <span className="bg-[#1b3d24]/90 backdrop-blur-md text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full shadow-lg font-mono">
                    Starting AED {Number(price).toLocaleString()}
                  </span>
                </div>

                {/* Hero Title & Caption */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                    {service.title}
                  </h1>
                  <p className="mt-2 text-xs sm:text-sm text-slate-200 max-w-2xl line-clamp-2">
                    {service.shortDescription || description?.shortDescription || service.description}
                  </p>
                </div>
              </div>

              {/* Package Specifications Bar */}
              <div className="p-6 sm:p-8 bg-white">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Turnkey Price
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#1b3d24] font-mono">
                      AED {Number(price).toLocaleString()}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Timeline
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <Clock size={13} className="text-emerald-700" />
                      {service.duration || 'N/A'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Warranty
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <ShieldCheck size={13} className="text-emerald-700" />
                      {service.warranty || 'Included'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      Parent Division
                    </span>
                    <Link
                      href={`/services/${parent?.slug || serviceSlug}`}
                      className="text-xs sm:text-sm font-semibold text-emerald-800 hover:underline flex items-center gap-1 mt-0.5 truncate"
                    >
                      <Layers size={13} className="text-emerald-700 flex-shrink-0" />
                      <span className="truncate">{parent?.title || 'Division'}</span>
                    </Link>
                  </div>
                </div>

                {/* Scope & Description */}
                <div className="mt-6 space-y-3">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Scope of Architectural Works
                  </h2>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {service.description || service.shortDescription || description?.overview}
                  </p>
                </div>
              </div>
            </div>

            {/* Gallery Images (if provided by backend) */}
            {galleryImages.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                <h2 className="font-serif text-lg font-bold text-slate-900">
                  Project Work Gallery
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative h-32 sm:h-44 rounded-xl overflow-hidden bg-slate-100 border border-slate-200"
                    >
                      <img
                        src={img}
                        alt={`${service.title} gallery ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions & Client Benefits Grid */}
            {(features.length > 0 || benefits.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Features & Inclusions */}
                {features.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                    <h3 className="font-serif text-lg font-bold text-[#1b3d24] flex items-center gap-2">
                      <FileCheck className="w-5 h-5 text-emerald-800" />
                      Package Inclusions
                    </h3>
                    <ul className="space-y-2.5">
                      {features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Key Benefits */}
                {benefits.length > 0 && (
                  <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
                    <h3 className="font-serif text-lg font-bold text-[#1b3d24] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-800" />
                      Property Benefits
                    </h3>
                    <ul className="space-y-2.5">
                      {benefits.map((ben, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Execution Process Steps */}
            {processSteps.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h3 className="font-serif text-lg font-bold text-[#1b3d24]">
                  Execution Process & Milestones
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5"
                    >
                      <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/60 px-2 py-0.5 rounded-md">
                        Step {step.step || idx + 1}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Book Inspection CTA Strip */}
            <div className="bg-gradient-to-r from-[#1b3d24] to-[#0f5132] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold">
                  Book a Site Survey for This Package
                </h3>
                <p className="text-xs sm:text-sm text-slate-200">
                  Our senior landscape engineers conduct on-site feasibility across Dubai & Abu Dhabi.
                </p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`https://wa.me/971586453671?text=${encodeURIComponent(
                    `Hello The Maple Landscaping, I would like to inquire about the package: ${service.title} (AED ${price.toLocaleString()})`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-emerald-900 text-xs font-bold hover:bg-emerald-50 transition shadow-sm"
                >
                  <MessageCircle size={15} className="text-emerald-700" />
                  Inquire via WhatsApp
                </a>

                <a
                  href="tel:+971586453671"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white transition border border-white/20"
                  aria-label="Call directly"
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>

            {/* Related Sibling Packages */}
            {relatedSubs.length > 0 && (
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    Other {parent?.title} Packages
                  </h3>
                  <Link
                    href={`/services/${parent?.slug || serviceSlug}`}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
                  >
                    View All
                    <ArrowRight size={12} />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedSubs.map((rel) => {
                    const relImg =
                      rel.image ||
                      rel.coverImage ||
                      'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80';
                    const relPrice = rel.price || rel.startingPrice || 0;

                    return (
                      <Link
                        key={rel.slug}
                        href={`/services/${parent?.slug || serviceSlug}/${rel.slug}`}
                        className="bg-white p-3.5 rounded-2xl border border-slate-200/80 hover:border-emerald-600/40 hover:shadow-md transition-all flex items-center gap-4 group"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                          <img
                            src={relImg}
                            alt={rel.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-800 group-hover:text-emerald-900 line-clamp-1">
                            {rel.title}
                          </h4>
                          <span className="text-[11px] font-mono font-bold text-emerald-800 mt-1 block">
                            AED {Number(relPrice).toLocaleString()}
                          </span>
                        </div>
                        <ArrowRight size={13} className="text-slate-400 group-hover:text-emerald-800 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
}