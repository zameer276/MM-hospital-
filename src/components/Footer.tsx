import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, Heart, Shield, Share2 } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export const Footer: React.FC = () => {
  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    "name": "Maqbool Memorial (MM) Hospital",
    "alternateName": "MM Hospital Palhalan Pattan",
    "image": "https://mmhospitalpalhalan.com/hospital_building.jpg",
    "telephone": "070062 18713",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Baramulla-Srinagar National Highway, Palhalan Bypass",
      "addressLocality": "Pattan",
      "addressRegion": "Jammu and Kashmir",
      "postalCode": "193121",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "34.1681",
      "longitude": "74.5518"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "priceRange": "₹₹",
    "hasMap": HOSPITAL_INFO.googleMapsDirectionsUrl
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Maqbool Memorial Hospital Palhalan',
        text: 'Maqbool Memorial (MM) Hospital - Baramulla-Srinagar Highway, Palhalan, Pattan. 24/7 Emergency & OPD Consultations.',
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Hospital page link copied to clipboard!');
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs sm:text-sm pt-12 pb-24 sm:pb-12 border-t border-slate-900">
      
      {/* Schema Markup for Local SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1 & 2: Hospital Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center font-bold text-lg shadow-md">
                MM
              </div>
              <div>
                <div className="text-base font-bold text-white leading-none">Maqbool Memorial Hospital</div>
                <div className="text-xs text-teal-400 font-medium mt-0.5">Palhalan, Pattan, Jammu & Kashmir</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Providing quality healthcare, 24/7 highway emergency trauma care, specialist doctor OPDs, digital X-Ray & Ultrasound diagnostics, and in-house pharmacy on the Baramulla-Srinagar National Highway.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={HOSPITAL_INFO.phoneTel}
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-amber-400 hover:text-amber-300 font-bold text-xs flex items-center"
              >
                <Phone className="w-3.5 h-3.5 mr-1.5" />
                <span>070062 18713</span>
              </a>

              <a
                href={HOSPITAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-emerald-400 hover:text-emerald-300 font-bold text-xs flex items-center"
              >
                <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={handleShare}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                title="Share Hospital Details"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Col 3: Key Departments */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Departments</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">24/7 Emergency & Trauma</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">General Internal Medicine</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Obstetrics & Gynecology</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">General & Laparoscopic Surgery</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Pediatrics & Child Care</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Orthopedics & Joint Care</a></li>
            </ul>
          </div>

          {/* Col 4: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#doctors" className="hover:text-blue-400 transition-colors">Find a Doctor</a></li>
              <li><a href="#why-us" className="hover:text-blue-400 transition-colors">Why Choose MM Hospital</a></li>
              <li><a href="#testimonials" className="hover:text-blue-400 transition-colors">Patient Reviews</a></li>
              <li><a href="#location" className="hover:text-blue-400 transition-colors">Highway Location & Map</a></li>
              <li><a href="#location" className="hover:text-blue-400 transition-colors">Distance from Pattan & Sopore</a></li>
            </ul>
          </div>

          {/* Col 5: Location Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Address & Hours</h4>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              Baramulla-Srinagar National Highway, Palhalan, Pattan, Jammu and Kashmir 193121
            </p>
            <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-semibold">
              🟢 Emergency & Pharmacy Open 24 Hours Daily
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Maqbool Memorial (MM) Hospital, Palhalan, Pattan. All rights reserved.</p>
          <div className="flex items-center space-x-4 text-[11px]">
            <span>Privacy & Patient Confidentiality</span>
            <span>•</span>
            <span>LocalBusiness Schema Validated</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
