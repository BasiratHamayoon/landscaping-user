'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Leaf,
  Sparkles,
  Compass,
} from 'lucide-react';

export default function HeroSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      // 1. Cinematic Background Image Zoom
      gsap.fromTo(
        '.hero-bg-img',
        { scale: 1.15 },
        { scale: 1, duration: 2.8, ease: 'power2.out' }
      );

      // 2. Layer 1: Midnight Ambient Back Wave entrance
      tl.fromTo(
        '.hero-wave-back',
        { xPercent: -100, opacity: 0 },
        { xPercent: 0, opacity: 0.9, duration: 1.3, ease: 'power3.out' }
      )
        // Layer 2: Primary Obsidian Wave entrance
        .fromTo(
          '.hero-wave-front',
          { xPercent: -100, opacity: 0 },
          { xPercent: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
          '-=1.0'
        )
        // 3. Staggered Content Animation
        .from(
          '.hero-badge',
          { y: 20, opacity: 0, duration: 0.5 },
          '-=0.5'
        )
        .from(
          '.hero-title',
          { y: 35, opacity: 0, duration: 0.7 },
          '-=0.4'
        )
        .from(
          '.hero-desc',
          { y: 20, opacity: 0, duration: 0.5 },
          '-=0.45'
        )
        .from(
          '.hero-actions',
          { y: 20, opacity: 0, duration: 0.5 },
          '-=0.35'
        )
        .from(
          '.hero-features',
          { y: 15, opacity: 0, duration: 0.45 },
          '-=0.25'
        );
    },
    { scope: container }
  );

  return (
    <section
      ref={container}
      className="relative w-full h-[calc(100vh-76px)] min-h-[600px] max-h-[900px] flex items-center overflow-hidden bg-[#010502]"
    >
      {/* 1. Background Landscape Photo */}
      <div className="absolute inset-0 hero-bg-img will-change-transform z-0">
        <Image
          src="/bg01.jpg"
          alt="Luxury Landscape Design Dubai - The Maple Landscaping"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* 2. Heavy Midnight Vignette (Darkens the open photo area) */}
      <div className="absolute inset-0 bg-gradient-to-l from-black/70 via-black/40 to-transparent pointer-events-none z-[1]" />
      <div className="absolute inset-0 bg-black/30 pointer-events-none z-[1]" />

      {/* 3. ULTRA-DARK MULTI-LAYER WAVE OVERLAYS */}

      {/* Back Wave: Deep Charcoal-Green Shadow Layer */}
      <div className="hero-wave-back absolute inset-y-0 left-0 w-full sm:w-[92%] md:w-[78%] lg:w-[66%] xl:w-[62%] z-[2] pointer-events-none">
        <svg
          viewBox="0 0 1200 1000"
          preserveAspectRatio="none"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0,0 L 960,0 C 1120,200 860,420 1100,660 C 1200,790 1020,1000 1020,1000 L 0,1000 Z"
            fill="url(#wave-back-obsidian)"
          />
          <defs>
            <linearGradient id="wave-back-obsidian" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#010402" stopOpacity="1" />
              <stop offset="75%" stopColor="#030d06" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#06180c" stopOpacity="0.7" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Front Wave: Primary Deep Midnight Panel */}
      <div className="hero-wave-front absolute inset-y-0 left-0 w-full sm:w-[88%] md:w-[72%] lg:w-[60%] xl:w-[56%] z-[3] pointer-events-none">
        <svg
          viewBox="0 0 1200 1000"
          preserveAspectRatio="none"
          className="w-full h-full drop-shadow-[25px_0_50px_rgba(0,0,0,0.9)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Obsidian Green Solid Fill */}
          <path
            d="M 0,0 L 880,0 C 1050,210 770,440 1020,680 C 1120,800 930,1000 930,1000 L 0,1000 Z"
            fill="url(#wave-front-midnight)"
          />

          {/* Low-Light Glowing Edge (Muted Emerald to Deep Gold) */}
          <path
            d="M 880,0 C 1050,210 770,440 1020,680 C 1120,800 930,1000 930,1000"
            stroke="url(#wave-midnight-stroke)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />

          <defs>
            <linearGradient id="wave-front-midnight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#010301" />
              <stop offset="60%" stopColor="#020a04" />
              <stop offset="100%" stopColor="#041208" />
            </linearGradient>

            <linearGradient id="wave-midnight-stroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#065f46" stopOpacity="0.6" />
              <stop offset="35%" stopColor="#b48c3e" stopOpacity="0.8" />
              <stop offset="70%" stopColor="#064e3b" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#b48c3e" stopOpacity="0.5" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 4. HERO CONTENT */}
      <div className="relative z-10 px-8 sm:px-12 lg:px-20 xl:px-28 w-full">
        <div className="max-w-xl lg:max-w-xl xl:max-w-2xl">
          
          {/* Dark Pill Badge */}
          <div className="hero-badge inline-flex items-center gap-2 bg-black/60 backdrop-blur-xl text-emerald-400 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full mb-5 border border-white/5 shadow-2xl">
            <Sparkles size={12} className="text-[#cfa554]" />
            <span>THE MAPLE LANDSCAPING • DUBAI</span>
          </div>

          {/* Headline (White on Dark contrast) */}
          <h1
            className="hero-title text-white text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.1] tracking-tight mb-5 drop-shadow-2xl"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Bespoke Landscape{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-green-400 to-[#e2b764]">
              Design & Architecture.
            </span>
          </h1>

          {/* Sub-headline (Muted Gray for Luxury feel) */}
          <p className="hero-desc text-gray-400 text-xs sm:text-sm md:text-[16px] leading-relaxed mb-8 max-w-xl font-light">
            Transforming luxury villas, commercial spaces, and outdoor estates
            across Dubai. From custom swimming pools and pergolas to lush living
            gardens — designed, built, and maintained to perfection.
          </p>

          {/* Action Buttons */}
          <div className="hero-actions flex flex-wrap items-center gap-4 mb-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 bg-[#143a1e] hover:bg-[#0d2814] text-white text-xs sm:text-[13px] font-bold tracking-wider px-7 py-4 rounded-xl transition-all duration-300 shadow-2xl shadow-black hover:-translate-y-0.5 border border-emerald-900/50"
            >
              <Leaf size={16} className="text-emerald-400" />
              <span>BOOK FREE SITE VISIT</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>

            <a
              href="https://wa.me/971586453671"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#1e8d45] hover:bg-[#166d34] text-white text-xs sm:text-[13px] font-bold tracking-wider px-6 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-black hover:-translate-y-0.5"
            >
              <MessageCircle size={16} />
              <span>WHATSAPP NOW</span>
            </a>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/5 text-xs sm:text-[13px] font-semibold tracking-wider px-5 py-4 rounded-xl transition-all"
            >
              <span>Our Work</span>
              <Compass size={15} className="text-emerald-500" />
            </Link>
          </div>

          {/* Bottom Trust Icons */}
          <div className="hero-features pt-6 border-t border-white/5 flex flex-wrap items-center gap-x-8 gap-y-3 text-[11px] sm:text-xs text-gray-500 uppercase tracking-widest font-bold">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-800 flex-shrink-0" />
              <span>Free 3D Site Layout</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-800 flex-shrink-0" />
              <span>Municipality Approved</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-800 flex-shrink-0" />
              <span>Dubai-Wide Service</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}