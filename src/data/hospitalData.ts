import { Department, Doctor, Testimonial, DiagnosticTest, FAQItem } from '../types';

export const HOSPITAL_INFO = {
  name: 'Maqbool Memorial Hospital',
  shortName: 'MM Hospital',
  tagline: 'Trusted Healthcare for Palhalan, Pattan & Kashmir',
  address: 'Baramulla-Srinagar National Highway, Palhalan, Pattan, Jammu and Kashmir 193121',
  locationDetails: 'Opposite National Highway Bypass, Palhalan, Pattan, District Baramulla',
  phoneDisplay: '070062 18713',
  phoneTel: 'tel:07006218713',
  whatsappRaw: '917006218713',
  whatsappUrl: 'https://wa.me/917006218713?text=Hello%20Maqbool%20Memorial%20Hospital,%20I%20would%20like%20to%20inquire%20about%20OPD%20appointment%20/%20services.',
  emergencyNumber: '070062 18713',
  email: 'info@mmhospitalpalhalan.com',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3301.218318288544!2d74.5518921!3d34.1681232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e10034a78121d5%3A0x6b1945199ffbf4ef!2sPalhalan%2C%20Pattan%2C%20Jammu%20and%20Kashmir%20193121!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Maqbool+Memorial+Hospital+Palhalan+Pattan+Jammu+Kashmir',
  operatingHours: {
    emergency: '24 Hours / 7 Days a Week',
    opd: '08:30 AM – 06:30 PM (Mon – Sat), 09:00 AM – 02:00 PM (Sun)',
    pharmacy: '24 Hours In-House',
    lab: '24 Hours Emergency Diagnostics (Routine 08:00 AM - 07:00 PM)'
  },
  nearbyDistances: [
    { location: 'Pattan Town Center', distance: '2.5 km', driveTime: '4 mins' },
    { location: 'Kreeri / Wagoora', distance: '8 km', driveTime: '12 mins' },
    { location: 'Sopore Town', distance: '14 km', driveTime: '18 mins' },
    { location: 'Baramulla HQ', distance: '22 km', driveTime: '25 mins' },
    { location: 'Srinagar (Parimpora)', distance: '26 km', driveTime: '30 mins' },
    { location: 'Tangmarg / Gulmarg Junction', distance: '19 km', driveTime: '22 mins' }
  ]
};

