import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Clock, Menu, X, Calendar, ShieldCheck, Heart } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

interface HeaderProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
  onOpenLabCalculator: () => void;
  onOpenSymptomChecker: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenAppointment,
  onOpenLabCalculator,
  onOpenSymptomChecker,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm transition-all duration-200">
      {/* Top Notification / Emergency Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 text-slate-200">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-emerald-400 mr-1.5"></span>
              Open Now • 24/7 Emergency
            </span>
            <span className="hidden md:inline-flex items-center text-slate-300">
              <MapPin className="w-3.5 h-3.5 mr-1 text-teal-400" />
              Baramulla-Srinagar Highway, Palhalan, Pattan
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href={HOSPITAL_INFO.phoneTel}
              className="inline-flex items-center font-medium text-amber-300 hover:text-amber-200 transition-colors"
              id="top-bar-call-link"
            >
              <Phone className="w-3.5 h-3.5 mr-1 text-amber-400" />
              <span>Helpline: {HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <a
              href={HOSPITAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium"
              id="top-bar-whatsapp-link"
            >
              <MessageSquare className="w-3.5 h-3.5 mr-1" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className={`transition-all duration-200 border-b border-slate-100 ${isScrolled ? 'py-2.5 shadow-md' : 'py-3.5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 text-white flex items-center justify-center font-bold text-xl shadow-md shadow-blue-900/10 border border-blue-600/30 relative">
              <span className="text-white tracking-tighter">MM</span>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center">
                <Heart className="w-2.5 h-2.5 text-white fill-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-none">
                  Maqbool Memorial
                </h1>
                <span className="text-xs bg-blue-50 text-blue-700 font-bold px-1.5 py-0.5 rounded border border-blue-200">
                  Hospital
                </span>
              </div>
              <p className="text-xs text-slate-5-00 font-medium mt-0.5 flex items-center text-slate-600">
                <span>Palhalan, Pattan</span>
                <span className="mx-1">•</span>
                <span className="text-teal-700 font-semibold">National Highway</span>
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-slate-700">
            <button
              onClick={() => scrollToSection('services')}
              className="hover:text-blue-700 transition-colors py-1"
              id="nav-link-services"
            >
              Services & OPD
            </button>
            <button
              onClick={() => scrollToSection('doctors')}
              className="hover:text-blue-700 transition-colors py-1"
              id="nav-link-doctors"
            >
              Doctors
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="hover:text-blue-700 transition-colors py-1"
              id="nav-link-why-us"
            >
              Why MM Hospital
            </button>
            <button
              onClick={onOpenLabCalculator}
              className="text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-md transition-colors"
              id="nav-link-lab-rates"
            >
              Lab Test Fees
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="hover:text-blue-700 transition-colors py-1"
              id="nav-link-reviews"
            >
              Reviews
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="hover:text-blue-700 transition-colors py-1"
              id="nav-link-location"
            >
              Location & Map
            </button>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={HOSPITAL_INFO.phoneTel}
              className="inline-flex items-center justify-center px-3.5 py-2 rounded-lg text-sm font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-all shadow-xs"
              id="header-call-btn"
            >
              <Phone className="w-4 h-4 mr-1.5 text-blue-700" />
              <span>Call Now</span>
            </a>
            <button
              onClick={() => onOpenAppointment()}
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 transition-all shadow-sm hover:shadow-md border border-blue-800 active:scale-98"
              id="header-book-btn"
            >
              <Calendar className="w-4 h-4 mr-1.5" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => onOpenAppointment()}
              className="sm:hidden px-3 py-1.5 bg-blue-700 text-white rounded-md text-xs font-semibold"
              id="mobile-header-book-btn"
            >
              Book OPD
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-100">
            <a
              href={HOSPITAL_INFO.phoneTel}
              className="flex items-center justify-center py-2.5 px-3 rounded-lg bg-blue-600 text-white font-semibold text-xs shadow-xs"
              id="mobile-menu-call-now"
            >
              <Phone className="w-4 h-4 mr-1.5" />
              Call Hospital
            </a>
            <a
              href={HOSPITAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center py-2.5 px-3 rounded-lg bg-emerald-600 text-white font-semibold text-xs shadow-xs"
              id="mobile-menu-whatsapp"
            >
              <MessageSquare className="w-4 h-4 mr-1.5" />
              WhatsApp Desk
            </a>
          </div>

          <div className="space-y-1 text-slate-800 font-medium text-sm pt-1">
            <button
              onClick={() => scrollToSection('services')}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50 flex items-center justify-between"
              id="mobile-nav-services"
            >
              <span>Medical Departments & OPD</span>
              <span className="text-xs text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded">8 Specialties</span>
            </button>
            <button
              onClick={() => scrollToSection('doctors')}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50 flex items-center justify-between"
              id="mobile-nav-doctors"
            >
              <span>Doctors & Specialists</span>
              <span className="text-xs text-slate-500">View Schedule</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLabCalculator();
              }}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-indigo-50 text-indigo-900 font-semibold flex items-center justify-between"
              id="mobile-nav-lab"
            >
              <span>Diagnostic Test Rate List</span>
              <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded">Blood, USG, X-Ray</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSymptomChecker();
              }}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-teal-50 text-teal-900 font-semibold flex items-center justify-between"
              id="mobile-nav-symptom"
            >
              <span>Symptom Doctor Finder</span>
              <span className="text-xs bg-teal-100 text-teal-800 px-2 py-0.5 rounded">Guided</span>
            </button>
            <button
              onClick={() => scrollToSection('why-us')}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50"
              id="mobile-nav-why-us"
            >
              Why Choose MM Hospital
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50"
              id="mobile-nav-reviews"
            >
              Patient Reviews
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="w-full text-left px-3 py-2 rounded-md hover:bg-slate-50"
              id="mobile-nav-location"
            >
              Location & Highway Route
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAppointment();
              }}
              className="w-full py-3 rounded-lg bg-blue-700 text-white font-bold text-center text-sm shadow-sm"
              id="mobile-drawer-appointment-btn"
            >
              📅 Book Appointment / Request OPD Token
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
