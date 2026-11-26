"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, MapPin, Pause, Play, Star, Shield, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

interface HeroSlide {
  id: string;
  tagline: string;
  titlePrefix: string;
  titleItalic: string;
  subtext: string;
  image: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    tagline: "COMPASSIONATE CARE. CLOSE TO HOME.",
    titlePrefix: "Compassionate Care for Your ",
    titleItalic: "Furry Family.",
    subtext: "Expert veterinary care and premium pet products in Kumily.",
    image: "/images/hero/hero-dog-vet.png",
    imageAlt: "Veterinarian caring for a happy Golden Retriever at Maruthi Pet Clinic Kumily",
  },
  {
    id: "slide-2",
    tagline: "GENUINE PET SUPPLIES & PHARMACY.",
    titlePrefix: "Authentic Nutrition & Quality ",
    titleItalic: "Pet Essentials.",
    subtext: "Pedigree food, travel carriers, supplements, and prescription medications in stock.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Pet supplies and dog food at Maruthi Pet Clinic Kumily",
  },
  {
    id: "slide-3",
    tagline: "PREVENTIVE HEALTH & HYGIENE.",
    titlePrefix: "Gentle Grooming & Tick ",
    titleItalic: "Defense Plans.",
    subtext: "Medicated baths, vaccinations, and parasite defense tailored for Kerala weather.",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Gentle pet grooming and healthcare in Kumily",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = HERO_SLIDES[currentSlide];

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maruthi Pet Clinic, I'd like to make an enquiry or place an order."
  )}`;

  return (
    <section
      id="hero"
      className="relative bg-white border-b border-border overflow-hidden"
      aria-label="Welcome to Maruthi Pet Clinic"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Canvas Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[500px] sm:min-h-[560px] lg:min-h-[580px] pt-10 sm:pt-14 pb-8 sm:pb-12 gap-8 lg:gap-4">
          {/* Left Column: Typography, Pill Buttons, Location note */}
          <div className="lg:col-span-7 z-10 max-w-2xl py-4 sm:py-6">
            {/* Top Tagline with green horizontal dash */}
            <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
              <span className="w-6 sm:w-8 h-[2px] bg-sage inline-block rounded-full flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                {active.tagline}
              </span>
            </div>

            {/* H1 Heading matching Image 3 design */}
            <h1 className="font-serif text-[2.4rem] sm:text-[3.4rem] lg:text-[4.1rem] font-normal text-text-main leading-[1.12] tracking-tight mb-4 sm:mb-5">
              {currentSlide === 0 ? (
                <>
                  Compassionate Care
                  <br />
                  for Your{" "}
                  <span className="italic font-normal text-sage">
                    Furry Family.
                  </span>
                </>
              ) : (
                <>
                  {active.titlePrefix}
                  <br />
                  <span className="italic font-normal text-sage">
                    {active.titleItalic}
                  </span>
                </>
              )}
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-text-body font-normal leading-relaxed mb-8 max-w-lg">
              {active.subtext}
            </p>

            {/* Two Pill Buttons (rounded-full) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 mb-6">
              {/* Primary Filled Deep Sage Pill */}
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sage hover:bg-sage-700 text-white font-medium text-sm transition-all duration-150 shadow-sm group"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Secondary White Pill with Border */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-border bg-white hover:bg-surface text-text-main font-medium text-sm transition-all duration-150 shadow-subtle"
              >
                <MessageCircle className="w-4 h-4 text-sage" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Location Note Indicator */}
            <div className="flex items-center gap-2 text-xs text-text-muted pt-1">
              <MapPin className="w-3.5 h-3.5 text-sage flex-shrink-0" />
              <span>Kumily, Thekkady · Caring for pets, every day.</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Photo */}
          <div className="lg:col-span-5 relative w-full h-[320px] sm:h-[420px] lg:h-[500px] flex items-center justify-center">
            {/* Visual Container */}
            <div className="relative w-full h-full rounded-2xl lg:rounded-none overflow-hidden flex items-center justify-center">
              {HERO_SLIDES.map((slide, idx) => (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    className="object-contain lg:object-cover object-center lg:object-right"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Subtle blend gradient on the left edge on desktop */}
                  <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent pointer-events-none" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Slide Indicators: active bar + 2 dots + pause icon (exactly as in Image 3) */}
        <div className="flex items-center justify-center gap-2 pb-6 pt-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 ${
                i === currentSlide
                  ? "w-7 h-1.5 rounded-full bg-sage"
                  : "w-1.5 h-1.5 rounded-full bg-border hover:bg-sage-300"
              }`}
            />
          ))}

          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? "Resume slide show" : "Pause slide show"}
            className="p-1 text-text-muted hover:text-text-main transition-colors ml-1"
          >
            {isPaused ? <Play className="w-3 h-3 text-sage" /> : <Pause className="w-3 h-3 text-text-muted" />}
          </button>
        </div>
      </div>

      {/* Trust Strip Below Hero */}
      <div className="bg-surface border-t border-border py-4 sm:py-4.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {/* Google Rating */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-4">
              <div className="w-8 h-8 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 flex-shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-text-main text-xs sm:text-sm">⭐ 5.0 Google Rating</span>
                  <span className="text-[11px] text-text-muted">(12 reviews)</span>
                </div>
                <p className="text-[11px] text-text-muted">Top reviewed pet clinic in Kumily</p>
              </div>
            </div>

            {/* Qualified Vets */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-6">
              <div className="w-8 h-8 rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage flex-shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-xs sm:text-sm">2 Qualified Veterinarians</p>
                <p className="text-[11px] text-text-muted">Dr. Kamesh Kannan & Dr. Neema Cherian</p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-6">
              <div className="w-8 h-8 rounded-full bg-surface-subtle border border-border flex items-center justify-center text-text-main flex-shrink-0">
                <Clock className="w-4 h-4 text-sage" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-xs sm:text-sm">Open Daily · Closes 8:00 PM</p>
                <p className="text-[11px] text-text-muted">Munnar–Kumily Highway (Chelimada)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
