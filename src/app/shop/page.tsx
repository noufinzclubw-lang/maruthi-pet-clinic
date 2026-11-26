"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  Search,
  ShoppingBag,
  Filter,
  Store,
  MapPin,
  Check,
  Plus,
  Minus,
  MessageCircle,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CartDrawer from "@/components/CartDrawer";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import productsData from "@/data/products.json";
import { SITE_CONFIG } from "@/data/site-config";

const CATEGORIES = [
  "All Products",
  "Food",
  "Bags & Carriers",
  "Health & Supplements",
  "Grooming",
  "Accessories",
] as const;

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");
  const [searchQuery, setSearchQuery] = useState("");
  const { addItem, openCart } = useCart();
  const products: Product[] = productsData as Product[];

  // Variant & Qty state per product
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    products.forEach((p) => {
      if (p.variants && p.variants.length > 0) {
        initial[p.id] = p.variants[0].id;
      }
    });
    return initial;
  });

  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    products.forEach((p) => {
      initial[p.id] = 1;
    });
    return initial;
  });

  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleVariantChange = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      return { ...prev, [productId]: Math.max(1, current + delta) };
    });
  };

  const handleAddToCart = (product: Product) => {
    const currentVariantId = selectedVariants[product.id] || product.variants[0]?.id;
    const variant = product.variants.find((v) => v.id === currentVariantId) || product.variants[0];
    const qty = quantities[product.id] || 1;

    if (!variant) return;

    addItem(
      {
        productId: product.id,
        variantId: variant.id,
        name: product.name,
        brand: product.brand,
        variantName: variant.name,
        price: variant.price,
        image: product.image,
      },
      qty
    );

    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  // Filter & Search
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "All Products" || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <CartDrawer />
      <FloatingWhatsApp />

      <main className="flex-1">
        {/* Breadcrumb & Header */}
        <div className="bg-surface border-b border-border py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
              <Link href="/" className="hover:text-sage flex items-center gap-1">
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
              <span>/</span>
              <span className="text-text-main font-medium">Pet Supplies & Pharmacy</span>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-2">
                  Maruthi Pet Clinic Store
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight">
                  Pet Food, Accessories & Health Products
                </h1>
                <p className="text-sm sm:text-base text-text-body mt-2 max-w-2xl">
                  Order veterinary-recommended supplies with free pickup at our Kumily clinic or local delivery in nearby areas. No online payment gateway needed — order in seconds via WhatsApp!
                </p>
              </div>

              {/* View Cart shortcut */}
              <button
                type="button"
                onClick={openCart}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-btn bg-sage hover:bg-sage-700 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-sm flex-shrink-0"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Open Cart</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="border-b border-border bg-white sticky top-[69px] z-30 shadow-subtle py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                        isActive
                          ? "bg-sage text-white shadow-sm"
                          : "bg-surface text-text-body hover:text-text-main border border-border hover:border-sage-200"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative min-w-[260px] md:w-72">
                <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search brand, food, carrier..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-lg bg-surface border border-border focus:border-sage focus:ring-1 focus:ring-sage outline-none transition-colors"
                >
                </input>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-4">
              <ShoppingBag className="w-12 h-12 text-text-muted mx-auto mb-3 stroke-[1.2]" />
              <h3 className="font-serif text-xl font-medium text-text-main mb-2">
                No matching pet supplies found
              </h3>
              <p className="text-sm text-text-muted mb-6">
                Try searching with another keyword or reset the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All Products");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-btn bg-sage text-white text-xs font-medium hover:bg-sage-700"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
              {filteredProducts.map((product) => {
                const currentVariantId =
                  selectedVariants[product.id] || product.variants[0]?.id;
                const currentVariant =
                  product.variants.find((v) => v.id === currentVariantId) || product.variants[0];
                const currentQty = quantities[product.id] || 1;
                const isAdded = addedIds[product.id];

                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-card border border-border hover:border-sage-300 transition-all duration-200 flex flex-col justify-between overflow-hidden hover:shadow-card"
                  >
                    {/* Image & Badges */}
                    <div className="relative aspect-square w-full bg-[#FAFAF9] overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-contain p-4 group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                        {product.badge && (
                          <span className="bg-[#EAF3EE] text-sage text-[10.5px] font-medium px-2.5 py-0.5 rounded-full border border-sage-200/80 shadow-xs">
                            {product.badge}
                          </span>
                        )}
                      </div>
                      <div className="absolute top-3 right-3 z-10">
                        <span className="bg-white/95 backdrop-blur-sm text-[10px] font-medium text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                          In Stock
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex items-center justify-between text-xs text-text-muted mb-1">
                          <span className="font-semibold uppercase tracking-wider text-sage">
                            {product.brand}
                          </span>
                          <span>{product.category}</span>
                        </div>

                        <h3 className="font-serif text-lg font-medium text-text-main line-clamp-2 leading-snug mb-2">
                          {product.name}
                        </h3>

                        <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                          {product.description}
                        </p>
                      </div>

                      {/* Variant and Quantity Stepper */}
                      <div className="space-y-3 pt-2 border-t border-border-subtle">
                        {product.variants.length > 1 ? (
                          <div>
                            <label
                              htmlFor={`shop-variant-${product.id}`}
                              className="block text-[11px] font-medium text-text-muted mb-1"
                            >
                              Select Variant / Size:
                            </label>
                            <select
                              id={`shop-variant-${product.id}`}
                              value={currentVariantId}
                              onChange={(e) => handleVariantChange(product.id, e.target.value)}
                              className="w-full text-xs font-medium bg-surface border border-border rounded-lg px-2.5 py-2 text-text-main focus:outline-none focus:border-sage"
                            >
                              {product.variants.map((v) => (
                                <option key={v.id} value={v.id}>
                                  {v.name} — ₹{v.price.toLocaleString("en-IN")}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="text-xs text-text-muted flex items-center justify-between">
                            <span>Standard Pack:</span>
                            <span className="font-medium text-text-main">
                              {currentVariant?.weightOrSize || currentVariant?.name}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div>
                            <span className="text-[11px] text-text-muted block">Clinic Price</span>
                            <span className="font-serif text-2xl font-semibold text-text-main">
                              ₹{currentVariant?.price.toLocaleString("en-IN")}
                            </span>
                          </div>

                          <div className="flex items-center border border-border rounded-lg bg-surface">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(product.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-text-main hover:bg-white rounded-l-lg transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2 text-xs font-semibold text-text-main min-w-[20px] text-center">
                              {currentQty}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange(product.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-text-main hover:bg-white rounded-r-lg transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product)}
                          className={`w-full py-2.5 px-4 rounded-btn text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-150 ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-sage hover:bg-sage-700 text-white shadow-sm"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to Cart!</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-4 h-4" />
                              <span>Add to Cart</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* How WhatsApp Ordering Works */}
          <div className="mt-16 sm:mt-20 pt-12 border-t border-border">
            <div className="max-w-3xl mb-10">
              <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-2">
                Simple & Convenient
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-text-main">
                How WhatsApp Pet Supply Ordering Works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-card bg-surface border border-border space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage font-serif font-bold text-lg">
                  1
                </div>
                <h3 className="font-serif text-lg font-medium text-text-main">
                  Select Items & Variants
                </h3>
                <p className="text-xs text-text-body leading-relaxed">
                  Choose your dog food size, cat carrier, or supplements and add them to your cart.
                </p>
              </div>

              <div className="p-6 rounded-card bg-surface border border-border space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage font-serif font-bold text-lg">
                  2
                </div>
                <h3 className="font-serif text-lg font-medium text-text-main">
                  Click Order via WhatsApp
                </h3>
                <p className="text-xs text-text-body leading-relaxed">
                  Our system generates a tidy prefilled WhatsApp message with your items, totals, and delivery preference.
                </p>
              </div>

              <div className="p-6 rounded-card bg-surface border border-border space-y-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-border flex items-center justify-center text-sage font-serif font-bold text-lg">
                  3
                </div>
                <h3 className="font-serif text-lg font-medium text-text-main">
                  Instant Confirmation & Pickup
                </h3>
                <p className="text-xs text-text-body leading-relaxed">
                  Our clinic staff confirms stock and packs your items for free in-clinic pickup or Kumily doorstep drop.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
