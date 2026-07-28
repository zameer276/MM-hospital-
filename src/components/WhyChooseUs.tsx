import React from 'react';
import { ShieldAlert, UserCheck, Microscope, Coins, Clock, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_US, HOSPITAL_INFO } from '../data/hospitalData';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldAlert className="w-7 h-7 text-red-600" />;
      case 'UserCheck': return <UserCheck className="w-7 h-7 text-blue-600" />;
      case 'Microscope': return <Microscope className="w-7 h-7 text-teal-600" />;
      case 'Coins': return <Coins className="w-7 h-7 text-emerald-600" />;
      default: return <Sparkles className="w-7 h-7 text-blue-600" />;
    }
  };

  return (
    <section id="why-us" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Photo & Highlight Stats */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
              <img
                src="/src/assets/images/doctor_consultation_1785217486047.jpg"
                alt="Doctor Consultation at Maqbool Memorial Hospital Palhalan"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

              {/* Floating Stat Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-200 text-slate-900 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">Patient-First Care</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Prompt Check-ups
                  </span>
                </div>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  "Clean environment, experienced senior doctors, and minimal waiting time for routine and emergency OPDs."
                </p>
              </div>
            </div>

            {/* Micro Badge */}
            <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-200 flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-blue-700 shrink-0" />
              <div className="text-xs text-blue-950">
                <span className="font-bold">Baramulla-Srinagar Highway Access: </span>
                Save critical travel time during emergencies with direct highway entry at Palhalan Bypass.
              </div>
            </div>
          </div>

          {/* Right Side: 4 Differentiators */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800 uppercase tracking-wider">
                Why Patients Choose MM Hospital
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Trusted Local Care with Modern Infrastructure
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                We combine experienced senior doctor expertise with modern diagnostic technology to provide prompt, compassionate medical treatment right in your neighborhood.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-md transition-all duration-200 space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center">
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Quick Guarantees Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-teal-600 mr-1.5" />
                <span>Zero OPD Delay</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-teal-600 mr-1.5" />
                <span>24/7 In-House Pharmacy</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-teal-600 mr-1.5" />
                <span>Digital Lab Reports</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-teal-600 mr-1.5" />
                <span>Emergency Ambulance</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
