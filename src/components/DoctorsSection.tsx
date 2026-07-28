import React, { useState } from 'react';
import { Calendar, Clock, Award, Star, Search, Stethoscope, MessageSquare, Phone } from 'lucide-react';
import { DOCTORS, DEPARTMENTS, HOSPITAL_INFO } from '../data/hospitalData';
import { Doctor } from '../types';

interface DoctorsSectionProps {
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

export const DoctorsSection: React.FC<DoctorsSectionProps> = ({ onOpenAppointment }) => {
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesDept = selectedDept === 'all' || doc.departmentId === selectedDept;
    const matchesQuery = searchQuery === '' || 
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      doc.departmentName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesQuery;
  });

  return (
    <section id="doctors" className="py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 uppercase tracking-wider">
            Our Specialist Doctors & Faculty
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Consult Experienced Doctors in Palhalan & Pattan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Consult senior physicians, gynecologists, surgeons, pediatricians, and orthopedists with proven clinical expertise.
          </p>
        </div>

        {/* Search & Specialty Filters Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search doctor name or symptom..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              id="doctor-search-input"
            />
          </div>

          {/* Department Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <button
              onClick={() => setSelectedDept('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors cursor-pointer ${
                selectedDept === 'all'
                  ? 'bg-blue-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              id="filter-doctor-all"
            >
              All Specialists ({DOCTORS.length})
            </button>
            {DEPARTMENTS.slice(1, 7).map((dept) => (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors cursor-pointer ${
                  selectedDept === dept.id
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
                id={`filter-doctor-${dept.id}`}
              >
                {dept.name.split('&')[0]}
              </button>
            ))}
          </div>

        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* Doctor Header & Avatar */}
                <div className="p-5 flex items-start space-x-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-blue-50/30">
                  <img
                    src={doc.avatarUrl}
                    alt={doc.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md shrink-0"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-blue-800 px-2 py-0.5 rounded-md">
                      {doc.departmentName.split('&')[0]}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1.5 group-hover:text-blue-700 transition-colors">
                      {doc.name}
                    </h3>
                    <p className="text-xs font-semibold text-slate-600">{doc.qualifications}</p>
                    <div className="flex items-center space-x-2 mt-1 text-[11px] text-slate-500 font-medium">
                      <span className="flex items-center text-teal-700 font-bold">
                        <Award className="w-3.5 h-3.5 mr-1" />
                        {doc.experienceYears}+ Yrs Experience
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bio & Specialties */}
                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {doc.bio}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] font-bold uppercase text-slate-400">Key Expertise:</div>
                    <div className="flex flex-wrap gap-1.5">
                      {doc.specialties.map((spec, idx) => (
                        <span key={idx} className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md font-medium">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Schedule & Consultation Fee */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
                    <div className="flex items-center text-slate-700 font-medium">
                      <Clock className="w-3.5 h-3.5 mr-1.5 text-blue-600 shrink-0" />
                      <span>{doc.opdSchedule}</span>
                    </div>
                    {doc.consultationFee > 0 && (
                      <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 text-slate-800">
                        <span className="text-slate-500 font-medium">OPD Consultation Fee:</span>
                        <span className="font-extrabold text-blue-900">₹{doc.consultationFee}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Action Buttons */}
              <div className="p-5 pt-0 space-y-2">
                <button
                  onClick={() => onOpenAppointment(doc.departmentId, doc.id)}
                  className="w-full py-2.5 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 active:bg-blue-900 text-white font-bold text-xs flex items-center justify-center transition-all shadow-xs cursor-pointer"
                  id={`book-doc-btn-${doc.id}`}
                >
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  <span>Book Appointment with {doc.name.split(' ')[1]}</span>
                </button>

                <a
                  href={`https://wa.me/917006218713?text=Hello%20MM%20Hospital,%20I%20want%20to%20book%20an%20OPD%20slot%20for%20${encodeURIComponent(doc.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold text-xs flex items-center justify-center border border-emerald-200 transition-all"
                  id={`whatsapp-doc-btn-${doc.id}`}
                >
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5 text-emerald-600" />
                  <span>WhatsApp Doctor Inquiry</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
            <Stethoscope className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <h3 className="text-base font-bold text-slate-800">No doctor matches found</h3>
            <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting a different department category.</p>
            <button
              onClick={() => { setSelectedDept('all'); setSearchQuery(''); }}
              className="mt-3 px-4 py-2 bg-blue-50 text-blue-700 font-bold text-xs rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
