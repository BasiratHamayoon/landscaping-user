'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { fetchAllServices } from '@/redux/actions/serviceActions';

gsap.registerPlugin(ScrollTrigger);

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80&auto=format&fit=crop';

const formatServicePrice = (price) => {
  const n = Number(price || 0);
  if (!n) return 'Get a Free Consultation';
  return `From AED ${n.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export default function ServicesSection() {
  const containerRef = useRef(null);
  const dispatch = useDispatch();

  // Live services from Redux (populated by GET /api/v1/services)
  const servicesState = useSelector((state) => state.services || {});
  const liveServices =
    servicesState.serviceCategories ||
    servicesState.services ||
    servicesState.items ||
    [];
  const loading = servicesState.loading || servicesState.isLoading || false;

  useEffect(() => {
    if (liveServices.length === 0 && !loading) {
      dispatch(fetchAllServices());
    }
  }, [dispatch, liveServices.length, loading]);

  // Build dynamic groups: each backend pillar = category, subItems = cards
  const groups = (Array.isArray(liveServices) ? liveServices : [])
    .map((pillar) => {
      const subItems = pillar.subItems || pillar.subServices || [];

      const items = subItems.map((sub) => ({
        title: sub.title || sub.name || 'Service',
        sub: formatServicePrice(sub.startingPrice ?? sub.price),
        img: sub.image || sub.coverImage || pillar.image || pillar.coverImage || FALLBACK_IMAGE,
        link: `/services/${pillar.slug}/${sub.slug || ''}`,
      }));

      // Pillar with no sub-services renders itself as a single card
      if (items.length === 0) {
        items.push({
          title: pillar.title || pillar.name || 'Service',
          sub: formatServicePrice(pillar.startingPrice ?? pillar.price),
          img: pillar.image || pillar.coverImage || FALLBACK_IMAGE,
          link: `/services/${pillar.slug || ''}`,
        });
      }

      return {
        category: pillar.title || pillar.name || 'Services',
        items: items.slice(0, 8),
      };
    })
    .filter((g) => g.items.length > 0);

  const groupsKey = groups.map((g) => g.category).join('|');

  // GSAP animation with safe fromTo + clearProps to prevent stuck opacity
  useGSAP(
    () => {
      const ctx = gsap.context(() => {
        // Animate main heading safely
        gsap.fromTo(
          '.svc-main-header',
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'all',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
            },
          }
        );

        // Animate dynamic categories & cards
        const groupEls = gsap.utils.toArray('.svc-group');
        groupEls.forEach((group) => {
          const title = group.querySelector('.svc-cat-title');
          const cards = group.querySelectorAll('.svc-card');

          if (title) {
            gsap.fromTo(
              title,
              { x: -20, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: {
                  trigger: group,
                  start: 'top 85%',
                },
              }
            );
          }

          if (cards.length > 0) {
            gsap.fromTo(
              cards,
              { y: 35, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power2.out',
                clearProps: 'all',
                scrollTrigger: {
                  trigger: group,
                  start: 'top 85%',
                },
              }
            );
          }
        });

        ScrollTrigger.refresh();
      }, containerRef);

      return () => ctx.revert();
    },
    { scope: containerRef, dependencies: [groupsKey] }
  );

  return (
    <section ref={containerRef} className="py-16 md:py-24 bg-white">
      <div className="px-8 sm:px-12 lg:px-20 xl:px-28">
        
        {/* ======================================================== */}
        {/* MAIN SERVICES HEADING SECTION                             */}
        {/* ======================================================== */}
        <div className="svc-main-header text-center max-w-2xl mx-auto mb-14 md:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full mb-3.5 border border-primary/20">
            <Sparkles size={12} className="text-amber-500" />
            Architectural Disciplines
          </div>

          <h2 className="font-serif-elegant text-3xl md:text-5xl font-bold text-darkText leading-tight mb-3">
            Our <span className="text-primary">Services</span>
          </h2>

          <p className="text-xs md:text-sm text-gray-600 leading-relaxed max-w-xl mx-auto">
            From architectural swimming pools and timber pergolas to routine horticultural care, explore our comprehensive turnkey landscaping solutions across Dubai.
          </p>

          <div className="w-16 h-1 bg-primary mx-auto rounded-full mt-4" />
        </div>

        {/* Loading Skeleton */}
        {loading && groups.length === 0 && (
          <div className="space-y-12 animate-pulse">
            {[0, 1].map((g) => (
              <div key={g}>
                <div className="h-6 w-56 bg-gray-100 rounded-md mb-6" />
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {[0, 1, 2, 3].map((c) => (
                    <div key={c}>
                      <div className="aspect-[4/3] rounded-xl bg-gray-100" />
                      <div className="h-4 w-3/4 bg-gray-100 rounded mt-4" />
                      <div className="h-3 w-1/2 bg-gray-100 rounded mt-2" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Live Service Groups */}
        <div className="space-y-16 md:space-y-20">
          {groups.map((group, groupIdx) => (
            <div key={`${group.category}-${groupIdx}`} className="svc-group">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="svc-cat-title text-lg md:text-2xl font-bold text-darkText underline underline-offset-8 decoration-primary decoration-2">
                  {group.category}
                </h3>
                <Link
                  href="/services"
                  className="hidden sm:flex items-center gap-1 text-[11px] font-bold tracking-widest uppercase text-gray-400 hover:text-primary transition"
                >
                  View All <ArrowRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {group.items.map((item, itemIdx) => (
                  <Link
                    href={item.link}
                    key={`${item.title}-${itemIdx}`}
                    className="svc-card group block overflow-hidden"
                  >
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 shadow-sm border border-gray-100">
                      <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        className="object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 z-10" />
                    </div>

                    <div className="pt-4">
                      <h4 className="text-sm md:text-[15px] font-bold text-darkText group-hover:text-primary transition-colors duration-300 leading-tight">
                        {item.title}
                      </h4>
                      <p className="text-[11px] md:text-xs text-gray-500 mt-1.5 font-medium tracking-wide">
                        {item.sub}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {!loading && groups.length === 0 && (
          <div className="text-center py-16">
            <p className="text-sm text-gray-500 font-medium">
              Our live services catalog is being curated right now.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-4 text-xs font-bold tracking-wider uppercase text-primary hover:underline"
            >
              Request a Consultation <ArrowRight size={14} />
            </Link>
          </div>
        )}

        {/* Mobile View All CTA */}
        <div className="mt-12 text-center sm:hidden">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-gray-50 border border-gray-200 text-darkText hover:text-primary hover:border-primary text-xs font-bold tracking-wider px-6 py-3 rounded-md transition"
          >
            EXPLORE ALL SERVICES <ArrowRight size={14} />
          </Link>
        </div>

      </div>
    </section>
  );
}