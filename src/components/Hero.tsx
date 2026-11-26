"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Shield, Clock, ArrowRight, MessageCircle, ChevronLeft, ChevronRight, Sparkles, Pause, Play } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

interface Slide {
  id: string;
  tag: string;
  title: string;
  highlightText: string;
  description: string;
  image: string;
  badge: string;
}

const SLIDES: Slide[] = [
  {
    id: "clinic-care",
    tag: "Veterinary Medicine & Surgery",
    title: "Compassionate Care for Your Furry Family.",
    highlightText: "Expert veterinary care and premium pet products in Kumily.",
    description: "Led by Dr. Kamesh Kannan (BVSc) & Dr. Neema Cherian (MVSc). Dedicated to honest, attentive care for dogs, cats, and companion pets.",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1920&q=80",
    badge: "5.0 Rated Clinic",
  },
  {
    id: "pet-products",
    tag: "Pet Supply Store & Pharmacy",
    title: "Nutritious Food & Quality Pet Supplies.",
    highlightText: "Pedigree, specialized diets, accessories, and travel carriers in stock.",
    description: "Browse our clinic catalogue and order easily over WhatsApp with fast pickup at our Munnar–Kumily Highway store.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1920&q=80",
    badge: "WhatsApp Ordering",
  },
  {
    id: "grooming-hygiene",
    tag: "Medicated Care & Hygiene",
    title: "Gentle Grooming & Parasite Defense.",
    highlightText: "Medicated baths, tick & flea treatments, and coat wellness for Kerala weather.",
    description: "Prevent humid weather dermatological issues with veterinary-grade shampoos, spot-ons, and stress-free hygiene handling.",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1920&q=80",
    badge: "Gentle Handling",
  },
  {
    id: "emergency-diagnostics",
    tag: "Clinical Support",
    title: "Reliable Diagnostics & Urgent Care.",
    highlightText: "Open daily until 8:00 PM for prompt clinical attention when your pet needs it most.",
    description: "Triage, preventive vaccinations, routine checkups, and swift soft-tissue emergency response right in Kumily.",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1920&q=80",
    badge: "Open Daily till 8 PM",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Auto-advance slides every 5 seconds unless hovered/paused
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  const active = SLIDES[currentSlide];
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maruthi Pet Clinic, I'd like to make an enquiry or place an order."
  )}`;

  return (
    <section
      id="hero"
      className="relative bg-white overflow-hidden border-b border-border"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="Hero Introduction"
    >
      {/* Background Image / Slide Canvas */}
      <div className="relative min-h-[620px] lg:min-h-[700px] flex items-center">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentSlide ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
            {/* Clean, high-legibility white theme gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/35 sm:to-transparent" />
            <div className="absolute inset-0 bg-white/40" />
          </div>
        ))}

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 w-full">
          <div className="max-w-2xl">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sage-50 border border-sage-200 text-sage text-xs font-semibold tracking-wide uppercase mb-6 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{active.tag}</span>
            </div>

            {/* Main Headline clamp(2.5rem, 6vw, 4.5rem) */}
            <h1 className="font-serif text-[2.5rem] sm:text-[3.5rem] lg:text-[4.2rem] font-medium text-text-main leading-[1.12] tracking-tight mb-5">
              {active.title}
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl font-normal text-text-body leading-relaxed mb-4">
              {active.highlightText}
            </p>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8 max-w-xl">
              {active.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-sage hover:bg-sage-700 text-white font-medium text-base shadow-sm transition-all duration-150 group"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn border border-sage-300 bg-white hover:bg-sage-50 text-sage font-medium text-base transition-all duration-150"
              >
                <MessageCircle className="w-4 h-4 text-sage" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Doctors Credit Minimal Note */}
            <div className="mt-8 pt-6 border-t border-border-subtle flex items-center gap-3 text-xs sm:text-sm text-text-muted">
              <span className="font-medium text-text-main">Attending Doctors:</span>
              <span>Dr. Kamesh Kannan (BVSc)</span>
              <span>·</span>
              <span>Dr. Neema Cherian (MVSc)</span>
            </div>
          </div>
        </div>

        {/* Slider Controls (Desktop & Mobile) */}
        <div className="absolute bottom-6 right-6 z-20 hidden sm:flex items-center gap-2 bg-white/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-border shadow-sm">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="p-1.5 rounded-full text-text-main hover:bg-surface transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-1.5 px-2">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentSlide(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`transition-all duration-200 rounded-full ${
                  i === currentSlide ? "w-6 h-2 bg-sage" : "w-2 h-2 bg-border hover:bg-sage-300"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="p-1.5 rounded-full text-text-main hover:bg-surface transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Play slide show" : "Pause slide show"}
            className="p-1.5 rounded-full text-text-muted hover:text-text-main hover:bg-surface transition-colors ml-1"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Trust Strip Below Hero */}
      <div className="bg-surface border-t border-border py-4 sm:py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {/* Google Rating */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-2 sm:py-0 sm:px-4">
              <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 flex-shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-text-main text-sm">⭐ 5.0 Google Rating</span>
                  <span className="text-xs text-text-muted">(12 reviews)</span>
                </div>
                <p className="text-xs text-text-muted">Top reviewed pet clinic in Kumily</p>
              </div>
            </div>

            {/* Qualified Vets */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-2 sm:py-0 sm:px-6">
              <div className="w-9 h-9 rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage flex-shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-sm">2 Qualified Veterinarians</p>
                <p className="text-xs text-text-muted">BVSc & MVSc clinical specialists</p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-2 sm:py-0 sm:px-6">
              <div className="w-9 h-9 rounded-full bg-surface-subtle border border-border flex items-center justify-center text-text-main flex-shrink-0">
                <Clock className="w-4 h-4 text-sage" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-sm">Open Daily · Closes 8:00 PM</p>
                <p className="text-xs text-text-muted">Munnar–Kumily Highway (Chelimada)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
