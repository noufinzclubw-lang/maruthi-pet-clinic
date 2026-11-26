"use client";

import React from "react";
import Link from "next/link";
import { Heart, Instagram, Facebook, Phone, MapPin, Clock, ArrowUp, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border pt-16 pb-12 text-text-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-border">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-sage text-white flex items-center justify-center">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <span className="font-serif text-2xl font-semibold text-text-main">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-sm text-text-muted leading-relaxed max-w-sm">
              &ldquo;{SITE_CONFIG.tagline}&rdquo; Compassionate, patient-first veterinary healthcare and authentic pet supplies in Kumily (Thekkady), Kerala.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Maruthi Pet Clinic on Instagram"
                className="w-9 h-9 rounded-lg bg-white border border-border hover:border-sage flex items-center justify-center text-text-main hover:text-sage transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Maruthi Pet Clinic on Facebook"
                className="w-9 h-9 rounded-lg bg-white border border-border hover:border-sage flex items-center justify-center text-text-main hover:text-sage transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Maruthi Pet Clinic on WhatsApp"
                className="w-9 h-9 rounded-lg bg-white border border-border hover:border-sage flex items-center justify-center text-text-main hover:text-sage transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
            <p className="text-xs text-text-muted">
              Instagram: <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-sage underline">{SITE_CONFIG.social.instagramHandle}</a>
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-main">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#hero" className="hover:text-sage transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Veterinary Services
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-sage transition-colors">
                  Pet Store Catalogue
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-sage transition-colors">
                  Doctors & About Us
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-sage transition-colors">
                  Client Reviews (5.0★)
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-sage transition-colors">
                  Location & Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Services List */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-main">
              Clinical Services
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Routine Health Check-ups
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Core Puppy & Cat Vaccinations
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Elective & Minor Surgeries
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Tick, Flea & Parasite Control
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Diagnostic Screening & Cytology
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-sage transition-colors">
                  Diet & Nutrition Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Visit & Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-main">
              Clinic Location
            </h4>
            <div className="space-y-2.5 text-xs text-text-body">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.contact.address.full}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-sage flex-shrink-0" />
                <span>{SITE_CONFIG.hours.timing} (Open Daily)</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sage flex-shrink-0" />
                <a href={`tel:${SITE_CONFIG.contact.phone}`} className="hover:text-sage font-medium">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="pt-2">
              <a
                href={SITE_CONFIG.contact.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-sage font-semibold hover:underline"
              >
                <span>View on Google Business Profile</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {currentYear} Maruthi Pet Clinic. All rights reserved. Kumily, Thekkady, Kerala.</p>

          <div className="flex items-center gap-6">
            <span>Attending Doctors: Dr. Kamesh Kannan & Dr. Neema Cherian</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-text-main transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