export const DEPARTMENTS: Department[] = [
  {
    id: 'emergency',
    name: '24/7 Emergency & Trauma',
    iconName: 'Ambulance',
    shortDesc: 'Immediate critical care, acute trauma, and highway accident response with trained staff.',
    fullDesc: 'Equipped with modern resuscitation beds, cardiac monitors, oxygen supply, and immediate response medical staff right on the Baramulla-Srinagar Highway.',
    timing: 'Open 24/7 (365 Days)',
    availableDoctorsCount: 4,
    featuredTests: ['Emergency ECG', 'Triage Assessment', 'Oxygen Support', 'Wound Management'],
    colorTheme: 'red'
  },
  {
    id: 'opd-general',
    name: 'General & Internal Medicine',
    iconName: 'Stethoscope',
    shortDesc: 'Comprehensive OPD check-ups for fevers, chest infections, hypertension, diabetes & lifestyle care.',
    fullDesc: 'Expert physicians providing thorough medical check-ups, chronic disease management, seasonal infection treatments, and preventive health screenings.',
    timing: '08:30 AM – 06:00 PM Daily',
    availableDoctorsCount: 3,
    featuredTests: ['Blood Glucose', 'Liver & Kidney Profile', 'Lipid Profile', 'ECG'],
    colorTheme: 'blue'
  },
  {
    id: 'surgery',
    name: 'General & Laparoscopic Surgery',
    iconName: 'Syringe',
    shortDesc: 'Advanced minimally invasive laparoscopic & minor/major surgical procedures.',
    fullDesc: 'Modern Operation Theatre facility handling appendix, gallbladder stones, hernia, minor trauma surgeries, and laparoscopic interventions.',
    timing: '09:00 AM – 05:00 PM (Surgeries on schedule & 24/7 emergency)',
    availableDoctorsCount: 2,
    featuredTests: ['Pre-Op Screening', 'Ultrasound Abdomen', 'Coagulation Profile'],
    colorTheme: 'teal'
  },
  {
    id: 'maternity',
    name: 'Obstetrics & Gynecology',
    iconName: 'HeartPulse',
    shortDesc: 'Dedicated mother and child care, prenatal check-ups, safe deliveries & women’s health.',
    fullDesc: 'Compassionate healthcare for women including high-risk pregnancy monitoring, routine antenatal care, painless delivery guidance, and gynecological treatment.',
    timing: '09:00 AM – 05:00 PM (Emergency Delivery 24/7)',
    availableDoctorsCount: 2,
    featuredTests: ['Obstetric Ultrasound', 'Fetal Heart Monitoring', 'Antenatal Blood Panel'],
    colorTheme: 'pink'
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics & Pathology Lab',
    iconName: 'TestTube',
    shortDesc: 'Digital X-Ray, High-resolution Ultrasound, ECG & fully automated Pathology lab.',
    fullDesc: 'Fast, accurate diagnostic results with state-of-the-art analyzers. Routine and emergency blood testing with minimal turnaround time.',
    timing: '24/7 Emergency Lab (Routine 08:00 AM - 07:00 PM)',
    availableDoctorsCount: 2,
    featuredTests: ['CBC with ESR', 'Thyroid Profile', 'Digital Chest X-Ray', 'Abdomen Ultrasound'],
    colorTheme: 'indigo'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Child Health',
    iconName: 'Baby',
    shortDesc: 'Expert pediatric consultations, newborn care, routine vaccination, and growth monitoring.',
    fullDesc: 'Comprehensive healthcare for infants, toddlers, and young children in a friendly, comfortable setting with gentle care.',
    timing: '09:30 AM – 04:30 PM',
    availableDoctorsCount: 2,
    featuredTests: ['Growth Charting', 'Pediatric Blood Screen', 'Vaccination Schedule'],
    colorTheme: 'amber'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Care',
    iconName: 'Activity',
    shortDesc: 'Bone fracture management, joint pain treatment, back pain relief, and sports injury care.',
    fullDesc: 'Specialized orthopedists providing plaster casts, joint pain relief, arthritis management, and rehabilitation guidance.',
    timing: '10:00 AM – 05:00 PM',
    availableDoctorsCount: 2,
    featuredTests: ['Digital Bone X-Ray', 'Calcium & Vitamin D3', 'Uric Acid Test'],
    colorTheme: 'emerald'
  },
  {
    id: 'pharmacy',
    name: '24/7 In-House Pharmacy',
    iconName: 'Pill',
    shortDesc: 'Fully stocked authentic medicines, surgical supplies, and emergency drugs at fair prices.',
    fullDesc: 'Located right at the hospital entrance for immediate medicine fulfillment for IPD, OPD, and walk-in patients.',
    timing: 'Open 24/7 (365 Days)',
    availableDoctorsCount: 3,
    featuredTests: ['Prescription Fulfillment', 'First Aid Supplies', 'Medical Devices'],
    colorTheme: 'violet'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Tariq Ahmad Malik',
    title: 'Senior Consultant Physician',
    qualifications: 'MD (Internal Medicine), MBBS',
    departmentId: 'opd-general',
    departmentName: 'General & Internal Medicine',
    experienceYears: 16,
    opdSchedule: 'Mon - Sat: 09:00 AM - 04:00 PM',
    consultationFee: 300,
    avatarUrl: 'https://picsum.photos/seed/doctor_tariq/300/300',
    bio: 'Renowned physician with extensive experience in managing diabetes, hypertension, respiratory illnesses, and complex medical cases in North Kashmir.',
    specialties: ['Diabetes Care', 'Hypertension', 'Chest & Respiratory', 'Geriatric Health']
  },
  {
    id: 'doc-2',
    name: 'Dr. Saima Jan',
    title: 'Consultant Obstetrician & Gynecologist',
    qualifications: 'MS (Gynecology & Obstetrics), DNB, MBBS',
    departmentId: 'maternity',
    departmentName: 'Obstetrics & Gynecology',
    experienceYears: 14,
    opdSchedule: 'Mon - Sat: 10:00 AM - 04:30 PM',
    consultationFee: 350,
    avatarUrl: 'https://picsum.photos/seed/doctor_saima/300/300',
    bio: 'Dedicated women’s health specialist focused on safe deliveries, high-risk pregnancies, infertility management, and gynecological care.',
    specialties: ['High-Risk Pregnancy', 'Antenatal Care', 'Infertility Inquiries', 'Laparoscopic Gynecology']
  },
  {
    id: 'doc-3',
    name: 'Dr. Mohammad Shafi Mir',
    title: 'Senior General & Laparoscopic Surgeon',
    qualifications: 'MS (General Surgery), FMAS, MBBS',
    departmentId: 'surgery',
    departmentName: 'General & Laparoscopic Surgery',
    experienceYears: 18,
    opdSchedule: 'Mon, Wed, Fri: 10:00 AM - 03:30 PM',
    consultationFee: 400,
    avatarUrl: 'https://picsum.photos/seed/doctor_shafi/300/300',
    bio: 'Expert laparoscopic surgeon performing keyhole gallstone, appendix, hernia, and trauma surgical procedures with minimal pain & rapid recovery.',
    specialties: ['Gallbladder Keyhole Surgery', 'Appendectomy', 'Hernia Repair', 'Trauma Surgery']
  },
  {
    id: 'doc-4',
    name: 'Dr. Bilal Ahmad Shah',
    title: 'Consultant Orthopedic Surgeon',
    qualifications: 'MS (Orthopedics), D.Ortho, MBBS',
    departmentId: 'orthopedics',
    departmentName: 'Orthopedics & Joint Care',
    experienceYears: 12,
    opdSchedule: 'Tue, Thu, Sat: 09:30 AM - 04:00 PM',
    consultationFee: 350,
    avatarUrl: 'https://picsum.photos/seed/doctor_bilal/300/300',
    bio: 'Specialist in fracture management, joint arthritis, sciatica, and spinal wellness with compassionate patient care.',
    specialties: ['Fracture Trauma', 'Knee & Joint Arthritis', 'Back & Neck Pain', 'Plaster & Casting']
  },
  {
    id: 'doc-5',
    name: 'Dr. Zahoor Ahmad Rather',
    title: 'Consultant Pediatrician',
    qualifications: 'MD (Pediatrics), DCH, MBBS',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics & Child Health',
    experienceYears: 11,
    opdSchedule: 'Mon - Sat: 09:00 AM - 03:00 PM',
    consultationFee: 300,
    avatarUrl: 'https://picsum.photos/seed/doctor_zahoor/300/300',
    bio: 'Empathetic child specialist experienced in newborn care, childhood seasonal infections, asthma, and growth nutrition.',
    specialties: ['Newborn Care', 'Childhood Asthma', 'Vaccination', 'Nutrition Guidance']
  },
  {
    id: 'doc-6',
    name: 'Dr. Farooq Ahmad Bhat',
    title: 'Radiologist & Ultrasonologist',
    qualifications: 'DMRD, MD (Radiodiagnosis), MBBS',
    departmentId: 'diagnostics',
    departmentName: 'Diagnostics & Pathology Lab',
    experienceYears: 15,
    opdSchedule: 'Mon - Sat: 08:30 AM - 05:00 PM',
    consultationFee: 0,
    avatarUrl: 'https://picsum.photos/seed/doctor_farooq/300/300',
    bio: 'Leading diagnostic specialist in ultrasonography, Doppler studies, and digital X-ray interpretation for accurate clinical diagnosis.',
    specialties: ['Abdominal & Pelvic Ultrasound', 'Color Doppler', 'Obstetric USG', 'X-Ray Reporting']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Ghulam Hassan Rather',
    location: 'Palhalan, Pattan',
    rating: 5,
    comment: 'The patient care is excellent, with regular and timely check-ups. When my father was admitted with sudden chest pain, the emergency team acted immediately. Highly recommended hospital on the highway!',
    date: 'July 2026',
    departmentName: 'Emergency & Internal Medicine',
    verified: true
  },
  {
    id: 'test-2',
    patientName: 'Shabnam Ara',
    location: 'Pattan Town',
    rating: 5,
    comment: 'Dr. Saima Jan and the nursing staff at MM Hospital made my pregnancy journey smooth and peaceful. Clean rooms, polite behavior, and reasonable fees compared to Srinagar clinics.',
    date: 'June 2026',
    departmentName: 'Obstetrics & Gynecology',
    verified: true
  },
  {
    id: 'test-3',
    patientName: 'Mohammad Ashraf Lone',
    location: 'Sopore',
    rating: 5,
    comment: 'Got my gallbladder laparoscopic surgery done here. Doctor was very experienced, zero infection, and I was discharged in 24 hours. The location on the main highway is extremely convenient.',
    date: 'May 2026',
    departmentName: 'General Surgery',
    verified: true
  },
  {
    id: 'test-4',
    patientName: 'Imtiyaz Ahmad Dar',
    location: 'Kreeri, Baramulla',
    rating: 5,
    comment: 'Fast blood test reporting and Digital X-Ray! Did not have to wait in long queues. The 24/7 pharmacy right outside OPD was very helpful.',
    date: 'July 2026',
    departmentName: 'Diagnostics & Lab',
    verified: true
  },
  {
    id: 'test-5',
    patientName: 'Rubeena Bano',
    location: 'Delina, Baramulla',
    rating: 5,
    comment: 'Very supportive pediatric doctor. Dr. Zahoor checked my 2-year-old daughter thoroughly and gave exact medicines. Hospital is clean and well-maintained.',
    date: 'June 2026',
    departmentName: 'Pediatrics',
    verified: true
  }
];

