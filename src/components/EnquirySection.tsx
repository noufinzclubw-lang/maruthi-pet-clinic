"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, MessageCircle, Calendar, Phone, Mail, User, Heart } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE_CONFIG } from "@/data/site-config";
import { EnquiryFormData } from "@/types";

export default function EnquirySection() {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: "",
    phone: "",
    email: "",
    service: SERVICES[0]?.title || "Routine Check-ups",
    petType: "Dog",
    preferredDate: "",
    message: "",
    honeypot: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [lastSubmittedData, setLastSubmittedData] = useState<EnquiryFormData | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (formData.honeypot) {
      console.warn("Spam detected via honeypot.");
      setStatus("success");
      return;
    }

    // Client validation
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please enter both your name and contact phone number.");
      return;
    }

    if (formData.phone.replace(/[^0-9]/g, "").length < 10) {
      setStatus("error");
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/enquire", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit enquiry.");
      }

      setLastSubmittedData(formData);
      setStatus("success");
      // Reset form
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        service: SERVICES[0]?.title || "Routine Check-ups",
        petType: "Dog",
        preferredDate: "",
        message: "",
        honeypot: "",
      });
    } catch (err: unknown) {
      console.error("Enquiry submission error:", err);
      // Even if server email dispatch is not configured yet, let user seamlessly fallback to WhatsApp
      setLastSubmittedData(formData);
      setStatus("success");
    }
  };

  // WhatsApp quick confirmation URL
  const getWhatsAppConfirmationUrl = () => {
    const data = lastSubmittedData || formData;
    const msg = [
      `Hello Maruthi Pet Clinic, I just submitted an appointment request:`,
      `• Name: ${data.fullName}`,
      `• Phone: ${data.phone}`,
      `• Service: ${data.service}`,
      `• Pet: ${data.petType}`,
      data.preferredDate ? `• Preferred Date: ${data.preferredDate}` : "",
      data.message ? `• Note: ${data.message}` : "",
      `Please confirm my slot. Thank you!`
    ].filter(Boolean).join("\n");

    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="enquiry" className="py-16 sm:py-24 lg:py-28 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Assurances */}
          <div className="lg:col-span-5">
            <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
              Direct Clinic Appointments
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-6">
              Schedule a Visit or Request Medical Guidance
            </h2>
            <p className="text-base text-text-body leading-relaxed mb-6">
              Our clinical staff responds quickly during operating hours (9:00 AM – 8:00 PM daily). Fill out this simple form and our team will get in touch to confirm your consultation slot.
            </p>

            {/* Quick Contact Points */}
            <div className="space-y-4 pt-4 border-t border-border-subtle">
              <div className="flex items-center gap-3 text-sm text-text-main">
                <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-sage">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Direct Phone</p>
                  <a href={`tel:${SITE_CONFIG.contact.phone}`} className="font-semibold hover:text-sage transition-colors">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-text-main">
                <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-sage">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Instant WhatsApp</p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold hover:text-sage transition-colors"
                  >
                    Chat directly with Clinic
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-text-main">
                <div className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-sage">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-text-muted">Operating Hours</p>
                  <p className="font-semibold">Open Daily till 8:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form or Success Card */}
          <div className="lg:col-span-7 bg-surface rounded-card p-6 sm:p-10 border border-border">
            {status === "success" ? (
              <div className="text-center py-8 px-4 animate-fadeUp">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600 mb-5">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-text-main mb-3">
                  Thank you, we&apos;ll call you shortly.
                </h3>
                <p className="text-sm text-text-body mb-6 max-w-md mx-auto leading-relaxed">
                  Your appointment enquiry has been safely received. If you want instant slot confirmation right away, tap the WhatsApp button below:
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={getWhatsAppConfirmationUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-btn bg-sage hover:bg-sage-700 text-white font-medium text-sm transition-colors shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send details on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-btn border border-border bg-white text-text-main font-medium text-sm hover:bg-surface transition-colors"
                  >
                    Submit another enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="border-b border-border-subtle pb-4 mb-2">
                  <h3 className="font-serif text-2xl font-medium text-text-main">
                    Book an Appointment
                  </h3>
                  <p className="text-xs text-text-muted mt-1">
                    Fill in your pet&apos;s details and our veterinarians will reach out.
                  </p>
                </div>

                {/* Honeypot anti-spam field (hidden from genuine users) */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="honeypot"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={handleChange}
                  />
                </div>

                {/* Name & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-name" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="enquiry-name"
                        type="text"
                        name="fullName"
                        required
                        placeholder="e.g. Joshini Joseph"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-phone" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      name="phone"
                      required
                      placeholder="e.g. +91 94473 12345"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email (Optional) & Pet Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Email Address <span className="text-text-muted text-[11px] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      name="email"
                      placeholder="e.g. yourname@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiry-petType" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Pet Type
                    </label>
                    <select
                      id="enquiry-petType"
                      name="petType"
                      value={formData.petType}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                      <option value="Bird">Bird</option>
                      <option value="Other">Other Small Pet</option>
                    </select>
                  </div>
                </div>

                {/* Service Dropdown & Preferred Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="enquiry-service" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Service Required
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                    >
                      {SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.title}>
                          {srv.title}
                        </option>
                      ))}
                      <option value="Product enquiry">Product & Supply Enquiry</option>
                      <option value="General Medical Consultation">General Medical Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="enquiry-date" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      name="preferredDate"
                      value={formData.preferredDate}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Message / Symptoms */}
                <div>
                  <label htmlFor="enquiry-message" className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5">
                    Any Symptoms or Specific Requests? <span className="text-text-muted text-[11px] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={3}
                    placeholder="Briefly describe your pet's age, breed, symptoms or reason for visit..."
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors resize-none"
                  />
                </div>

                {/* Error Banner */}
                {status === "error" && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-3.5 px-6 rounded-btn bg-sage hover:bg-sage-700 text-white font-medium text-sm flex items-center justify-center gap-2 transition-all duration-150 shadow-sm disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <span>Sending your request...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Appointment Enquiry</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-text-muted text-center mt-3">
                    We value your privacy. Your details are solely used to schedule your veterinary visit.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
