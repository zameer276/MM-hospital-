import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, CheckCircle2, MessageSquare, ShieldCheck, Printer, ArrowRight } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { AppointmentBooking } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDeptId?: string;
  initialDoctorId?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialDeptId,
  initialDoctorId,
}) => {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState<number>(30);
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDeptId || 'opd-general');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(initialDoctorId || '');
  const [preferredDate, setPreferredDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [preferredSlot, setPreferredSlot] = useState<string>('Morning (09:00 AM - 12:00 PM)');
  const [symptoms, setSymptoms] = useState('');
  
  const [createdBooking, setCreatedBooking] = useState<AppointmentBooking | null>(null);

  useEffect(() => {
    if (initialDeptId) setSelectedDeptId(initialDeptId);
    if (initialDoctorId) setSelectedDoctorId(initialDoctorId);
  }, [initialDeptId, initialDoctorId, isOpen]);

  if (!isOpen) return null;

  const handleDepartmentChange = (deptId: string) => {
    setSelectedDeptId(deptId);
    // Reset selected doctor if not in department
    const matchingDocs = DOCTORS.filter(d => d.departmentId === deptId);
    if (matchingDocs.length > 0) {
      setSelectedDoctorId(matchingDocs[0].id);
    } else {
      setSelectedDoctorId('');
    }
  };

  const handleBookOnline = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !phone.trim()) return;

    const booking: AppointmentBooking = {
      id: 'MMH-' + Math.floor(100000 + Math.random() * 900000),
      patientName: patientName.trim(),
      phone: phone.trim(),
      age: Number(age) || 30,
      gender,
      departmentId: selectedDeptId,
      doctorId: selectedDoctorId,
      preferredDate,
      preferredTimeSlot: preferredSlot,
      symptoms: symptoms.trim(),
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    setCreatedBooking(booking);
    
    // Save to local storage for patient reference
    const existing = JSON.parse(localStorage.getItem('mm_hospital_appointments') || '[]');
    localStorage.setItem('mm_hospital_appointments', JSON.stringify([booking, ...existing]));
  };

  const handleSendWhatsApp = () => {
    const deptObj = DEPARTMENTS.find(d => d.id === selectedDeptId);
    const docObj = DOCTORS.find(d => d.id === selectedDoctorId);

    const msg = `Hello Maqbool Memorial Hospital,%0A%0A*OPD Appointment Request*%0A• Patient Name: ${encodeURIComponent(patientName || 'Patient')}%0A• Contact: ${encodeURIComponent(phone)}%0A• Age/Gender: ${age} Yrs / ${gender}%0A• Department: ${encodeURIComponent(deptObj ? deptObj.name : 'OPD')}%0A• Preferred Doctor: ${encodeURIComponent(docObj ? docObj.name : 'Any Available Specialist')}%0A• Preferred Date: ${encodeURIComponent(preferredDate)}%0A• Time Slot: ${encodeURIComponent(preferredSlot)}%0A• Symptoms/Notes: ${encodeURIComponent(symptoms || 'General Checkup')}%0A%0APlease confirm OPD token availability. Thank you!`;

    window.open(`https://wa.me/917006218713?text=${msg}`, '_blank');
  };

  const selectedDeptObj = DEPARTMENTS.find(d => d.id === (createdBooking?.departmentId || selectedDeptId));
  const selectedDocObj = DOCTORS.find(d => d.id === (createdBooking?.doctorId || selectedDoctorId));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full my-8 p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setCreatedBooking(null);
            onClose();
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold transition-colors"
          id="close-appointment-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* VIEW 1: Appointment Pass Digital Ticket */}
        {createdBooking ? (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Token Reserved Successfully
              </span>
              <h3 className="text-xl font-extrabold text-slate-900">
                Digital OPD Pass Created
              </h3>
              <p className="text-xs text-slate-500">
                Please save or present this digital token pass at MM Hospital Reception on arrival.
              </p>
            </div>

            {/* Ticket Card */}
            <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 shadow-xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <div className="text-xs text-blue-300 font-bold uppercase">Maqbool Memorial Hospital</div>
                  <div className="text-xs text-slate-400">Palhalan Bypass, Pattan, J&K</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase font-mono">Token ID</div>
                  <div className="text-sm font-mono font-extrabold text-amber-300">{createdBooking.id}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 block">Patient Name:</span>
                  <span className="font-bold text-white text-sm">{createdBooking.patientName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Contact Phone:</span>
                  <span className="font-semibold text-slate-200">{createdBooking.phone}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Department:</span>
                  <span className="font-semibold text-teal-300">{selectedDeptObj?.name || 'OPD'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Consulting Specialist:</span>
                  <span className="font-semibold text-blue-200">{selectedDocObj?.name || 'Duty Specialist'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Appointment Date:</span>
                  <span className="font-bold text-amber-300">{createdBooking.preferredDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Time Slot:</span>
                  <span className="font-semibold text-slate-200">{createdBooking.preferredTimeSlot}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <div className="flex items-center space-x-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Highway OPD Reservation</span>
                </div>
                <span className="font-mono text-slate-500">Helpline: 070062 18713</span>
              </div>
            </div>

            {/* Actions for Pass */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                onClick={handleSendWhatsApp}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                id="send-pass-whatsapp-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Notify Hospital via WhatsApp</span>
              </button>

              <button
                onClick={() => window.print()}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl flex items-center justify-center space-x-2 cursor-pointer"
                id="print-pass-btn"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save Pass</span>
              </button>
            </div>

            <button
              onClick={() => {
                setCreatedBooking(null);
                onClose();
              }}
              className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-slate-700 text-center"
            >
              Close & Return to Website
            </button>
          </div>
        ) : (
          /* VIEW 2: Booking Form */
          <form onSubmit={handleBookOnline} className="space-y-4">
            <div>
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">Fast-Track OPD Reservation</span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Book Hospital Appointment
              </h3>
              <p className="text-xs text-slate-500">
                Palhalan & Pattan OPD Consultations • Phone & WhatsApp Support: 070062 18713
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Department Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Department *</label>
                <select
                  value={selectedDeptId}
                  onChange={(e) => handleDepartmentChange(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 font-semibold focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  id="appointment-dept-select"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name} ({dept.timing})
                    </option>
                  ))}
                </select>
              </div>

              {/* Doctor Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Select Doctor (Optional)</label>
                <select
                  value={selectedDoctorId}
                  onChange={(e) => setSelectedDoctorId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  id="appointment-doctor-select"
                >
                  <option value="">-- Any Available Department Specialist --</option>
                  {DOCTORS.filter(d => d.departmentId === selectedDeptId || !selectedDeptId).map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.name} ({doc.qualifications})
                    </option>
                  ))}
                </select>
              </div>

              {/* Patient Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mohammad Yousuf"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    id="patient-name-input"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number (Calling/WhatsApp) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 070062 18713 or 9419..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-blue-500 focus:bg-white"
                    id="patient-phone-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Age (Years)</label>
                  <input
                    type="number"
                    min={1}
                    max={110}
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Gender</label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Time Window</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    'Morning (09:00 AM - 12:00 PM)',
                    'Afternoon (12:00 PM - 03:00 PM)',
                    'Evening (03:00 PM - 06:00 PM)',
                    'Emergency / Open Time'
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPreferredSlot(slot)}
                      className={`p-2 rounded-xl text-[11px] font-semibold text-left border transition-all cursor-pointer ${
                        preferredSlot === slot
                          ? 'bg-blue-50 border-blue-600 text-blue-900 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Brief Symptoms or Reason for Visit</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Fever, chest tightness, routine pregnancy check-up, joint pain..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:ring-2 focus:ring-blue-500"
                ></textarea>
              </div>
            </div>

            {/* Submission Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                type="submit"
                className="w-full py-3.5 bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-sm rounded-xl shadow-md transition-all cursor-pointer"
                id="submit-online-booking-btn"
              >
                Confirm Appointment & Generate Digital Pass
              </button>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center space-x-2 transition-all cursor-pointer"
                id="submit-whatsapp-booking-btn"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Or Book Instantly via WhatsApp Desk</span>
              </button>
            </div>

            <p className="text-[11px] text-center text-slate-500 font-medium pt-1">
              Need immediate emergency help? Call our highway hotline at <a href={HOSPITAL_INFO.phoneTel} className="text-blue-700 font-bold">070062 18713</a>.
            </p>
          </form>
        )}

      </div>
    </div>
  );
};
