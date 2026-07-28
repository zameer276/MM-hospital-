import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TrustBar } from './components/TrustBar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { DoctorsSection } from './components/DoctorsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { AppointmentModal } from './components/AppointmentModal';
import { LabFeeCalculatorModal } from './components/LabFeeCalculatorModal';
import { SymptomCheckerModal } from './components/SymptomCheckerModal';

export default function App() {
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string | undefined>(undefined);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);

  const [labCalculatorOpen, setLabCalculatorOpen] = useState(false);
  const [symptomCheckerOpen, setSymptomCheckerOpen] = useState(false);

  const handleOpenAppointment = (deptId?: string, doctorId?: string) => {
    setSelectedDeptId(deptId);
    setSelectedDoctorId(doctorId);
    setAppointmentModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased flex flex-col selection:bg-blue-600 selection:text-white">
      {/* Header & Emergency Announcement Bar */}
      <Header
        onOpenAppointment={handleOpenAppointment}
        onOpenLabCalculator={() => setLabCalculatorOpen(true)}
        onOpenSymptomChecker={() => setSymptomCheckerOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Hero Section with Call/WhatsApp CTAs */}
        <HeroSection
          onOpenAppointment={handleOpenAppointment}
          onOpenSymptomChecker={() => setSymptomCheckerOpen(true)}
          onOpenLabCalculator={() => setLabCalculatorOpen(true)}
        />

        {/* 2. Trust Bar & Open Now Indicator */}
        <TrustBar />

        {/* 3. Services & Key Medical Departments Grid */}
        <ServicesSection onOpenAppointment={handleOpenAppointment} />

        {/* 4. Why Choose MM Hospital Differentiators */}
        <WhyChooseUs />

        {/* 5. Doctors & Specialists Directory */}
        <DoctorsSection onOpenAppointment={handleOpenAppointment} />

        {/* 6. Patient Reviews & Testimonials Carousel */}
        <TestimonialsSection />

        {/* 7. Location, Highway Directions & Direct Contact */}
        <LocationContactSection />

        {/* 8. Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Footer & Schema */}
      <Footer />

      {/* Persistent Bottom Bar for Mobile Visitors */}
      <StickyMobileBar onOpenAppointment={() => handleOpenAppointment()} />

      {/* Interactive Modals */}
      <AppointmentModal
        isOpen={appointmentModalOpen}
        onClose={() => setAppointmentModalOpen(false)}
        initialDeptId={selectedDeptId}
        initialDoctorId={selectedDoctorId}
      />

      <LabFeeCalculatorModal
        isOpen={labCalculatorOpen}
        onClose={() => setLabCalculatorOpen(false)}
        onOpenAppointment={() => handleOpenAppointment()}
      />

      <SymptomCheckerModal
        isOpen={symptomCheckerOpen}
        onClose={() => setSymptomCheckerOpen(false)}
        onOpenAppointment={handleOpenAppointment}
      />
    </div>
  );
}
