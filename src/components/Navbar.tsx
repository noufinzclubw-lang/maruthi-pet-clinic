"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X, Phone, MessageCircle, Heart, ChevronRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { SITE_CONFIG } from "@/data/site-config";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, openCart } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/#hero" },
    { label: "Services", href: "/#services" },
    { label: "Shop", href: "/shop" },
    { label: "About", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/#contact" },
  ];

  const whatsappDirectUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hi Maruthi Pet Clinic, I'd like to book an appointment."
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 bg-white/95 backdrop-blur-md ${
          isScrolled ? "border-b border-border shadow-subtle py-3" : "border-b border-border-subtle py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sage rounded-lg"
            >
              <div className="w-10 h-10 rounded-xl bg-sage-50 border border-sage-200 flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-colors duration-200">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl sm:text-2xl font-semibold text-text-main leading-tight tracking-tight">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-text-muted font-medium">
                  {SITE_CONFIG.tagline} · Kumily
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-150 relative py-1 hover:text-sage ${
                      isActive ? "text-sage font-semibold" : "text-text-main"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA & Actions */}
            <div className="hidden sm:flex items-center gap-4">
              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={openCart}
                aria-label={`Shopping Cart with ${totalItems} items`}
                className="relative p-2.5 rounded-lg border border-border hover:border-sage-300 hover:bg-surface text-text-main transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-sage text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>

              {/* Book on WhatsApp CTA */}
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-btn bg-sage hover:bg-sage-700 text-white text-sm font-medium transition-all duration-150 shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>
            </div>

            {/* Mobile Actions: Cart + Hamburger */}
            <div className="flex items-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={openCart}
                aria-label={`Shopping Cart with ${totalItems} items`}
                className="relative p-2 rounded-lg border border-border text-text-main"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-sage text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileMenuOpen}
                className="p-2 rounded-lg border border-border text-text-main hover:bg-surface"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-border shadow-dropdown px-4 pt-4 pb-6 transition-all duration-200">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium text-text-main hover:bg-surface transition-colors"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-text-muted" />
                </Link>
              ))}
            </nav>

            <div className="mt-5 pt-5 border-t border-border flex flex-col gap-3">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-btn bg-sage text-white font-medium text-sm shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.contact.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-btn border border-border bg-surface text-text-main font-medium text-sm hover:bg-surface-subtle"
              >
                <Phone className="w-4 h-4 text-sage" />
                <span>Call {SITE_CONFIG.contact.phoneDisplay}</span>
              </a>

              <p className="text-center text-xs text-text-muted mt-2">
                Open Daily · 9:00 AM – 8:00 PM · Kumily
              </p>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
