import React, { useState } from 'react';
import { X, Stethoscope, ArrowRight, CheckCircle, HelpCircle, HeartPulse, ShieldAlert } from 'lucide-react';
import { DEPARTMENTS, DOCTORS } from '../data/hospitalData';

interface SymptomCheckerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAppointment: (deptId?: string, doctorId?: string) => void;
}

const COMMON_SYMPTOMS = [
  { id: 'fever', label: 'Fever, Cough, Cold or Breathing Difficulty', deptId: 'opd-general', docId: 'doc-1' },
  { id: 'abdominal', label: 'Severe Abdominal Pain, Gallbladder / Appendix', deptId: 'surgery', docId: 'doc-3' },
  { id: 'pregnancy', label: 'Pregnancy, Antenatal Care or Women’s Health', deptId: 'maternity', docId: 'doc-2' },
  { id: 'joint', label: 'Bone Fracture, Joint Pain or Back Pain', deptId: 'orthopedics', docId: 'doc-4' },
  { id: 'child', label: 'Infant / Child Fever, Infection or Vaccination', deptId: 'pediatrics', docId: 'doc-5' },
  { id: 'tests', label: 'Need Ultrasound, Blood Test or Digital X-Ray', deptId: 'diagnostics', docId: 'doc-6' },
  { id: 'trauma', label: 'Accident, Cut Injury or Urgent Chest Pain', deptId: 'emergency', docId: '' }
];

export const SymptomCheckerModal: React.FC<SymptomCheckerModalProps> = ({
  isOpen,
  onClose,
  onOpenAppointment,
}) => {
  const [selectedSymptomId, setSelectedSymptomId] = useState<string>('fever');

  if (!isOpen) return null;

  const matchedItem = COMMON_SYMPTOMS.find(s => s.id === selectedSymptomId) || COMMON_SYMPTOMS[0];
  const matchedDept = DEPARTMENTS.find(d => d.id === matchedItem.deptId);
  const matchedDoc = DOCTORS.find(d => d.id === matchedItem.docId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full my-8 p-6 shadow-2xl relative border border-slate-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-100 text-teal-800 uppercase tracking-wider mb-1">
              Interactive Patient Guide
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              Which Doctor Should You Consult?
            </h3>
            <p className="text-xs text-slate-500">
              Select your main concern below to find the exact specialist at MM Hospital Palhalan.
            </p>
          </div>

          {/* Symptom Options */}
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {COMMON_SYMPTOMS.map((item) => {
              const isSelected = selectedSymptomId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedSymptomId(item.id)}
                  className={`w-full p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                  {isSelected && <CheckCircle className="w-4 h-4 text-blue-700 shrink-0 ml-2" />}
                </button>
              );
            })}
          </div>

          {/* Recommendation Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-950 text-white space-y-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs text-teal-300 font-bold border-b border-slate-800 pb-2">
              <span>Recommended Department</span>
              <span>{matchedDept?.timing}</span>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white">{matchedDept?.name}</h4>
              <p className="text-xs text-slate-300 mt-1">{matchedDept?.shortDesc}</p>
            </div>

            {matchedDoc && (
              <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-slate-800/90 border border-slate-700">
                <img
                  src={matchedDoc.avatarUrl}
                  alt={matchedDoc.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-white">{matchedDoc.name}</div>
                  <div className="text-[11px] text-slate-400">{matchedDoc.qualifications}</div>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenAppointment(matchedItem.deptId, matchedItem.docId);
              }}
              className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Book Appointment for {matchedDept?.name.split(' ')[0]}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
