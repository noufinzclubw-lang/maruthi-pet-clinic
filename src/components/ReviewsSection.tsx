"use client";

import React from "react";
import { Star, ExternalLink, Quote, CheckCircle2 } from "lucide-react";
import { REVIEWS, REVIEW_STATS } from "@/data/reviews";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-24 lg:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
              Client Feedback & Social Proof
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-3">
              Trusted by Pet Parents in Kumily
            </h2>
            <p className="text-base text-text-body">
              Real reviews from community pet owners who bring their dogs, cats, and puppies to Dr. Kamesh Kannan and Dr. Neema Cherian.
            </p>
          </div>

          {/* Social Proof Badges */}
          <div className="flex items-center gap-3">
            {/* Google Rating Badge */}
            <div className="bg-white p-3.5 rounded-xl border border-border shadow-subtle flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 font-bold text-sm">
                G
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-text-main text-sm">5.0</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-text-muted">12 Google Reviews</p>
              </div>
            </div>

            {/* Justdial Rating Badge */}
            <div className="bg-white p-3.5 rounded-xl border border-border shadow-subtle flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-orange-600 font-bold text-sm">
                JD
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-text-main text-sm">4.8</span>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-text-muted">Justdial Rating</p>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className={`bg-white rounded-card p-6 sm:p-7 border flex flex-col justify-between transition-all duration-200 hover:shadow-card ${
                review.highlight ? "border-sage-300 ring-1 ring-sage/20" : "border-border"
              }`}
            >
              <div>
                {/* Rating stars & verified tag */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-sage font-semibold bg-sage-50 px-2 py-0.5 rounded-full border border-sage-200">
                    {review.source}
                  </span>
                </div>

                {/* Review Quote */}
                <div className="relative mb-6">
                  <Quote className="w-5 h-5 text-sage-200 mb-2 stroke-[1.5]" />
                  <p className="text-sm text-text-main italic leading-relaxed font-normal">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-text-main">
                    {review.author}
                  </h4>
                  <p className="text-[11px] text-text-muted flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>{review.relativeTime}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Read All on Google Link */}
        <div className="mt-10 text-center">
          <a
            href={REVIEW_STATS.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-btn border border-border bg-white hover:bg-surface text-text-main text-xs font-semibold uppercase tracking-wider transition-colors shadow-subtle"
          >
            <span>Read all reviews on Google Business Profile</span>
            <ExternalLink className="w-3.5 h-3.5 text-sage" />
          </a>
        </div>
      </div>
    </section>
  );
}
