export interface Department {
  id: string;
  name: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  timing: string;
  availableDoctorsCount: number;
  featuredTests?: string[];
  colorTheme: string;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  qualifications: string;
  departmentId: string;
  departmentName: string;
  experienceYears: number;
  opdSchedule: string;
  consultationFee: number;
  avatarUrl: string;
  bio: string;
  specialties: string[];
}

export interface Testimonial {
  id: string;
  patientName: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  departmentName?: string;
  verified: boolean;
}

export interface DiagnosticTest {
  id: string;
  name: string;
  category: 'Pathology' | 'Radiology' | 'Cardiology' | 'Routine';
  estimatedPriceINR: number;
  reportTimeHours: number;
  fastingRequired: boolean;
}

export interface AppointmentBooking {
  id: string;
  patientName: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  departmentId: string;
  doctorId?: string;
  preferredDate: string;
  preferredTimeSlot: string;
  symptoms?: string;
  status: 'Confirmed' | 'Pending';
  createdAt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'OPD' | 'Emergency' | 'Diagnostics';
}
