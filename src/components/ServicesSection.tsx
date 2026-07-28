import React, { useState } from 'react';
import { 
  Stethoscope, Ambulance, Syringe, HeartPulse, TestTube, Baby, Activity, Pill, 
  Clock, User, CheckCircle2, ChevronRight, MessageSquare, Calendar
} from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { Department } from '../types';

interface ServicesSectionProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenAppointment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeDeptModal, setActiveDeptModal] = useState<Department | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Ambulance': return <Ambulance className="w-6 h-6" />;
      case 'Stethoscope': return <Stethoscope className="w-6 h-6" />;
      case 'Syringe': return <Syringe className="w-6 h-6" />;
      case 'HeartPulse': return <HeartPulse className="w-6 h-6" />;
      case 'TestTube': return <TestTube className="w-6 h-6" />;
      case 'Baby': return <Baby className="w-6 h-6" />;
      case 'Activity': return <Activity className="w-6 h-6" />;
      case 'Pill': return <Pill className="w-6 h-6" />;
      default: return <Stethoscope className="w-6 h-6" />;
    }
  };

  const filteredDepartments = DEPARTMENTS.filter(dept => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'emergency') return dept.id === 'emergency' || dept.id === 'pharmacy';
    if (selectedCategory === 'opd') return dept.id.includes('opd') || dept.id === 'pediatrics' || dept.id === 'orthopedics';
    if (selectedCategory === 'diagnostics') return dept.id === 'diagnostics';
    if (selectedCategory === 'surgery') return dept.id === 'surgery' || dept.id === 'maternity';
    return true;
  });

  return (
    <section id="services" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
            Departments & Specialties
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Medical Services under One Roof
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            From 24/7 highway trauma care to specialist doctor consultations and digital diagnostics in Palhalan, Pattan.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10">
          {[
            { id: 'all', label: 'All Departments' },
            { id: 'opd', label: 'OPD Consultations' },
            { id: 'emergency', label: 'Emergency & Pharmacy' },
            { id: 'surgery', label: 'Surgery & Maternity' },
            { id: 'diagnostics', label: 'Diagnostics & Lab' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-blue-700 text-white shadow-md shadow-blue-700/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
              id={`dept-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Department Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredDepartments.map((dept) => {
            const isEmergency = dept.id === 'emergency';
            return (
              <div
                key={dept.id}
                className={`bg-white rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 border flex flex-col justify-between group ${
                  isEmergency
                    ? 'border-red-300 ring-2 ring-red-500/20 bg-gradient-to-b from-red-50/50 to-white'
                    : 'border-slate-200/90 hover:border-blue-300'
                }`}
              >
                <div>
                  {/* Top Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 ${
                      isEmergency
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                        : 'bg-blue-50 text-blue-700 border border-blue-100'
                    }`}>
                      {getIcon(dept.iconName)}
                    </div>
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                      isEmergency
                        ? 'bg-red-100 text-red-800 border border-red-200'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {dept.timing}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {dept.shortDesc}
                  </p>

                  {/* Key Highlights / Featured Tests */}
                  {dept.featuredTests && (
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1">
                      {dept.featuredTests.slice(0, 3).map((test, idx) => (
                        <div key={idx} className="flex items-center text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 mr-1.5 shrink-0" />
                          <span>{test}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Buttons */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <button
                    onClick={() => onOpenAppointment(dept.id)}
                    className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                      isEmergency
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-xs'
                        : 'bg-blue-700 hover:bg-blue-800 text-white shadow-xs'
                    }`}
                    id={`dept-book-btn-${dept.id}`}
                  >
                    <Calendar className="w-3.5 h-3.5 mr-1.5" />
                    <span>Book {dept.name.split(' ')[0]} OPD</span>
                  </button>

                  <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                    <button
                      onClick={() => setActiveDeptModal(dept)}
                      className="text-blue-700 hover:text-blue-900 font-semibold flex items-center"
                      id={`dept-details-btn-${dept.id}`}
                    >
                      <span>More Info</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                    </button>

                    <a
                      href={`https://wa.me/917006218713?text=Hello%20MM%20Hospital,%20I%20want%20to%20inquire%20about%20${encodeURIComponent(dept.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 hover:text-emerald-800 font-semibold flex items-center"
                      id={`dept-whatsapp-btn-${dept.id}`}
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      <span>Inquire</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Detailed Department Modal */}
        {activeDeptModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative border border-slate-200">
              <button
                onClick={() => setActiveDeptModal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold"
              >
                ✕
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                  {getIcon(activeDeptModal.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{activeDeptModal.name}</h3>
                  <p className="text-xs text-teal-700 font-semibold">{activeDeptModal.timing}</p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-700">
                <p className="leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                  {activeDeptModal.fullDesc}
                </p>

                {activeDeptModal.featuredTests && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">Key Diagnostic & Treatment Facilities</h4>
                    <ul className="grid grid-cols-2 gap-2 text-xs">
                      {activeDeptModal.featuredTests.map((item, idx) => (
                        <li key={idx} className="flex items-center text-slate-800 bg-blue-50/60 p-2 rounded-lg border border-blue-100">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 mr-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <p className="font-bold">📍 Direct Access on Baramulla-Srinagar Highway:</p>
                  <p className="mt-0.5">Palhalan Bypass, Pattan. Walk-ins welcome for OPD or emergency care.</p>
                </div>
              </div>

              <div className="mt-6 flex items-center space-x-3">
                <button
                  onClick={() => {
                    const deptId = activeDeptModal.id;
                    setActiveDeptModal(null);
                    onOpenAppointment(deptId);
                  }}
                  className="flex-1 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl font-bold text-sm shadow-md"
                >
                  Book OPD Appointment
                </button>
                <a
                  href={`tel:07006218713`}
                  className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl font-bold text-sm"
                >
                  Call Desk
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
