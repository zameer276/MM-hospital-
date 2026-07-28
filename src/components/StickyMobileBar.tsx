import React from 'react';
import { Phone, MessageSquare, Calendar } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface StickyMobileBarProps {
  onOpenAppointment: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOpenAppointment }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-2.5 sm:hidden shadow-2xl">
      <div className="grid grid-cols-3 gap-2">
        
        {/* Call Button */}
        <a
          href={HOSPITAL_INFO.phoneTel}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-amber-400 active:bg-amber-500 text-slate-950 font-extrabold text-[11px] shadow-sm min-h-[48px]"
          id="sticky-mobile-call-btn"
        >
          <Phone className="w-4 h-4 text-slate-950 fill-slate-950 mb-0.5" />
          <span>Call Hospital</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={HOSPITAL_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-600 active:bg-emerald-700 text-white font-bold text-[11px] shadow-sm min-h-[48px]"
          id="sticky-mobile-whatsapp-btn"
        >
          <MessageSquare className="w-4 h-4 mb-0.5" />
          <span>WhatsApp Us</span>
        </a>

        {/* Book OPD Button */}
        <button
          onClick={onOpenAppointment}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-blue-600 active:bg-blue-700 text-white font-bold text-[11px] shadow-sm min-h-[48px] cursor-pointer"
          id="sticky-mobile-book-btn"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span>Book OPD</span>
        </button>

      </div>
    </div>
  );
};
