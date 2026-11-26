"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Minus, Check, ShoppingBag, ArrowRight, Sparkles, Filter } from "lucide-react";
import { Product, ProductVariant } from "@/types";
import { useCart } from "@/context/CartContext";
import productsData from "@/data/products.json";

const CATEGORIES = [
  "All Products",
  "Food",
  "Bags & Carriers",
  "Health & Supplements",
  "Grooming",
  "Accessories",
] as const;

interface ShopSectionProps {
  limit?: number;
  showViewAll?: boolean;
}

export default function ShopSection({ limit, showViewAll = true }: ShopSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");
  const { addItem, openCart } = useCart();
  const products: Product[] = productsData as Product[];

  // Local state for product cards: selected variant and quantity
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

  const [addedItemIds, setAddedItemIds] = useState<Record<string, boolean>>({});

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "All Products") return true;
    return product.category === selectedCategory;
  });

  const displayProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  const handleVariantChange = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({ ...prev, [productId]: variantId }));
  };

  const handleQuantityChange = (productId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [productId]: next };
    });
  };

  const handleAddToCart = (product: Product) => {
    const variantId = selectedVariants[product.id] || product.variants[0]?.id;
    const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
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

    // Visual feedback
    setAddedItemIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <section id="shop" className="py-16 sm:py-24 lg:py-28 bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="text-xs uppercase font-semibold tracking-wider text-sage mb-3">
              Pet Store & Clinic Pharmacy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-text-main tracking-tight mb-3">
              Authentic Pet Foods, Carriers & Essentials
            </h2>
            <p className="text-base text-text-body">
              Genuine veterinary-backed supplies directly from our Kumily clinic. Order via WhatsApp with zero hassle and instant confirmation.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sage hover:text-sage-700 transition-colors"
            >
              <span>Explore full catalogue ({products.length} products)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <div className="flex items-center gap-1.5 text-xs text-text-muted font-medium pr-2 border-r border-border flex-shrink-0">
            <Filter className="w-3.5 h-3.5 text-sage" />
            <span>Filter:</span>
          </div>
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 ${
                  isActive
                    ? "bg-sage text-white shadow-sm"
                    : "bg-white text-text-body hover:text-text-main border border-border hover:border-sage-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {displayProducts.map((product) => {
            const currentVariantId = selectedVariants[product.id] || product.variants[0]?.id;
            const currentVariant =
              product.variants.find((v) => v.id === currentVariantId) || product.variants[0];
            const currentQty = quantities[product.id] || 1;
            const isAdded = addedItemIds[product.id];

            return (
              <div
                key={product.id}
                className="group bg-white rounded-card border border-border hover:border-sage-300 transition-all duration-200 flex flex-col justify-between overflow-hidden hover:shadow-card"
              >
                {/* Top Image & Badge */}
                <div className="relative aspect-square w-full bg-[#FAFAF9] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain p-4 group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  {/* Category / Highlight Badge */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                    {product.badge && (
                      <span className="bg-[#EAF3EE] text-sage text-[10.5px] font-medium px-2.5 py-0.5 rounded-full border border-sage-200/80 shadow-xs">
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Stock status indicator */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="bg-white/95 backdrop-blur-sm text-[10px] font-medium text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-full">
                      In Stock
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Brand & Category */}
                    <div className="flex items-center justify-between text-xs text-text-muted mb-1">
                      <span className="font-semibold uppercase tracking-wider text-sage">
                        {product.brand}
                      </span>
                      <span>{product.category}</span>
                    </div>

                    {/* Product Name */}
                    <h3 className="font-serif text-lg font-medium text-text-main line-clamp-2 leading-snug mb-2">
                      {product.name}
                    </h3>

                    {/* One-line product brief */}
                    <p className="text-xs text-text-muted line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Variant Selector (if multiple variants) */}
                  <div className="space-y-3 pt-2 border-t border-border-subtle">
                    {product.variants.length > 1 ? (
                      <div>
                        <label htmlFor={`variant-${product.id}`} className="block text-[11px] font-medium text-text-muted mb-1">
                          Select Variant / Size:
                        </label>
                        <select
                          id={`variant-${product.id}`}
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

                    {/* Price and Quantity Stepper */}
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div>
                        <span className="text-[11px] text-text-muted block">Clinic Price</span>
                        <span className="font-serif text-2xl font-semibold text-text-main">
                          ₹{currentVariant?.price.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Stepper */}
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

                    {/* Add to Cart Button */}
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

        {/* Logistics and Delivery Disclaimer */}
        <div className="mt-12 bg-white rounded-card p-6 border border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-sage-50 border border-sage-200 flex items-center justify-center text-sage flex-shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text-main">
                Free In-Clinic Pickup & Kumily Local Delivery
              </p>
              <p className="text-xs text-text-muted">
                Pick up items at our Munnar–Kumily Highway clinic or have them delivered locally. Shipping confirmed directly over WhatsApp.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-btn border border-sage text-sage hover:bg-sage-50 text-xs font-semibold transition-colors flex-shrink-0"
          >
            <span>View Cart & Checkout</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