export const DIAGNOSTIC_TESTS: DiagnosticTest[] = [
  { id: 't1', name: 'Complete Blood Count (CBC) with ESR', category: 'Pathology', estimatedPriceINR: 250, reportTimeHours: 2, fastingRequired: false },
  { id: 't2', name: 'Fasting & Post-Prandial Blood Sugar', category: 'Pathology', estimatedPriceINR: 120, reportTimeHours: 2, fastingRequired: true },
  { id: 't3', name: 'Kidney Function Test (KFT / RFT)', category: 'Pathology', estimatedPriceINR: 400, reportTimeHours: 4, fastingRequired: true },
  { id: 't4', name: 'Liver Function Test (LFT)', category: 'Pathology', estimatedPriceINR: 450, reportTimeHours: 4, fastingRequired: true },
  { id: 't5', name: 'Thyroid Profile (T3, T4, TSH)', category: 'Pathology', estimatedPriceINR: 500, reportTimeHours: 6, fastingRequired: true },
  { id: 't6', name: 'Lipid Profile (Cholesterol Panel)', category: 'Pathology', estimatedPriceINR: 450, reportTimeHours: 4, fastingRequired: true },
  { id: 't7', name: 'Digital Chest X-Ray (PA View)', category: 'Radiology', estimatedPriceINR: 300, reportTimeHours: 1, fastingRequired: false },
  { id: 't8', name: 'Ultrasound Abdomen & Pelvis', category: 'Radiology', estimatedPriceINR: 700, reportTimeHours: 1, fastingRequired: true },
  { id: 't9', name: 'Obstetric (Pregnancy) Ultrasound', category: 'Radiology', estimatedPriceINR: 750, reportTimeHours: 1, fastingRequired: false },
  { id: 't10', name: '12-Lead Digital ECG', category: 'Cardiology', estimatedPriceINR: 200, reportTimeHours: 1, fastingRequired: false },
  { id: 't11', name: 'Urine Routine & Microscopic', category: 'Pathology', estimatedPriceINR: 150, reportTimeHours: 2, fastingRequired: false },
  { id: 't12', name: 'HbA1c (3-Month Diabetes Screen)', category: 'Pathology', estimatedPriceINR: 400, reportTimeHours: 4, fastingRequired: false }
];

