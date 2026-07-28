import React from 'react';
import { Phone, MessageSquare, Calendar, MapPin, ShieldCheck, Clock, ArrowRight, HeartPulse, Stethoscope, Sparkles } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface HeroSectionProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
  onOpenSymptomChecker: () => void;
  onOpenLabCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenAppointment,
  onOpenSymptomChecker,
  onOpenLabCalculator,
}) => {
  return (
    <section className="relative bg-gradient-to-b from-slate-900 via-slate-800 to-blue-950 text-white overflow-hidden pt-8 pb-14 lg:py-20">
      {/* Soft background grid texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Headlines, Location Badge, & Conversions CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Location & Status Pills */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 mr-2 animate-ping"></span>
                Open Now • Extended OPD & 24/7 Emergency
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-200 border border-blue-400/30">
                <MapPin className="w-3.5 h-3.5 mr-1 text-blue-400" />
                NH-44 Palhalan Bypass, Pattan J&K
              </span>
            </div>

            {/* Main Title & Tagline */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Maqbool Memorial <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-teal-200 to-emerald-300">
                  (MM) Hospital
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-blue-100 max-w-2xl mx-auto lg:mx-0">
                {HOSPITAL_INFO.tagline}
              </p>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Providing compassionate medical care, experienced specialist OPDs, 24/7 emergency response, modern digital X-Ray & Ultrasound diagnostics right on the Baramulla-Srinagar National Highway.
              </p>
            </div>

            {/* Conversion CTAs Grid - Optimized for Mobile Thumb Reach */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
                {/* 1. Primary CALL NOW CTA */}
                <a
                  href={HOSPITAL_INFO.phoneTel}
                  className="flex items-center justify-center px-6 py-4 rounded-xl text-base font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 active:bg-amber-500 transition-all shadow-lg shadow-amber-500/20 border-2 border-amber-300 group cursor-pointer"
                  id="hero-call-now-btn"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-900/10 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-slate-900 fill-slate-900" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs uppercase tracking-wider text-slate-800 font-extrabold">Instant Phone Call</div>
                    <div className="text-lg font-extrabold tracking-tight text-slate-950">Call 070062 18713</div>
                  </div>
                </a>

                {/* 2. WhatsApp & Online Booking CTA */}
                <a
                  href={HOSPITAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-4 rounded-xl text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20 border border-emerald-400 group cursor-pointer"
                  id="hero-whatsapp-btn"
                >
                  <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs uppercase tracking-wider text-emerald-200 font-semibold">Fastest Response</div>
                    <div className="text-lg font-bold">WhatsApp Us</div>
                  </div>
                </a>
              </div>

              {/* 3. Secondary Online Appointment Modal Trigger */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1">
                <button
                  onClick={() => onOpenAppointment()}
                  className="inline-flex items-center px-4 py-2.5 rounded-lg text-sm font-semibold text-blue-100 bg-blue-900/60 hover:bg-blue-800/80 border border-blue-400/30 transition-all cursor-pointer"
                  id="hero-book-appointment-btn"
                >
                  <Calendar className="w-4 h-4 mr-2 text-blue-300" />
                  <span>Book Appointment Online</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-2 text-blue-300" />
                </button>

                <button
                  onClick={onOpenSymptomChecker}
                  className="inline-flex items-center px-3.5 py-2.5 rounded-lg text-xs font-semibold text-teal-200 bg-teal-900/40 hover:bg-teal-900/70 border border-teal-500/30 transition-all cursor-pointer"
                  id="hero-symptom-checker-btn"
                >
                  <Stethoscope className="w-4 h-4 mr-1.5 text-teal-300" />
                  <span>Find Right Doctor</span>
                </button>

                <button
                  onClick={onOpenLabCalculator}
                  className="inline-flex items-center px-3.5 py-2.5 rounded-lg text-xs font-semibold text-indigo-200 bg-indigo-900/40 hover:bg-indigo-900/70 border border-indigo-500/30 transition-all cursor-pointer"
                  id="hero-lab-calculator-btn"
                >
                  <Sparkles className="w-4 h-4 mr-1.5 text-indigo-300" />
                  <span>Check Lab Test Rates</span>
                </button>
              </div>
            </div>

            {/* Quick Micro-Trust Badges */}
            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="text-amber-400 font-extrabold text-base">24/7</div>
                <div className="text-xs text-slate-300 font-medium">Emergency Care</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="text-emerald-400 font-extrabold text-base">15+ Yrs</div>
                <div className="text-xs text-slate-300 font-medium">Local Trust</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="text-cyan-400 font-extrabold text-base">Digital</div>
                <div className="text-xs text-slate-300 font-medium">X-Ray & USG Lab</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="text-teal-400 font-extrabold text-base">In-House</div>
                <div className="text-xs text-slate-300 font-medium">24/7 Pharmacy</div>
              </div>
            </div>

          </div>

          {/* Right Column: Hospital Building Photo Card & Live Status Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-slate-700/60 bg-slate-800 group">
              <img
                src="/src/assets/images/hospital_building_1785217407864.jpg"
                alt="Maqbool Memorial Hospital Palhalan Pattan Building"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

              {/* Floating Badge on Photo: Verified Private Hospital */}
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 flex items-center space-x-2 text-xs font-bold text-white shadow-md">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Private Hospital • Palhalan</span>
              </div>

              {/* Floating Bottom Card on Photo: Instant Emergency & Location */}
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-xl border border-slate-700 text-white space-y-2">
                <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                  <span className="flex items-center font-semibold text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5 animate-ping"></span>
                    Emergency Ward Ready
                  </span>
                  <span className="text-slate-400 font-mono">070062 18713</span>
                </div>
                <div className="flex items-center text-xs text-slate-300">
                  <MapPin className="w-3.5 h-3.5 mr-1 text-teal-400 shrink-0" />
                  <span className="truncate">Baramulla-Srinagar Highway, Palhalan Pattan</span>
                </div>
              </div>
            </div>

            {/* Quick Action Emergency Floating Ribbon */}
            <div className="mt-4 p-3 rounded-xl bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-900 border border-red-800/40 flex items-center justify-between text-xs text-red-100">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-red-600/30 border border-red-500/50 flex items-center justify-center shrink-0">
                  <HeartPulse className="w-4 h-4 text-red-400 animate-bounce" />
                </div>
                <div>
                  <div className="font-bold text-white">Trauma or Urgent Emergency?</div>
                  <div className="text-slate-300 text-[11px]">Direct Highway Access with Zero Delay</div>
                </div>
              </div>
              <a
                href={HOSPITAL_INFO.phoneTel}
                className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold transition-colors shrink-0"
                id="hero-emergency-call"
              >
                Dial Now
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
