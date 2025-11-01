# Implementation Plan — VÉRTICE Protein Bars Website

## 1. Project Overview
**Brand:** VÉRTICE  
**Product:** Protein and natural ingredient bars.  
**Objective:** Sell bars online and communicate the brand’s concept — *simple, natural, and functional.*  
**Tech Stack:**  
- **Frontend:** Astro (with React/Preact components where needed)  
- **Styling:** TailwindCSS  
- **Backend:** Astro server endpoints / lightweight Node.js API  
- **Payments:** Stripe (primary), with optional integration placeholders for Mercado Pago, Prex, and bank transfer  
- **Deployment:** Vercel / Netlify  
- **CMS (optional):** Sanity or Contentful for product management  

---

## 2. Site Structure & Features

### 🏠 Home Page
- Hero image/video of bars.  
- Tagline: “VÉRTICE — the bar that elevates your nutrition.”  
- Intro paragraph about the brand concept.  
- CTA: “Buy Now” button leading to the Products section.  

### 🍫 Products
- Grid with all available bars:  
  - Photo, flavor, description, price.  
  - Example flavors: Chocomaní, Maníbite, Berrybite, Almondbite.  
- Filters: Keto / With carbs / Vegan.  
- Buttons: “Add to Cart.”  
- Product details: nutritional info, ingredients, benefits.  

### 💪 Ingredients & Nutritional Values
- Ingredient transparency per flavor.  
- Icons or infographics with benefits:  
  - “28g High-Quality Protein”  
  - “No Added Sugar”  
  - “No Preservatives.”  

### 🧬 About the Brand
- Story of VÉRTICE and concept “Simple is better.”  
- Natural ingredients and conscious nutrition philosophy.  

### 🛍️ Store / Cart
- Functional cart: item list, quantities, total price.  
- Checkout with Stripe.  
- Alternative payment placeholders: Mercado Pago, Prex, transfer.  
- Shipping: only Montevideo, with zone and cost details.  

### 📦 FAQ
- Storage: freezer or fridge.  
- Shelf life: 3 months in freezer / 7 days in fridge.  

### 📸 Gallery / Community
- Product and production photos.  
- Optional testimonials or reviews.  

### 📩 Contact
- Contact form (Formspree or Astro endpoint).  
- WhatsApp button.  
- Email and social links.  

### 📰 Blog (Optional)
- Markdown-based posts with nutrition tips and healthy recipes.  

---

## 3. Technical Implementation

| Feature | Description | Tools |
|----------|--------------|--------|
| Responsive Design | Adaptive layout for desktop, tablet, and mobile. | TailwindCSS |
| Dynamic Products | Easily updatable via JSON or CMS. | Astro collections / CMS API |
| Cart State Management | Add/remove items, view total. | React store or localStorage |
| Checkout | Secure Stripe integration. | Stripe SDK |
| Image Optimization | Lazy-loading and responsive images. | Astro Image |
| Deployment | CI/CD via Vercel or Netlify. | GitHub + Vercel |
| SEO & Analytics | Meta tags, OpenGraph, GA integration. | Astro SEO |
| Newsletter (optional) | Mailchimp integration. | Astro component |

---

## 4. Visual Design Guidelines
- **Palette:** Neutrals — black, white, beige, gold, subtle green.  
- **Typography:** Modern sans-serif.  
- **Logo:** Provided triangle logo.  
- **Photography:** Clean, minimal, natural lighting.  

---

## 5. Tone & Content Style
- Natural, accessible, and positive.  
- Focus on wellness and authenticity.  
- Short, clear copy: “Fuel your best self.”  
- Friendly tone, not corporate.  

---

## 6. Implementation Timeline (Estimated)

| Phase | Deliverables | Duration |
|-------|---------------|----------|
| 1. Setup & Design | Astro setup, Tailwind config, homepage | 1 week |
| 2. Product Pages | Grid, filters, cart logic | 1 week |
| 3. Stripe Checkout | Payment flow and testing | 1 week |
| 4. Content Sections | About, Ingredients, FAQ, Contact | 1 week |
| 5. Testing & Launch | Responsive test, SEO setup, deploy | 1 week |
| **Total** | — | **~5 weeks** |

---
