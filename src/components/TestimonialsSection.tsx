import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, ChevronLeft, ChevronRight, Quote, PlusCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/hospitalData';
import { Testimonial } from '../types';
import { ReviewModal } from './ReviewModal';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('mm_hospital_reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setReviews([...parsed, ...TESTIMONIALS]);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleAddReview = (newReview: Testimonial) => {
    const updated = [newReview, ...reviews];
    setReviews(updated);
    const customOnly = updated.filter(r => r.id.startsWith('custom-'));
    localStorage.setItem('mm_hospital_reviews', JSON.stringify(customOnly));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div className="text-center md:text-left space-y-2">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 uppercase tracking-wider">
              Patient Testimonials & Reviews
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              What Local Patients Say About MM Hospital
            </h2>
            <p className="text-slate-600 text-sm">
              Real experiences from patients across Palhalan, Pattan, Sopore, and Baramulla.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={() => setIsReviewModalOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold text-xs border border-blue-200 flex items-center shadow-xs cursor-pointer"
              id="write-review-btn"
            >
              <PlusCircle className="w-4 h-4 mr-1.5 text-blue-600" />
              <span>Leave Patient Feedback</span>
            </button>
            <div className="flex items-center space-x-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
              <button
                onClick={prevSlide}
                className="p-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 shadow-xs cursor-pointer"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 shadow-xs cursor-pointer"
                aria-label="Next review"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Main Carousel Card */}
        {reviews.length > 0 && (
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 sm:p-10 shadow-xl relative overflow-hidden border border-slate-800 mb-10">
            <Quote className="w-16 h-16 text-blue-500/10 absolute top-4 right-6 pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              {/* Star Rating */}
              <div className="flex items-center space-x-1">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote Content */}
              <p className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-blue-50 italic">
                “{reviews[activeIndex].comment}”
              </p>

              {/* Patient Meta */}
              <div className="flex flex-wrap items-center justify-between pt-4 border-t border-slate-800 gap-3 text-xs sm:text-sm">
                <div>
                  <div className="font-bold text-white text-base">{reviews[activeIndex].patientName}</div>
                  <div className="text-slate-400 font-medium">
                    {reviews[activeIndex].location} • {reviews[activeIndex].departmentName || 'Patient Care'}
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="text-slate-400 text-xs">{reviews[activeIndex].date}</span>
                  {reviews[activeIndex].verified && (
                    <span className="inline-flex items-center text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full text-xs font-bold border border-emerald-500/30">
                      <CheckCircle className="w-3.5 h-3.5 mr-1" />
                      Verified Patient
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Supporting Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => setActiveIndex(idx)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                activeIndex === idx
                  ? 'bg-blue-50/80 border-blue-400 ring-2 ring-blue-500/20'
                  : 'bg-slate-50 hover:bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[11px] text-slate-500">{item.date}</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed line-clamp-3 italic">
                “{item.comment}”
              </p>
              <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900">{item.patientName}</span>
                <span className="text-teal-700 font-medium">{item.location}</span>
              </div>
            </div>
          ))}
        </div>

        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          onAddReview={handleAddReview}
        />

      </div>
    </section>
  );
};
