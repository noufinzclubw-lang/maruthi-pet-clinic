import React from "react";
import { SITE_CONFIG } from "@/data/site-config";

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["VeterinaryCare", "LocalBusiness"],
    "@id": `${SITE_CONFIG.seo.url}#veterinary`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.fullDescription,
    url: SITE_CONFIG.seo.url,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    priceRange: "₹₹",
    image: [
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${SITE_CONFIG.contact.address.landmark}, ${SITE_CONFIG.contact.address.street}`,
      addressLocality: "Kumily",
      addressRegion: "Kerala",
      postalCode: "685509",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.contact.geo.latitude,
      longitude: SITE_CONFIG.contact.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: 12,
      bestRating: "5",
      worstRating: "1",
    },
    founder: [
      {
        "@type": "Person",
        name: "Dr. Kamesh Kannan",
        jobTitle: "Senior Veterinary Surgeon",
        honorificSuffix: "BVSc & AH",
      },
      {
        "@type": "Person",
        name: "Dr. Neema Cherian",
        jobTitle: "Veterinary Physician & Specialist",
        honorificSuffix: "MVSc",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Veterinary Healthcare & Pet Supplies",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Routine Veterinary Check-ups",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pet Vaccinations (Rabies, DHPPi, Tricat)",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Veterinary Surgery & Wound Care",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pet Food & Supplies Retail (Pedigree, Carriers)",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
