import React from 'react';
import { Star, Shield, Clock, Award, Users, CheckCircle, Quote } from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospitalData';

export const TrustBar: React.FC = () => {
  return (
    <section className="bg-white border-y border-slate-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Highlight Banner Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-slate-100">
          
          {/* Item 1: Open Now Status */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Open Now</span>
              </div>
              <p className="text-xs text-slate-600 font-medium mt-0.5">24/7 Emergency & Pharmacy</p>
            </div>
          </div>

          {/* Item 2: Years of Dedicated Service */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">15+ Years</div>
              <p className="text-xs text-slate-600 font-medium">Serving Pattan & Baramulla</p>
            </div>
          </div>

          {/* Item 3: Private Hospital Badge */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Registered Private Hospital</div>
              <p className="text-xs text-slate-600 font-medium">Equipped OT & Diagnostics</p>
            </div>
          </div>

          {/* Item 4: Patient Rating */}
          <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-sm font-bold text-slate-900">4.9</span>
                <div className="flex text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                </div>
              </div>
              <p className="text-xs text-slate-600 font-medium">50,000+ Happy Patients</p>
            </div>
          </div>

        </div>

        {/* Featured Real Patient Review Quote Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-gradient-to-r from-blue-50 via-indigo-50/50 to-teal-50 p-4 rounded-xl border border-blue-100">
          <div className="flex items-start space-x-3">
            <Quote className="w-7 h-7 text-blue-600 shrink-0 mt-1" />
            <div>
              <p className="text-sm font-semibold text-slate-800 italic">
                “The patient care is excellent, with regular and timely check-ups.”
              </p>
              <div className="flex items-center space-x-2 mt-1 text-xs text-slate-600">
                <span className="font-bold text-slate-900">— Ghulam Hassan Rather</span>
                <span>•</span>
                <span className="text-teal-700 font-medium">Palhalan, Pattan</span>
                <span className="inline-flex items-center text-emerald-700 bg-emerald-100/80 px-1.5 py-0.5 rounded text-[10px] font-bold">
                  <CheckCircle className="w-3 h-3 mr-0.5" />
                  Verified Patient
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0">
            <a
              href="#testimonials"
              className="text-xs font-bold text-blue-700 hover:text-blue-900 underline underline-offset-4"
              id="trust-bar-read-more-reviews"
            >
              Read More Patient Testimonials →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
