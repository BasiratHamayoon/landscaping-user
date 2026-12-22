import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, MessageSquare, ShieldCheck, Award } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us | The Maple Landscaping LLC - Dubai Landscape Architects',
  description:
    'Get in touch with The Maple Landscaping LLC for turnkey architectural landscaping, swimming pool construction, and irrigation engineering consultations across Dubai and the UAE.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#fafbfa]">
      {/* Hero Header Section */}
      <section className="relative h-[320px] md:h-[380px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1800&q=80&auto=format&fit=crop"
          alt="The Maple Landscaping architectural garden"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-900/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">
          <span className="text-[11px] uppercase font-bold tracking-[0.22em] text-emerald-400 mb-3 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-700/50 backdrop-blur-xs">
            Consultation & Site Surveys
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-playfair tracking-tight mb-3">
            Contact Our Landscape Architects
          </h1>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed max-w-2xl">
            Begin your outdoor transformation. Connect with our engineering and botanical team for a comprehensive site assessment and turnkey feasibility plan.
          </p>
        </div>
      </section>

      {/* Main 70% / 30% Interactive Section */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-12 md:py-16 max-w-[1520px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 xl:gap-10 items-start">
          
          {/* Form Container -> 70% Width (7 of 10 columns) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 md:p-12 rounded-3xl border border-slate-200/90 shadow-sm">
            <div className="mb-8">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-emerald-800">
                Direct Inquiry Form
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 font-playfair mt-1.5 mb-2.5">
                Tell Us About Your Project
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
                Complete the project parameters below. Our design office will formulate initial feasibility considerations and schedule an on-site survey anywhere in Dubai.
              </p>
            </div>

            {/* Form Component expands to fill full 70% container */}
            <ContactForm />
          </div>

          {/* Contact Information & Guarantee Sidebar -> 30% Width (3 of 10 columns) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Direct Contact Points Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 font-playfair mb-5 pb-3 border-b border-slate-100 flex items-center justify-between">
                <span>Direct Contact Points</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </h3>

              <div className="space-y-5 mb-6">
                <a 
                  href="tel:+971586453671" 
                  className="flex items-start gap-3.5 group transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Direct Telephone</p>
                    <p className="text-sm font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                      +971 58 645 3671
                    </p>
                  </div>
                </a>

                <a 
                  href="mailto:info@themaplelandscaping.com" 
                  className="flex items-start gap-3.5 group transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0 group-hover:bg-emerald-100 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Official Email</p>
                    <p className="text-xs font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors break-all">
                      info@themaplelandscaping.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Operational Base</p>
                    <p className="text-xs font-semibold text-slate-900">The Maple Landscaping LLC</p>
                    <p className="text-[11px] text-slate-500">Al Quoz Industrial Area 3, Dubai, UAE</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Operations Schedule</p>
                    <p className="text-xs font-semibold text-slate-900">Sat – Thu: 8:00 AM – 7:00 PM</p>
                    <p className="text-[11px] text-slate-500">Friday: By Site Appointment</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-slate-100 pt-5 space-y-2.5">
                <a
                  href="https://wa.me/971586453671"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#20ba59] transition-all text-xs uppercase tracking-wider shadow-xs hover:shadow-md"
                >
                  <MessageSquare size={16} /> WhatsApp +971 58 645 3671
                </a>
                <a
                  href="tel:+971586453671"
                  className="flex items-center justify-center gap-2 w-full py-3.5 border border-emerald-800 text-emerald-800 font-bold rounded-xl hover:bg-emerald-50 transition-colors text-xs uppercase tracking-wider"
                >
                  <Phone size={14} /> Call Operations Desk
                </a>
              </div>
            </div>

            {/* Turnkey Commitment / DEWA Credentials */}
            <div className="rounded-3xl border border-slate-200 bg-[#1b3d24] text-white p-6 sm:p-7 shadow-md">
              <div className="flex items-center gap-2 text-emerald-300 mb-2">
                <ShieldCheck size={18} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Turnkey Commitment
                </span>
              </div>
              <h4 className="font-playfair text-base font-bold mb-2">
                Municipality & DEWA Authorized
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                All projects include complete community developer NOC approvals, Nakheel & Emaar submissions, DEWA electrical/water coordination, and botanical acclimatization warranties.
              </p>
            </div>

            {/* Quality & Materials Promise */}
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5 flex items-start gap-3.5">
              <Award className="text-emerald-800 shrink-0 mt-0.5" size={20} />
              <div>
                <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Premium Flora & Stonework
                </h5>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Certified nursery-grown specimens acclimated specifically for UAE microclimates.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dubai Operations Center Map */}
      <section className="px-4 sm:px-8 lg:px-12 xl:px-16 py-12 max-w-[1520px] mx-auto border-t border-slate-200">
        <div className="text-center mb-8">
          <span className="text-xs uppercase font-bold tracking-[0.18em] text-emerald-800">
            Headquarters & Operations
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 font-playfair mt-1 mb-2">
            Dubai Operations Center
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm max-w-xl mx-auto">
            Conveniently located in Al Quoz, Dubai. Visit our design office for architectural blueprint reviews or materials selection.
          </p>
        </div>
        
        <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm h-[320px] md:h-[400px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115547.19124983984!2d55.17128!3d25.2048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Maple Landscaping LLC Location"
          />
        </div>
      </section>
    </div>
  );
}