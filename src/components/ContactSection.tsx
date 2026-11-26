"use client";

import React from "react";
import { MapPin, Phone, Clock, MessageCircle, Navigation, ExternalLink, Mail, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function ContactSection() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    SITE_CONFIG.contact.address.full
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
            Location & Access
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-4">
            Visit Us on Munnar–Kumily Highway
          </h2>
          <p className="text-base sm:text-lg text-text-body leading-relaxed">
            Conveniently located at 1st Mile, Chelimada, just near Caritas Speciality Medical Centre. Ample customer parking is available for pets of all sizes.
          </p>
        </div>

        {/* 2-Column Grid: Left Map, Right Clinic Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Embedded Google Map */}
          <div className="lg:col-span-7 bg-surface rounded-card border border-border overflow-hidden min-h-[380px] sm:min-h-[460px] flex flex-col justify-between">
            <div className="relative w-full h-[320px] sm:h-[380px] bg-border-subtle">
              <iframe
                title="Maruthi Pet Clinic Location Map"
                src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            {/* Map footer action bar */}
            <div className="p-4 sm:p-5 bg-white border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-text-main">
                  {SITE_CONFIG.contact.address.street}
                </p>
                <p className="text-xs text-text-muted">
                  {SITE_CONFIG.contact.address.locality}, Kerala {SITE_CONFIG.contact.address.pincode}
                </p>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-sage text-white text-xs font-semibold hover:bg-sage-700 transition-colors shadow-sm flex-shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Driving Directions</span>
              </a>
            </div>
          </div>

          {/* Right Info Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            {/* Address Card */}
            <div className="bg-surface rounded-card p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-sage mb-1">
                    Clinic Address
                  </h3>
                  <p className="text-sm font-semibold text-text-main mb-1">
                    {SITE_CONFIG.contact.address.landmark}
                  </p>
                  <p className="text-xs text-text-body leading-relaxed">
                    {SITE_CONFIG.contact.address.street}, {SITE_CONFIG.contact.address.locality}, {SITE_CONFIG.contact.address.district}, Kerala {SITE_CONFIG.contact.address.pincode}
                  </p>
                </div>
              </div>
            </div>

            {/* Timings Card */}
            <div className="bg-surface rounded-card p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-sage mb-1">
                    Operating Hours
                  </h3>
                  <p className="text-sm font-semibold text-text-main mb-1">
                    {SITE_CONFIG.hours.days}
                  </p>
                  <p className="text-xs text-text-body mb-2">
                    {SITE_CONFIG.hours.timing} ({SITE_CONFIG.hours.closesAt})
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-medium">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Open 7 days a week
                  </span>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Quick Connect */}
            <div className="bg-surface rounded-card p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-sage mb-1">
                    Direct Contact
                  </h3>
                  <div className="space-y-2 mt-2">
                    <a
                      href={`tel:${SITE_CONFIG.contact.phone}`}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-border text-xs font-semibold text-text-main hover:border-sage transition-colors"
                    >
                      <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
                      <Phone className="w-3.5 h-3.5 text-sage" />
                    </a>

                    <a
                      href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
                        "Hi Maruthi Pet Clinic, I'd like to make an enquiry."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-border text-xs font-semibold text-text-main hover:border-sage transition-colors"
                    >
                      <span>Chat on WhatsApp</span>
                      <MessageCircle className="w-3.5 h-3.5 text-sage" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
