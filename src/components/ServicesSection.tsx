"use client";

import React from "react";
import {
  Stethoscope,
  Syringe,
  Activity,
  Sparkles,
  Microscope,
  ShieldCheck,
  Scissors,
  Apple,
  HeartPulse,
  Compass,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { ServiceItem } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Stethoscope,
  Syringe,
  Activity,
  Sparkles,
  Microscope,
  ShieldCheck,
  Scissors,
  Apple,
  HeartPulse,
  Compass,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleEnquire = (service: ServiceItem, e: React.MouseEvent) => {
    e.preventDefault();
    if (onSelectService) {
      onSelectService(service.title);
    }
    // Set service in form input via custom event or URL hash
    const serviceSelect = document.getElementById("enquiry-service") as HTMLSelectElement | null;
    if (serviceSelect) {
      serviceSelect.value = service.title;
    }
    const enquirySection = document.getElementById("enquiry");
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
            Comprehensive Veterinary Care
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-4">
            Professional Medical & Wellness Services
          </h2>
          <p className="text-base sm:text-lg text-text-body leading-relaxed">
            From routine kitten and puppy vaccinations to surgical intervention and geriatric diagnostics, our clinic offers gentle, thorough medical attention for every stage of your pet’s life.
          </p>
        </div>

        {/* 3 Columns Desktop / 1 Column Mobile Minimal Icon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName] || Stethoscope;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between bg-surface hover:bg-white p-7 sm:p-8 rounded-card border border-border hover:border-sage-300 transition-all duration-200 hover:shadow-card"
              >
                <div>
                  {/* Thin line icon container */}
                  <div className="w-12 h-12 rounded-xl bg-white border border-border group-hover:border-sage-200 group-hover:bg-sage-50 flex items-center justify-center text-sage transition-colors duration-200 mb-6">
                    <Icon className="w-6 h-6 stroke-[1.5]" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-text-main mb-2.5">
                    {service.title}
                  </h3>

                  {/* One-line description */}
                  <p className="text-sm text-text-body leading-relaxed mb-5">
                    {service.shortDescription}
                  </p>

                  {/* Key feature bullet points */}
                  <ul className="space-y-1.5 mb-6 pt-3 border-t border-border-subtle">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-text-muted">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sage flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Enquire link that pre-fills form */}
                <div className="pt-2">
                  <a
                    href="#enquiry"
                    onClick={(e) => handleEnquire(service, e)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-sage hover:text-sage-700 transition-colors group-hover:translate-x-0.5 duration-150"
                  >
                    <span>Enquire for {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Emergency Callout Card */}
        <div className="mt-12 bg-sage-50 border border-sage-200 rounded-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-text-main mb-1">
              Pet Emergency or Urgent Medical Concern?
            </h3>
            <p className="text-sm text-text-body">
              For acute distress, trauma, or urgent poisoning cases in Kumily, contact our attending veterinarians immediately during clinic hours (Open daily till 8 PM).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="tel:+919447312345"
              className="px-5 py-2.5 rounded-btn bg-sage text-white text-sm font-medium hover:bg-sage-700 transition-colors shadow-sm"
            >
              Call Clinic Now
            </a>
            <a
              href={`https://wa.me/919447312345?text=${encodeURIComponent(
                "URGENT: I need emergency veterinary care for my pet in Kumily."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-btn border border-sage-300 bg-white text-sage text-sm font-medium hover:bg-sage-50 transition-colors"
            >
              WhatsApp Emergency
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
