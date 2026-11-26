"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { X, Trash2, Plus, Minus, MessageCircle, ShoppingBag, MapPin, Store, AlertCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalItems,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    deliveryType,
    setDeliveryType,
    deliveryAddress,
    setDeliveryAddress,
    notes,
    setNotes,
    generateWhatsAppOrderUrl,
  } = useCart();

  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isCartOpen) {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCartOpen, closeCart]);

  // Lock body scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        ref={drawerRef}
        className="fixed inset-y-0 right-0 max-w-full flex pl-10"
      >
        <div className="w-screen max-w-md bg-white border-l border-border shadow-dropdown flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center justify-between bg-surface">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-sage" />
              <h2 id="cart-title" className="font-serif text-xl font-medium text-text-main">
                Your Pet Supplies Cart
              </h2>
              <span className="text-xs bg-sage-50 text-sage border border-sage-200 px-2 py-0.5 rounded-full font-medium">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </span>
            </div>

            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart drawer"
              className="p-1.5 rounded-lg text-text-muted hover:text-text-main hover:bg-white border border-transparent hover:border-border transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content: Scrollable */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center mx-auto text-text-muted mb-4">
                  <ShoppingBag className="w-8 h-8 stroke-[1.2]" />
                </div>
                <h3 className="font-serif text-lg font-medium text-text-main mb-2">
                  Your cart is empty
                </h3>
                <p className="text-sm text-text-body mb-6 max-w-xs mx-auto">
                  Add dog food, pet travel bags, grooming essentials, or supplements to order via WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={closeCart}
                  className="px-5 py-2.5 rounded-btn bg-sage text-white text-sm font-medium hover:bg-sage-700 transition-colors"
                >
                  Browse Pet Supplies
                </button>
              </div>
            ) : (
              <>
                {/* Notice banner */}
                <div className="bg-sage-50/70 border border-sage-200/80 rounded-xl p-3 text-xs text-sage-800 flex items-start gap-2.5">
                  <Store className="w-4 h-4 text-sage mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-sage-900">Free pickup at clinic</span> or delivery in Kumily & nearby areas (charges confirmed on WhatsApp).
                  </div>
                </div>

                {/* Line items list */}
                <div className="divide-y divide-border">
                  {items.map((item) => (
                    <div key={item.variantId} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                      {/* Product image */}
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-border bg-surface flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-sage">
                                {item.brand}
                              </p>
                              <h4 className="text-sm font-medium text-text-main line-clamp-1">
                                {item.name}
                              </h4>
                              <p className="text-xs text-text-muted mt-0.5">
                                Variant: {item.variantName}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.variantId)}
                              aria-label={`Remove ${item.name}`}
                              className="text-text-muted hover:text-red-600 transition-colors p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Quantity and Price */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-border rounded-lg bg-surface">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="p-1 text-text-main hover:bg-white rounded-l-lg transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-text-main">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="p-1 text-text-main hover:bg-white rounded-r-lg transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-text-main">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-[11px] text-text-muted">
                                ₹{item.price.toLocaleString("en-IN")} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Checkout Details (Pre-WhatsApp) */}
                <div className="pt-4 border-t border-border space-y-4">
                  <h4 className="text-xs uppercase font-semibold tracking-wider text-text-muted">
                    Order Details (Prefills WhatsApp)
                  </h4>

                  {/* Delivery vs Pickup Radio */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryType("pickup")}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-lg border text-xs font-medium transition-all ${
                        deliveryType === "pickup"
                          ? "border-sage bg-sage-50 text-sage"
                          : "border-border bg-white text-text-body hover:bg-surface"
                      }`}
                    >
                      <Store className="w-3.5 h-3.5" />
                      <span>Clinic Pickup (Free)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryType("delivery")}
                      className={`flex items-center justify-center gap-2 p-2.5 rounded-lg border text-xs font-medium transition-all ${
                        deliveryType === "delivery"
                          ? "border-sage bg-sage-50 text-sage"
                          : "border-border bg-white text-text-body hover:bg-surface"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Home Delivery</span>
                    </button>
                  </div>

                  {/* Name */}
                  <div>
                    <label htmlFor="cart-name" className="block text-xs font-medium text-text-main mb-1">
                      Your Name
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      placeholder="e.g. Anandhu K"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none bg-surface"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="cart-phone" className="block text-xs font-medium text-text-main mb-1">
                      Phone Number
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      placeholder="e.g. 98470 12345"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none bg-surface"
                    />
                  </div>

                  {/* Address if delivery selected */}
                  {deliveryType === "delivery" && (
                    <div>
                      <label htmlFor="cart-address" className="block text-xs font-medium text-text-main mb-1">
                        Delivery Address in Kumily / Nearby
                      </label>
                      <textarea
                        id="cart-address"
                        rows={2}
                        placeholder="House / Estate name, landmark, Kumily..."
                        value={deliveryAddress}
                        onChange={(e) => setDeliveryAddress(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-lg border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none bg-surface resize-none"
                      />
                    </div>
                  )}

                  {/* Notes */}
                  <div>
                    <label htmlFor="cart-notes" className="block text-xs font-medium text-text-main mb-1">
                      Notes / Pet details (optional)
                    </label>
                    <input
                      id="cart-notes"
                      type="text"
                      placeholder="e.g. Please bring adult formula"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none bg-surface"
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Footer: Subtotal and WhatsApp Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-border bg-surface space-y-4">
              <div className="flex items-center justify-between text-base">
                <span className="font-medium text-text-body">Estimated Subtotal</span>
                <span className="font-serif text-2xl font-semibold text-text-main">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="space-y-2">
                <a
                  href={generateWhatsAppOrderUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-btn bg-sage hover:bg-sage-700 text-white font-medium text-sm shadow-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Order via WhatsApp</span>
                </a>

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-text-muted hover:text-red-600 transition-colors"
                  >
                    Clear cart
                  </button>
                  <span className="text-[11px] text-text-muted">
                    No payment gateway required
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