export const FAQS: FAQItem[] = [
  {
    category: 'General',
    question: 'Where is Maqbool Memorial (MM) Hospital located?',
    answer: 'MM Hospital is conveniently located directly on the Baramulla-Srinagar National Highway in Palhalan, Pattan, Jammu and Kashmir 193121 (Opposite Palhalan Bypass, District Baramulla).'
  },
  {
    category: 'OPD',
    question: 'What are the OPD timings and how can I book an appointment?',
    answer: 'OPD consultations are open from 08:30 AM to 06:00 PM Monday through Saturday, and 09:00 AM to 02:00 PM on Sunday. You can book an appointment by clicking "Book Appointment" on this website, calling 070062 18713, or sending us a direct WhatsApp message.'
  },
  {
    category: 'Emergency',
    question: 'Is Emergency & Trauma care available 24/7?',
    answer: 'Yes! Our Emergency department, critical care resuscitation unit, digital X-ray, and 24/7 Pharmacy operate continuously day and night, 365 days a year.'
  },
  {
    category: 'Diagnostics',
    question: 'Are blood tests and Ultrasound reports delivered on the same day?',
    answer: 'Most blood tests and X-Rays are reported within 1 to 4 hours. Ultrasound scans provide instant digital printed reports along with doctor consultation.'
  },
  {
    category: 'General',
    question: 'How do I contact the hospital via WhatsApp?',
    answer: 'You can tap any WhatsApp button on this website or add +91 70062 18713 to your phone contacts to message our reception desk directly for token availability and fee inquiries.'
  }
];

export const WHY_CHOOSE_US = [
  {
    title: '24/7 National Highway Emergency',
    description: 'Located directly on the Baramulla-Srinagar Highway at Palhalan with instant ambulance access and zero waiting for critical care.',
    icon: 'ShieldAlert'
  },
  {
    title: 'Experienced Senior Specialists',
    description: 'Reputed senior doctors across Internal Medicine, Surgery, Gynecology, Pediatrics, and Orthopedics.',
    icon: 'UserCheck'
  },
  {
    title: 'Modern Digital Diagnostics & OT',
    description: 'High-resolution Ultrasound, Digital X-Ray, automated Pathology lab, and sterile minimally invasive Operation Theatre.',
    icon: 'Microscope'
  },
  {
    title: 'Fair & Transparent Local Rates',
    description: 'Affordable consultation fees and diagnostic packages tailored for local community welfare in Baramulla & Pattan.',
    icon: 'Coins'
  }
];
