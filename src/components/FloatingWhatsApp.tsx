"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  const defaultMsg = "Hi Maruthi Pet Clinic, I'd like to make an enquiry.";
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(defaultMsg)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Tooltip on hover/focus */}
      {showTooltip && (
        <div
          role="tooltip"
          className="hidden sm:block bg-text-main text-white text-xs px-3 py-1.5 rounded-lg shadow-dropdown whitespace-nowrap animate-fadeUp"
        >
          Chat with Maruthi Pet Clinic
          <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 bg-text-main rotate-45" />
        </div>
      )}

      {/* Floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Maruthi Pet Clinic on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 rounded-full bg-sage hover:bg-sage-700 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-200 animate-pulse-once focus:outline-none focus-visible:ring-4 focus-visible:ring-sage/40"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
      </a>
    </div>
  );
}
