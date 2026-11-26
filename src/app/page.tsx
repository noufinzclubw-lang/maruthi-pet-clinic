import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import ShopSection from "@/components/ShopSection";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import EnquirySection from "@/components/EnquirySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CartDrawer from "@/components/CartDrawer";
import JsonLd from "@/components/JsonLd";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-text-body selection:bg-sage-100 selection:text-sage-900">
      <JsonLd />
      <Navbar />
      <CartDrawer />
      <FloatingWhatsApp />

      <main className="flex-1">
        {/* Hero Section with Slider & Trust Strip */}
        <Hero />

        {/* 10 Clinical & Wellness Services */}
        <ServicesSection />

        {/* WhatsApp Pet Supplies & Food Shop */}
        <ShopSection limit={4} showViewAll={true} />

        {/* About: Dr. Kamesh Kannan & Dr. Neema Cherian */}
        <AboutSection />

        {/* Verified Reviews & Social Proof */}
        <ReviewsSection />

        {/* Direct Appointment Booking & Enquiry */}
        <EnquirySection />

        {/* Location Map & Clinic Timings */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
