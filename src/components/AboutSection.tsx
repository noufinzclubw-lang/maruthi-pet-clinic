"use client";

import React from "react";
import Image from "next/image";
import { Check, ShieldCheck, HeartHandshake, Award } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header / Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-16 sm:mb-20">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
              About Maruthi Pet Clinic
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-6">
              Compassionate, Patient-Centered Veterinary Care in Kumily
            </h2>
            <div className="space-y-4 text-text-body text-base leading-relaxed">
              <p className="font-medium text-text-main text-lg">
                &ldquo;Whether you have a new puppy or a senior pet, we support you every step of the way.&rdquo;
              </p>
              <p>
                At Maruthi Pet Clinic, we believe that pets are cherished members of the family. Situated on the Munnar–Kumily Highway near Caritas Speciality Medical Centre, our clinic was established to provide reliable, gentle, and transparent veterinary attention to pet parents across Kumily, Thekkady, and surrounding areas of Idukki.
              </p>
              <p>
                We prioritize thorough clinical examinations, clear communication, and sensible preventive medicine. We take time to listen to your concerns, explain diagnosis options clearly, and handle your pets with calmness and care.
              </p>
            </div>

            {/* Core Values / Commitments */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface border border-border">
                <ShieldCheck className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-text-main uppercase tracking-wider">
                    Transparent Care
                  </h4>
                  <p className="text-xs text-text-muted mt-0.5">
                    Clear explanations and honest medical recommendations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface border border-border">
                <HeartHandshake className="w-5 h-5 text-sage mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-semibold text-text-main uppercase tracking-wider">
                    Gentle Handling
                  </h4>
                  <p className="text-xs text-text-muted mt-0.5">
                    Stress-minimized approach for anxious dogs and cats.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clinic Doctors Showcase */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {SITE_CONFIG.doctors.map((doctor, idx) => (
              <div
                key={doctor.name}
                className="bg-surface rounded-card border border-border hover:border-sage-300 transition-all duration-200 overflow-hidden flex flex-col justify-between"
              >
                {/* Doctor Portrait */}
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full bg-surface-subtle overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 350px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full border border-border text-xs font-semibold text-sage shadow-sm">
                    {doctor.degrees}
                  </div>
                </div>

                {/* Doctor Bio */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-text-main mb-1">
                      {doctor.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-sage mb-3">
                      {doctor.role}
                    </p>
                    <p className="text-sm text-text-body leading-relaxed mb-4">
                      {doctor.bio}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-text-muted mb-2">
                      Clinical Focus:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {doctor.specialties.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[11px] bg-white border border-border px-2.5 py-1 rounded-md text-text-main"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Local Community Credential Bar */}
        <div className="bg-surface rounded-card p-6 sm:p-8 border border-border grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-sage mb-1">
              {SITE_CONFIG.stats.googleRating} ★
            </p>
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">
              Google Customer Rating
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-text-main mb-1">
              {SITE_CONFIG.stats.qualifiedDoctors} Vets
            </p>
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">
              BVSc & MVSc Doctors
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-sage mb-1">
              7 Days
            </p>
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">
              Open Daily till 8 PM
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-text-main mb-1">
              100%
            </p>
            <p className="text-xs text-text-muted font-medium uppercase tracking-wider">
              Genuine Medications
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
