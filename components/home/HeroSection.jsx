'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  MessageCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Compass,
  Trees,
} from 'lucide-react';

export default function HeroSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // Background image cinematic slow zoom
      gsap.fromTo(
        '.hero-bg-img',
        { scale: 1.12 },
        { scale: 1, duration: 2.2, ease: 'power2.out' }
      );

      // Staggered UI entry
      tl.from('.hero-badge-pill', {
        y: 18,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          '.hero-heading-line',
          {
            y: 35,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          },
          '-=0.3'
        )
        .from(
          '.hero-subtext',
          {
            y: 18,
            opacity: 0,
            duration: 0.5,
          },
          '-=0.35'
        )
        .from(
          '.hero-cta-group',
          {
            y: 20,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
          },
          '-=0.25'
        )
        .from(
          '.hero-feature-item',
          {
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.06,
          },
          '-=0.2'
        );
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="relative w-full min-h-[480px] md:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#0c1a11]"
    >
      {/* 1. Cinematic Background Image */}
      <div className="absolute inset-0 hero-bg-img will-change-transform z-0">
        <Image
          src="/bg01.jpg" // Note: Put your file in `public/bg01.jpg` (or change to "/b01.jpg")
          alt="Luxury Dubai Villa Landscape Architecture by The Maple Landscaping"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>

      {/* 2. Layered Contrast Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c1a11]/90 via-[#0c1a11]/70 to-black/30 pointer-events-none z-[1] w-full md:w-[75%] lg:w-[65%]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c1a11]/60 via-transparent to-black/20 pointer-events-none z-[1]" />

      {/* 3. Hero Content Container */}
      <div className="relative z-10 px-8 sm:px-12 lg:px-20 xl:px-28 w-full py-8 md:py-12">
        <div className="max-w-3xl">
          {/* Top Pill Badge */}
          <div className="hero-badge-pill inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-md text-emerald-300 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-3.5 py-1 rounded-full mb-3.5 border border-white/20 shadow-md">
            <Sparkles size={12} className="text-[#e2b764]" />
            <span>THE MAPLE LANDSCAPING • DUBAI</span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-white text-3xl sm:text-4xl lg:text-[3.25rem] font-bold leading-[1.1] tracking-tight mb-4"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            <span className="hero-heading-line block text-white/95">
              Bespoke Landscape
            </span>
            <span className="hero-heading-line block text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-green-300 to-emerald-400">
              Design & Architecture.
            </span>
          </h1>

          {/* Sub-headline Description */}
          <p className="hero-subtext text-gray-300 text-xs sm:text-sm md:text-[15px] leading-relaxed mb-6 max-w-xl font-light">
            Transforming luxury villas, commercial spaces, and outdoor estates
            across Dubai. From custom swimming pools and pergolas to lush living
            gardens — designed, built, and maintained to perfection.
          </p>

          {/* Action CTAs */}
          <div className="hero-cta-group flex flex-wrap items-center gap-3 mb-6">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 bg-[#2d5a32] hover:bg-[#234727] text-white text-xs sm:text-[13px] font-bold tracking-wider px-6 py-3 rounded-lg transition-all duration-300 shadow-lg shadow-green-950/40 hover:-translate-y-0.5 border border-emerald-500/30"
            >
              <Trees size={15} className="text-emerald-300" />
              <span>BOOK FREE SITE VISIT</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <a
              href="https://wa.me/971586453671"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-[13px] font-bold tracking-wider px-5 py-3 rounded-lg transition-all duration-300 shadow-md shadow-emerald-950/30 hover:-translate-y-0.5"
            >
              <MessageCircle size={15} />
              <span>WHATSAPP NOW</span>
            </a>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-xs sm:text-[13px] font-semibold tracking-wider px-5 py-3 rounded-lg transition-all duration-300 hover:border-emerald-400/50"
            >
              <span>View Portfolio</span>
              <Compass size={14} className="text-emerald-400" />
            </Link>
          </div>

          {/* Trust Highlights Strip */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <div className="hero-feature-item flex items-center gap-1.5 text-xs text-gray-300">
              <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0" />
              <span>Free 3D Design & Consultation</span>
            </div>
            <div className="hero-feature-item flex items-center gap-1.5 text-xs text-gray-300">
              <ShieldCheck size={15} className="text-emerald-400 flex-shrink-0" />
              <span>Dubai Municipality Approved</span>
            </div>
            <div className="hero-feature-item flex items-center gap-1.5 text-xs text-gray-300">
              <Trees size={15} className="text-emerald-400 flex-shrink-0" />
              <span>All UAE Prime Locations</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}