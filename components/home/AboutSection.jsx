'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Check, ArrowRight, Leaf } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const keyPoints = [
  'Custom garden design & 3D visualization',
  'Turnkey villa landscaping & outdoor living spaces',
  'Smart, water-efficient irrigation systems',
  'Year-round garden maintenance & plant care',
];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
        defaults: { ease: 'power2.out' },
      });

      tl.from('.about-img', {
        opacity: 0,
        y: 30,
        duration: 0.8,
      }).from(
        '.about-content > *',
        {
          opacity: 0,
          y: 20,
          duration: 0.5,
          stagger: 0.1,
        },
        '-=0.5'
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-white text-stone-800"
    >
      <div className="px-6 sm:px-10 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Garden Image (Using /bg04.jpg from public folder) */}
          <div className="lg:col-span-6">
            <div className="about-img relative w-full h-[340px] sm:h-[420px] md:h-[480px] rounded-2xl overflow-hidden shadow-lg border border-stone-100">
              <Image
                src="/bg04.jpg"
                alt="Beautiful Lush Villa Garden by The Maple Landscaping"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>

          {/* Clean & Decent Content */}
          <div className="about-content lg:col-span-6 flex flex-col justify-center">
            
            {/* Small Label */}
            <div className="inline-flex items-center gap-1.5 text-[#2d5a32] text-xs font-semibold tracking-widest uppercase mb-3">
              <Leaf size={14} />
              <span>About Our Company</span>
            </div>

            {/* Heading */}
            <h2
              className="text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-snug tracking-tight mb-4"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              Creating Beautiful, Sustainable Gardens in Dubai.
            </h2>

            {/* Description */}
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4">
              At <strong className="text-stone-800 font-semibold">The Maple Landscaping</strong>, 
              we turn ordinary outdoor areas into lush, inviting gardens. We design, 
              build, and care for green spaces tailored specifically to thrive in the UAE climate.
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-6">
              Whether you want a serene villa garden, a complete backyard makeover, or 
              reliable seasonal maintenance, our experienced team delivers quality 
              craftsmanship from start to finish.
            </p>

            {/* Simple Checklist */}
            <div className="space-y-2.5 mb-8">
              {keyPoints.map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#2d5a32]/10 text-[#2d5a32] flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={2.5} />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-stone-700">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#2d5a32] hover:bg-[#234727] text-white text-xs sm:text-sm font-semibold tracking-wider px-6 py-3 rounded-lg transition-all shadow-sm"
              >
                <span>GET A FREE CONSULTATION</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-stone-700 hover:text-[#2d5a32] transition py-3 px-2"
              >
                <span>Explore Services</span>
                <ArrowRight size={14} />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}