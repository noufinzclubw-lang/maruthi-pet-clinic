export interface ProductVariant {
  id: string;
  name: string;
  price: number; // in INR (₹)
  inStock: boolean;
  weightOrSize?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: 'Food' | 'Bags & Carriers' | 'Accessories' | 'Grooming' | 'Health & Supplements';
  description: string;
  image: string;
  badge?: string;
  featured?: boolean;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  brand: string;
  variantName: string;
  price: number;
  image: string;
  quantity: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: 'clinical' | 'preventive' | 'wellness';
  features: string[];
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  source: 'Google' | 'Justdial';
  relativeTime: string;
  comment: string;
  avatarBg?: string;
  highlight?: boolean;
}

export interface DoctorProfile {
  name: string;
  degrees: string;
  role: string;
  bio: string;
  experience: string;
  image: string;
  specialties: string[];
}

export interface EnquiryFormData {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  petType: 'Dog' | 'Cat' | 'Bird' | 'Other';
  preferredDate?: string;
  message?: string;
  honeypot?: string;
}
