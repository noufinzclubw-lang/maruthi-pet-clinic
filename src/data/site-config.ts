export const SITE_CONFIG = {
  name: "Maruthi Pet Clinic",
  tagline: "Pets are Family.",
  shortDescription: "Compassionate, professional veterinary care plus quality pet products in Kumily (Thekkady), Kerala.",
  fullDescription: "Maruthi Pet Clinic is Kumily's trusted veterinary clinic and pet supply store. Led by Dr. Kamesh Kannan (BVSc) and Dr. Neema Cherian (MVSc), we provide comprehensive healthcare, vaccinations, diagnostics, grooming, and quality pet essentials.",
  
  doctors: [
    {
      name: "Dr. Kamesh Kannan",
      degrees: "BVSc & AH",
      role: "Senior Veterinary Surgeon",
      experience: "Clinical veterinary practice, soft-tissue surgeries & emergency trauma care.",
      bio: "Dr. Kamesh Kannan brings experienced, patient-centric care to dogs, cats, and small animals. His calm bedside manner and surgical precision ensure your pets receive the safest, kindest medical treatment.",
      specialties: ["General Medicine", "Soft Tissue Surgery", "Parasite Management", "Pet Nutrition"],
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Dr. Neema Cherian",
      degrees: "MVSc (Veterinary Medicine)",
      role: "Veterinary Physician & Specialist",
      experience: "Master of Veterinary Science with advanced clinical diagnostic & preventive expertise.",
      bio: "Dr. Neema Cherian focuses on internal medicine, preventive immunizations, geriatric companion pet care, and dermatological management, treating every pet like a cherished family member.",
      specialties: ["Internal Medicine", "Preventive Vaccinations", "Dermatology & Coat Care", "Pediatric & Senior Pet Wellness"],
      image: "https://images.unsplash.com/photo-1594824813583-097561f5c697?auto=format&fit=crop&w=800&q=80",
    },
  ],

  contact: {
    phone: process.env.NEXT_PUBLIC_CLINIC_PHONE || "+919447312345",
    phoneDisplay: "+91 94473 12345",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919447312345",
    email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || "contact@maruthipetclinic.com",
    address: {
      landmark: "1st Mile, near Caritas Speciality Medical Centre",
      street: "Munnar–Kumily Highway, Chelimada",
      locality: "Kumily, Attappallam",
      district: "Idukki",
      state: "Kerala",
      pincode: "685509",
      full: "1st Mile, near Caritas Speciality Medical Centre, Munnar–Kumily Highway, Chelimada, Kumily, Attappallam, Kerala 685509",
    },
    geo: {
      latitude: 9.6052,
      longitude: 77.1643,
    },
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.341517441865!2d77.1610!3d9.6052!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06574f112c8dfd%3A0x6b8bc032599281a!2sKumily%2C%20Kerala!5e0!3m2!1sen!2sin!4v1710000000000",
    googleMapsDirectionsUrl: "https://maps.google.com/?q=Maruthi+Pet+Clinic+Kumily+Kerala+685509",
    googleBusinessUrl: "https://maps.google.com/?q=Maruthi+Pet+Clinic+Kumily",
  },

  hours: {
    days: "Monday – Sunday (Open Daily)",
    timing: "9:00 AM – 8:00 PM",
    closesAt: "Closes 8:00 PM",
    emergencyNote: "Emergency assistance and appointments available till 8 PM daily.",
  },

  social: {
    instagram: "https://instagram.com/maruthipetclinicanakkara",
    instagramHandle: "@maruthipetclinicanakkara",
    facebook: "https://facebook.com/maruthipetclinic",
  },

  stats: {
    googleRating: "5.0",
    googleReviewCount: 12,
    justdialRating: "4.8",
    qualifiedDoctors: 2,
    closingTime: "8 PM",
  },

  seo: {
    title: "Maruthi Pet Clinic Kumily | Veterinary Doctor & Pet Shop in Thekkady",
    description: "Kumily's trusted veterinary clinic & pet store. Dr. Kamesh Kannan & Dr. Neema Cherian offer compassionate pet care, vaccinations, surgeries & supplies.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://maruthipetclinic.com",
    keywords: [
      "pet clinic Kumily",
      "vet Thekkady",
      "veterinary doctor Kumily",
      "pet shop Kumily",
      "dog food Kumily",
      "pet grooming Thekkady",
      "veterinary clinic Idukki",
      "pedigree dog food Thekkady",
      "animal hospital Munnar Kumily highway",
    ],
  },
};
