import React, { useState } from 'react';
import { X, TestTube, CheckCircle2, Calculator, MessageSquare, Phone, Clock, AlertCircle } from 'lucide-react';
import { DIAGNOSTIC_TESTS, HOSPITAL_INFO } from '../data/hospitalData';
import { DiagnosticTest } from '../types';

interface LabFeeCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAppointment: () => void;
}

export const LabFeeCalculatorModal: React.FC<LabFeeCalculatorModalProps> = ({
  isOpen,
  onClose,
  onOpenAppointment,
}) => {
  const [selectedTests, setSelectedTests] = useState<string[]>(['t1', 't8']); // Default CBC & Ultrasound
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  if (!isOpen) return null;

  const toggleTest = (id: string) => {
    if (selectedTests.includes(id)) {
      setSelectedTests(selectedTests.filter(t => t !== id));
    } else {
      setSelectedTests([...selectedTests, id]);
    }
  };

  const selectedTestObjects = DIAGNOSTIC_TESTS.filter(t => selectedTests.includes(t.id));
  const totalPriceINR = selectedTestObjects.reduce((sum, t) => sum + t.estimatedPriceINR, 0);

  const categories = ['All', 'Pathology', 'Radiology', 'Cardiology'];

  const filteredTests = DIAGNOSTIC_TESTS.filter(t => 
    selectedCategory === 'All' || t.category === selectedCategory
  );

  const handleInquireWhatsApp = () => {
    const testNames = selectedTestObjects.map(t => t.name).join(', ');
    const msg = `Hello Maqbool Memorial Hospital,%0A%0A*Diagnostic Test Price Inquiry*%0AI would like to inquire about/book the following tests:%0A${encodeURIComponent(testNames)}%0ATotal Estimated Fee: ₹${totalPriceINR}%0A%0APlease let me know the timing and fasting guidelines. Thank you!`;
    window.open(`https://wa.me/917006218713?text=${msg}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full my-8 p-6 sm:p-8 shadow-2xl relative border border-slate-200">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <div>
            <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800 uppercase tracking-wider mb-1">
              Transparent Medical Rates
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              MM Hospital Diagnostic & Lab Test Calculator
            </h3>
            <p className="text-xs text-slate-500">
              Select required tests below to calculate instant transparent fees for Blood, Digital X-Ray, & Ultrasound.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 border-b border-slate-200 pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tests List Grid */}
          <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
            {filteredTests.map((test) => {
              const isChecked = selectedTests.includes(test.id);
              return (
                <div
                  key={test.id}
                  onClick={() => toggleTest(test.id)}
                  className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    isChecked
                      ? 'bg-indigo-50/70 border-indigo-400 ring-1 ring-indigo-400'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold ${
                      isChecked ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300 bg-white'
                    }`}>
                      {isChecked && '✓'}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900">{test.name}</div>
                      <div className="flex items-center space-x-2 text-[11px] text-slate-500">
                        <span className="font-semibold text-slate-600">{test.category}</span>
                        <span>•</span>
                        <span>Reports in {test.reportTimeHours}h</span>
                        {test.fastingRequired && (
                          <>
                            <span>•</span>
                            <span className="text-amber-700 font-semibold">Fasting Needed</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-sm font-extrabold text-slate-900">₹{test.estimatedPriceINR}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Calculated Total Summary Box */}
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-4 sm:p-5 rounded-2xl border border-indigo-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs text-indigo-300 font-semibold">Total Selected ({selectedTests.length} tests):</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white">₹{totalPriceINR}</div>
              <p className="text-[11px] text-slate-400">Includes report printing & online report copy options</p>
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <button
                onClick={handleInquireWhatsApp}
                className="flex-1 sm:flex-none px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
                id="inquire-lab-whatsapp"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Inquire via WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenAppointment();
                }}
                className="flex-1 sm:flex-none px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer"
                id="book-lab-slot"
              >
                Book Lab Slot
              </button>
            </div>
          </div>

          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">Fast Turnaround: </span>
              Most routine blood tests and Digital X-Rays are issued within 1–2 hours. Emergency X-Ray & ECG available 24/7 on the highway.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
