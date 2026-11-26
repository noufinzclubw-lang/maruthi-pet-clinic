"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  MessageCircle,
  MapPin,
  Pause,
  Play,
  Star,
  Shield,
  Clock,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Video,
  X,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

interface SlideData {
  id: string;
  number: string;
  tag: string;
  titlePrefix: string;
  titleItalic: string;
  description: string;
  image: string;
  imageAlt: string;
}

const FULL_VIEW_SLIDES: SlideData[] = [
  {
    id: "slide-1",
    number: "01",
    tag: "COMPASSIONATE CARE · CLOSE TO HOME",
    titlePrefix: "Compassionate Care for Your ",
    titleItalic: "Furry Family.",
    description: "Expert veterinary medicine, gentle clinical handling, and genuine pet supplies on Munnar–Kumily Highway. Led by Dr. Kamesh Kannan (BVSc) & Dr. Neema Cherian (MVSc).",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Veterinarian gently examining a happy Golden Retriever at Maruthi Pet Clinic Kumily",
  },
  {
    id: "slide-2",
    number: "02",
    tag: "PET STORE & PHARMACY",
    titlePrefix: "Authentic Nutrition & Quality ",
    titleItalic: "Pet Supplies.",
    description: "Pedigree dog food, travel crates, ergonomic breathable carriers, calcium supplements, and parasite protection spot-ons available for in-clinic pickup or Kumily home delivery.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Authentic pet food and veterinary accessories at Maruthi Pet Clinic",
  },
  {
    id: "slide-3",
    number: "03",
    tag: "MEDICATED GROOMING & WELLNESS",
    titlePrefix: "Gentle Hygiene & Tick ",
    titleItalic: "Defense Care.",
    description: "Stress-minimized medicated baths, nail trimming, ear cleansing, and specialized dermatology management tailored for the humid climate of Kumily and Thekkady.",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Gentle pet grooming and coat care at Maruthi Pet Clinic",
  },
  {
    id: "slide-4",
    number: "04",
    tag: "SURGERY & DIAGNOSTICS",
    titlePrefix: "Advanced Diagnostics & Urgent ",
    titleItalic: "Trauma Care.",
    description: "Equipped for routine immunizations, rapid diagnostic cytologies, elective neutering/spaying, and acute emergencies. Open daily until 8:00 PM.",
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=2400&q=85",
    imageAlt: "Clinical examination and surgery care in Kumily Kerala",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"slider" | "video">("slider");
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Auto-advance slider every 6 seconds unless paused
  useEffect(() => {
    if (isPaused || viewMode === "video") return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % FULL_VIEW_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, viewMode]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % FULL_VIEW_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + FULL_VIEW_SLIDES.length) % FULL_VIEW_SLIDES.length);
  };

  const active = FULL_VIEW_SLIDES[currentSlide];

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maruthi Pet Clinic, I'd like to book an appointment or place an order."
  )}`;

  return (
    <section
      id="hero"
      className="relative bg-[#111111] overflow-hidden"
      aria-label="Welcome to Maruthi Pet Clinic"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* FULL VIEW BACKGROUND (Slider or Video) */}
      <div className="relative min-h-[640px] sm:min-h-[720px] lg:min-h-[820px] flex items-center">
        {/* VIEW 1: Full-view Slider of High-Quality Images */}
        {viewMode === "slider" ? (
          <div className="absolute inset-0 z-0">
            {FULL_VIEW_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.imageAlt}
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  className={`object-cover object-center transition-transform duration-[6000ms] ease-out ${
                    idx === currentSlide ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
            ))}
          </div>
        ) : (
          /* VIEW 2: Ambient Looping Background Video */
          <div className="absolute inset-0 z-0 overflow-hidden bg-black">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              poster="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=2400&q=85"
              className="w-full h-full object-cover"
            >
              <source
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                type="video/mp4"
              />
            </video>
            {/* Audio Toggle */}
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="absolute top-6 right-6 z-30 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/70 backdrop-blur-md transition-colors"
              aria-label={isMuted ? "Unmute video" : "Mute video"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        )}

        {/* Sophisticated High-Legibility White / Frosted Gradient Overlays */}
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/95 to-white/30 sm:to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-white via-transparent to-black/20" />

        {/* Mode Switcher Pill (Slider vs Video) */}
        <div className="absolute top-6 right-6 z-20 hidden sm:flex items-center gap-1 bg-white/90 backdrop-blur-md p-1 rounded-full border border-border shadow-subtle">
          <button
            type="button"
            onClick={() => setViewMode("slider")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "slider"
                ? "bg-sage text-white shadow-xs"
                : "text-text-muted hover:text-text-main"
            }`}
          >
            Full-View Slider
          </button>
          <button
            type="button"
            onClick={() => setViewMode("video")}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              viewMode === "video"
                ? "bg-sage text-white shadow-xs"
                : "text-text-muted hover:text-text-main"
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Clinic Video</span>
          </button>
        </div>

        {/* Main Floating Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-2xl bg-white/85 sm:bg-white/90 backdrop-blur-md sm:backdrop-blur-lg p-6 sm:p-10 lg:p-12 rounded-3xl border border-white/80 shadow-dropdown">
            {/* Top Accent Tag */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-8 h-[2px] bg-sage inline-block rounded-full flex-shrink-0" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-sage">
                {active.tag}
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="font-serif text-[2.5rem] sm:text-[3.5rem] lg:text-[4.2rem] font-medium text-text-main leading-[1.12] tracking-tight mb-4">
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

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-text-body font-normal leading-relaxed mb-8 max-w-xl">
              {active.description}
            </p>

            {/* Two Main Action Buttons + Video Preview */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-6">
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-sage hover:bg-sage-700 text-white font-medium text-sm transition-all shadow-sm group"
              >
                <span>Book an Appointment</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-border bg-white hover:bg-surface text-text-main font-medium text-sm transition-all shadow-subtle"
              >
                <MessageCircle className="w-4 h-4 text-sage" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-full text-text-main hover:text-sage text-xs font-semibold transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>Watch Tour</span>
              </button>
            </div>

            {/* Location & Opening Hours Note */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                <span>Munnar–Kumily Highway, Chelimada, Kumily</span>
              </div>
              <span>·</span>
              <div className="flex items-center gap-1.5 font-medium text-text-main">
                <Clock className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                <span>Open Daily till 8:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls (Bottom Floating Strip) */}
        <div className="absolute bottom-6 right-6 z-20 hidden md:flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-border shadow-card">
          {/* Slide previews */}
          <div className="flex items-center gap-2">
            {FULL_VIEW_SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(i)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all ${
                  i === currentSlide
                    ? "bg-sage text-white shadow-xs"
                    : "text-text-muted hover:text-text-main hover:bg-surface"
                }`}
              >
                <span>{slide.number}</span>
                <span className="hidden xl:inline text-[11px] font-normal">{slide.tag.split("·")[0]}</span>
              </button>
            ))}
          </div>

          <div className="h-4 w-[1px] bg-border" />

          {/* Prev / Next & Pause */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous slide"
              className="p-1.5 rounded-full text-text-main hover:bg-surface transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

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
              className="p-1.5 rounded-full text-text-muted hover:text-text-main hover:bg-surface transition-colors"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Trust Strip Below Hero */}
      <div className="bg-surface border-t border-border py-4 sm:py-5 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-border">
            {/* Google Rating */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-4">
              <div className="w-9 h-9 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 flex-shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="font-semibold text-text-main text-sm">⭐ 5.0 Google Rating</span>
                  <span className="text-xs text-text-muted">(12 reviews)</span>
                </div>
                <p className="text-xs text-text-muted">Top reviewed veterinary clinic in Kumily</p>
              </div>
            </div>

            {/* Qualified Vets */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-6">
              <div className="w-9 h-9 rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage flex-shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-sm">2 Qualified Veterinarians</p>
                <p className="text-xs text-text-muted">Dr. Kamesh Kannan (BVSc) & Dr. Neema Cherian (MVSc)</p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="flex items-center justify-center sm:justify-start gap-3 py-1.5 sm:py-0 sm:px-6">
              <div className="w-9 h-9 rounded-full bg-surface-subtle border border-border flex items-center justify-center text-text-main flex-shrink-0">
                <Clock className="w-4 h-4 text-sage" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-text-main text-sm">Open Daily · Closes 8:00 PM</p>
                <p className="text-xs text-text-muted">Munnar–Kumily Highway, Chelimada</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Video Tour Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeUp"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {/* Modal Header */}
            <div className="p-4 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-sage-300" />
                <span className="font-serif text-lg font-medium">
                  Maruthi Pet Clinic & Store Tour
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="p-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <video
                controls
                autoPlay
                className="w-full h-full object-cover"
                poster="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1920&q=80"
              >
                <source
                  src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                  type="video/mp4"
                />
                Your browser does not support HTML5 video.
              </video>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-zinc-900 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-400">
              <p>📍 1st Mile, Munnar–Kumily Highway, Chelimada, Kumily, Kerala</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-btn bg-sage text-white font-medium hover:bg-sage-700 transition-colors"
              >
                Book Visit on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
