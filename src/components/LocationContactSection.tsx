import React from 'react';
import { MapPin, Phone, MessageSquare, Clock, Navigation, ExternalLink, ShieldAlert, Compass, Mail } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export const LocationContactSection: React.FC = () => {
  return (
    <section id="location" className="py-16 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-teal-500/20 text-teal-300 border border-teal-500/30">
            <MapPin className="w-3.5 h-3.5 mr-1" />
            Highway Location & Direct Contact
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
            Easy Highway Access at Palhalan Bypass, Pattan
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Located directly on Baramulla-Srinagar National Highway (NH-44) for immediate patient access without navigating inner town traffic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Hospital Address, Contact Cards & Operating Hours */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Card */}
            <div className="bg-slate-800/90 p-6 rounded-2xl border border-slate-700/80 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Full Address</h3>
                  <p className="text-sm text-slate-200 mt-1 font-medium leading-relaxed">
                    {HOSPITAL_INFO.address}
                  </p>
                  <p className="text-xs text-teal-300 mt-1 font-semibold">
                    📍 Landmark: {HOSPITAL_INFO.locationDetails}
                  </p>
                </div>
              </div>

              {/* Get Directions Button */}
              <a
                href={HOSPITAL_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md cursor-pointer"
                id="get-directions-btn"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps / Get Highway Directions</span>
                <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-80" />
              </a>
            </div>

            {/* Direct Contact CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Call Card */}
              <a
                href={HOSPITAL_INFO.phoneTel}
                className="p-5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold flex flex-col justify-between space-y-3 transition-all shadow-lg border border-amber-300 group cursor-pointer"
                id="location-call-card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-slate-900 font-bold">24/7 Helpline</span>
                  <Phone className="w-5 h-5 text-slate-950 fill-slate-950 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-800">Phone Call</div>
                  <div className="text-lg font-extrabold">{HOSPITAL_INFO.phoneDisplay}</div>
                </div>
              </a>

              {/* WhatsApp Card */}
              <a
                href={HOSPITAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex flex-col justify-between space-y-3 transition-all shadow-lg border border-emerald-400 group cursor-pointer"
                id="location-whatsapp-card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-emerald-200">Chat Desk</span>
                  <MessageSquare className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <div className="text-xs font-medium text-emerald-100">WhatsApp</div>
                  <div className="text-lg font-bold">Message Hospital</div>
                </div>
              </a>
            </div>

            {/* Hours of Operation Box */}
            <div className="bg-slate-800/80 p-5 rounded-2xl border border-slate-700/80 space-y-3">
              <div className="flex items-center space-x-2 border-b border-slate-700 pb-2 text-sm font-bold text-white">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Operating Hours</span>
              </div>
              <ul className="space-y-2 text-xs">
                <li className="flex items-center justify-between">
                  <span className="text-slate-300">Emergency & Trauma Ward:</span>
                  <span className="font-bold text-emerald-400">Open 24/7</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-300">In-House Pharmacy:</span>
                  <span className="font-bold text-emerald-400">Open 24/7</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-300">OPD Consultations (Mon-Sat):</span>
                  <span className="font-semibold text-slate-200">08:30 AM – 06:30 PM</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="text-slate-300">OPD Consultations (Sunday):</span>
                  <span className="font-semibold text-slate-200">09:00 AM – 02:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Travel Distances Table */}
            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700/50 space-y-2">
              <div className="flex items-center space-x-2 text-xs font-bold text-teal-300">
                <Compass className="w-4 h-4" />
                <span>Travel Distance to MM Hospital (Palhalan Bypass):</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {HOSPITAL_INFO.nearbyDistances.map((item, idx) => (
                  <div key={idx} className="bg-slate-900/60 p-2 rounded-lg border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-300 font-medium truncate">{item.location}</span>
                    <span className="text-teal-400 font-bold ml-1">{item.driveTime}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Embedded Google Map & Interactive Route Card */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-slate-800 p-2 rounded-2xl border border-slate-700 shadow-xl overflow-hidden relative">
              <div className="aspect-video sm:aspect-4/3 w-full rounded-xl overflow-hidden relative bg-slate-950">
                <iframe
                  title="Maqbool Memorial Hospital Palhalan Pattan Location Map"
                  src={HOSPITAL_INFO.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full filter saturate-110"
                ></iframe>
              </div>

              <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="font-medium text-white">Baramulla-Srinagar Highway, Palhalan, Pattan 193121</span>
                </div>
                <a
                  href={HOSPITAL_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:text-teal-300 font-bold underline"
                >
                  View Large Map →
                </a>
              </div>
            </div>

            {/* Emergency Hotline Alert Ribbon */}
            <div className="bg-gradient-to-r from-red-900/90 via-slate-900 to-slate-900 p-4 rounded-2xl border border-red-700/60 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/30 border border-red-500/50 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Accident or Urgent Medical Need?</h4>
                  <p className="text-slate-300 text-[11px]">Highway Emergency Response team ready 24 Hours.</p>
                </div>
              </div>
              <a
                href={HOSPITAL_INFO.phoneTel}
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-lg shrink-0 shadow-md transition-colors"
                id="location-emergency-dial"
              >
                Dial 070062 18713
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
