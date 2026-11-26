# Maruthi Pet Clinic (Kumily, Thekkady, Kerala) 🐾

A complete, production-ready, mobile-first website for **Maruthi Pet Clinic**, a veterinary healthcare clinic and pet supply store located in Kumily (Thekkady), Kerala, India.

> *"Pets are Family."*

---

## 🌟 Brand & Clinic Profile

- **Clinic Name:** Maruthi Pet Clinic
- **Tagline:** "Pets are Family."
- **Positioning:** Compassionate, professional veterinary care plus quality pet products
- **Doctors:** 
  - **Dr. Kamesh Kannan (BVSc & AH)** – Senior Veterinary Surgeon
  - **Dr. Neema Cherian (MVSc)** – Veterinary Physician & Diagnostic Specialist
- **Address:** 1st Mile, near Caritas Speciality Medical Centre, Munnar–Kumily Highway, Chelimada, Kumily, Attappallam, Kerala 685509
- **Phone / WhatsApp:** `+91 94473 12345` (Configurable via `.env.local` / `site-config.ts`)
- **Hours:** Open daily, closes 8:00 PM (9:00 AM – 8:00 PM)
- **Social Proof:** ⭐ **5.0 on Google** (12 reviews) · **4.8 on Justdial**
- **Instagram:** [@maruthipetclinicanakkara](https://instagram.com/maruthipetclinicanakkara)

---

## 🎨 Design Direction & Typography

- **Theme:** Clean, minimalist, premium white medical theme.
- **Color Palette:**
  - Background: `#FFFFFF`
  - Secondary Surface: `#F7F7F5`
  - Deep Sage Green (Accent): `#2F5D50`
  - Accent Hover: `#24493F`
  - Subtle Sage Tint: `#F4F7F5` / `#EBF1EE`
  - Text: Near-black `#111111` for headings, `#555555` for body, `#767676` for muted metadata.
  - Soft Borders: `#E8E8E6` (1px, radius 12–16px)
- **Typography:**
  - **Headings:** Playfair Display / Cormorant Garamond (weights 500/600, `clamp(2.5rem, 6vw, 4.5rem)`)
  - **Body & UI:** Inter (weights 400/500/600, body 16px, line-height 1.7)
  - **Contrast:** Exceeds WCAG AA standards.

---

## 🚀 Key Features

### 1. Sticky Navigation & Responsive Header
- Left: Brand mark with paw emblem and clinic location tag.
- Center: Smooth scroll navigation (`Home`, `Services`, `Shop`, `About`, `Reviews`, `Contact`).
- Right: Quick "Book on WhatsApp" CTA button and Cart icon with live badge counter.
- Mobile: Hamburger drawer with full accessibility and tap-to-call.

### 2. Hero Section (Slider & Media Canvas)
- 4-slide fade showcase (Autoplay 5s, pause on hover, touch swipe support for mobile, dot navigation):
  1. *Clinic and Care*
  2. *Pet Products & Supplies*
  3. *Grooming & Parasite Defense*
  4. *Reliable Diagnostics & Emergency Care*
- High-legibility white theme gradient overlay.
- Prominent H1 *"Compassionate Care for Your Furry Family."*
- CTAs: *"Book an Appointment"* (smooth scroll to booking form) and *"Order on WhatsApp"*.
- **Trust Strip Below Hero:**
  - ⭐ 5.0 Google Rating (12 reviews)
  - 2 Qualified Veterinarians (BVSc & MVSc)
  - Open Daily till 8:00 PM

### 3. Services Grid (10 Veterinary & Wellness Services)
Thin-line icons and one-line descriptions in a 3-column desktop and 1-column mobile grid:
1. **Routine Check-ups**
2. **Vaccinations** (Rabies, DHPPi, Tricat)
3. **Surgeries** (Elective and soft-tissue surgery)
4. **Dental Care** (Prophylaxis and tartar removal)
5. **Diagnostics** (Microscopy, cytology, blood parameters)
6. **Parasite Control** (Tick & flea spot-ons, deworming)
7. **Grooming & Hygiene** (Medicated baths, ear/nail care)
8. **Nutrition Consultation** (Breed & age-specific dietary advice)
9. **Emergency Care** (Acute trauma triage & stabilization)
10. **Behavioral Counseling** (Separation anxiety & positive habit guidance)
- Each service has an **"Enquire"** link that smooth scrolls to the enquiry form and pre-selects the service automatically!

### 4. WhatsApp E-Commerce Shop (`products.json`)
- **Zero Payment Gateway Friction:** No complex merchant setups or fees.
- **Category Filter Pills:** Food, Bags & Carriers, Accessories, Grooming, Health & Supplements.
- **Product Card Features:**
  - Realistic product imagery
  - Brand and category tags
  - Size / weight variant selector dropdown (e.g. Pedigree 1.2kg vs 3kg vs 10kg)
  - Price in ₹ (Indian Rupees)
  - In-stock badge
  - Quantity stepper (`+` / `-`)
  - "Add to Cart" button with instant feedback
- **Slide-in Cart Drawer:**
  - Accessible via header cart icon and anytime an item is added.
  - Line items with images, variant tags, and quantity modifications.
  - Subtotal calculation in ₹.
  - Customer input fields: Name, Phone, Delivery vs Clinic Pickup toggle, Delivery Address, Notes.
  - Free clinic pickup and local Kumily delivery disclaimer.
  - **"Order via WhatsApp" button** that builds a formatted WhatsApp message:
    ```
    Hello Maruthi Pet Clinic, I'd like to order:
    1. Pedigree Adult Dog Food - Chicken & Vegetables (3 kg) × 2 = ₹1,720
    2. Airline-Approved Breathable Travel Pet Carrier Bag (Medium (Up to 6 kg)) × 1 = ₹1,450
    Total: ₹3,170

    Name: Anandhu K
    Delivery / Pickup: Home Delivery (Kumily & nearby)
    Address: Near Caritas Medical Centre, Kumily
    ```
  - **Cart Persistence:** Automatically stored in `localStorage`.

### 5. Doctors & About Section
- Split layout featuring authentic doctor credentials:
  - **Dr. Kamesh Kannan (BVSc & AH)** – Soft-tissue surgeries, medicine, emergency care.
  - **Dr. Neema Cherian (MVSc)** – Master of Veterinary Science, diagnostics, dermatological coat management.
- Copy: *"Whether you have a new puppy or a senior pet, we support you every step of the way."*
- Honest, grounded, patient-first care ethos without unverifiable claims.

### 6. Verified Social Proof & Reviews
- Real Google customer reviews:
  - *"Superb service nice staff"* — **Joshini Joseph**
  - *"The doctor and nurse were professional, caring, and friendly"* — **Jayesh M**
  - Additional community feedback from verified local pet parents.
- Badges: Google 5.0 (12 reviews) and Justdial 4.8.
- Direct link to Google Business Profile for transparent customer verification.

### 7. Direct Appointment Enquiry Form
- Fields: Full Name\*, Phone Number\*, Email (optional), Service Dropdown (all 10 services + product enquiry), Pet Type (Dog/Cat/Bird/Other), Preferred Date, Message/Symptoms.
- **Honeypot Anti-Spam Protection** to block automated spam bots.
- Client-side and server-side validation.
- API route `/api/enquire` with optional email dispatch (Resend) and Google Sheets webhook integration.
- Instant success confirmation state with direct WhatsApp fallback link.

### 8. Location & Contact Section
- Embedded Google Map of Munnar–Kumily Highway, Chelimada, Kumily, Kerala 685509.
- Tap-to-call button.
- Clinic opening hours (9:00 AM – 8:00 PM Open Daily).
- Instant "Get Driving Directions" button opening Google Maps navigation.

### 9. Floating WhatsApp Widget
- Bottom-right floating circular button (`56px`) in sage green.
- Subtle single pulse animation on initial page load.
- Opens prefilled message: *"Hi Maruthi Pet Clinic, I'd like to make an enquiry."*

### 10. Local SEO Optimization
- **Page Title:** `Maruthi Pet Clinic Kumily | Veterinary Doctor & Pet Shop in Thekkady`
- **Meta Description:** Under 155 characters, geo-targeted to Kumily and Thekkady.
- **Schema JSON-LD:** Structured `VeterinaryCare` and `LocalBusiness` microdata with geographic coordinates (9.6052, 77.1643), opening hours, aggregate rating (`5.0`, 12 reviews), and doctor founders.
- Dynamic `sitemap.xml` and `robots.txt` generated automatically.

---

## 📁 Codebase Structure

```
d:\Maruthi Pet Clinic/
├── .env.example               # Environment variables template
├── .env.local                 # Local development variables
├── next.config.mjs            # Next.js configuration (images, optimizations)
├── package.json               # Dependencies and scripts
├── postcss.config.mjs         # PostCSS configuration
├── tailwind.config.ts         # Custom colors (sage green, surfaces), typography, radiuses
├── tsconfig.json              # TypeScript configuration
├── public/                    # Static assets
└── src/
    ├── app/
    │   ├── api/
    │   │   └── enquire/
    │   │       └── route.ts   # Server-side enquiry handler & validation
    │   ├── globals.css        # Tailwind directives, animations & custom fonts
    │   ├── icon.tsx           # Dynamic 32x32 paw favicon generator
    │   ├── layout.tsx         # Root layout, metadata, Google Fonts, CartProvider
    │   ├── page.tsx           # Main single-page application
    │   ├── robots.ts          # Search engine crawlers robots.txt
    │   ├── sitemap.ts         # Automated sitemap generator
    │   └── shop/
    │       └── page.tsx       # Dedicated Pet Supplies shop & search page
    ├── components/
    │   ├── AboutSection.tsx   # Doctor bios & clinic philosophy
    │   ├── CartDrawer.tsx     # Slide-in cart drawer & WhatsApp order builder
    │   ├── ContactSection.tsx # Google Map, address, tap-to-call, hours
    │   ├── EnquirySection.tsx # Appointment booking form with validation
    │   ├── FloatingWhatsApp.tsx# Sticky bottom-right WhatsApp button
    │   ├── Footer.tsx         # Footer links, social handles & credits
    │   ├── Hero.tsx           # 4-slide hero slider & trust badges
    │   ├── JsonLd.tsx         # VeterinaryCare & LocalBusiness schema
    │   ├── Navbar.tsx         # Sticky header with cart & navigation
    │   ├── ReviewsSection.tsx # Google 5.0 & Justdial 4.8 reviews
    │   └── ServicesSection.tsx# 10 clinical veterinary services grid
    ├── context/
    │   └── CartContext.tsx    # Cart state & localStorage persistence
    ├── data/
    │   ├── products.json      # 8+ editable products catalogue
    │   ├── reviews.ts         # Verified client reviews & ratings
    │   ├── services.ts        # 10 clinical services data
    │   └── site-config.ts     # Clinic address, phone, doctors & metadata
    └── types/
        └── index.ts           # TypeScript interfaces & types
```

---

## 🛠️ How to Update Products & Prices Without Code

The clinic owner can easily add, edit, or remove products and update prices by modifying **`src/data/products.json`**:

```json
{
  "id": "pedigree-adult-chicken-vegetables",
  "name": "Pedigree Adult Dog Food - Chicken & Vegetables",
  "brand": "Pedigree",
  "category": "Food",
  "description": "Complete and balanced dry food packed with essential vitamins...",
  "image": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80",
  "badge": "Bestseller",
  "featured": true,
  "variants": [
    {
      "id": "ped-adult-1-2kg",
      "name": "1.2 kg",
      "price": 370,
      "inStock": true
    },
    {
      "id": "ped-adult-3kg",
      "name": "3 kg",
      "price": 860,
      "inStock": true
    }
  ]
}
```

---

## ⚙️ Environment Variables

Create `.env.local` using `.env.example`:

```bash
# WhatsApp Number (Country code + 10 digits without '+' or spaces)
NEXT_PUBLIC_WHATSAPP_NUMBER=919447312345

# Clinic Contact Information
NEXT_PUBLIC_CLINIC_PHONE=+919447312345
NEXT_PUBLIC_CLINIC_EMAIL=contact@maruthipetclinic.com
NEXT_PUBLIC_SITE_URL=https://maruthipetclinic.com

# Optional: Email Notifications for Appointments (via Resend)
RESEND_API_KEY=
OWNER_NOTIFICATION_EMAIL=maruthipetclinic@gmail.com

# Optional: Google Sheets Webhook for Appointment Logging
GOOGLE_SHEET_WEBHOOK_URL=
```

---

## 🚢 Deployment Steps (Vercel)

1. **Push to GitHub / GitLab:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Maruthi Pet Clinic website"
   git remote add origin https://github.com/your-org/maruthi-pet-clinic.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Log in to [vercel.com](https://vercel.com).
   - Click **"Add New Project"** and import the `maruthi-pet-clinic` repository.
   - Framework preset will automatically detect **Next.js**.
   - Add environment variables (`NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_CLINIC_PHONE`, etc.).
   - Click **Deploy**.

3. **Custom Domain:**
   - Add `maruthipetclinic.com` in Vercel Project Settings > Domains.
   - Point your DNS A record to `76.76.21.21` or CNAME to `cname.vercel-dns.com`.

4. **Connect to Google Business Profile:**
   - In Google Business Profile manager for "Maruthi Pet Clinic, Kumily", click **Edit Profile** > **Contact** > **Website**.
   - Paste the live website URL `https://maruthipetclinic.com`.
