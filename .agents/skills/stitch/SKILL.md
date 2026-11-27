---
name: stitch
description: >-
  Provides design tokens, UI guidelines, component patterns, typography, and luxury micro-interactions
  based on Google Stitch (stitch.withgoogle.com) and Mode Chocolate (modechocolate.com) aesthetic benchmarks.
  Use when designing, enhancing, or refining premium landing pages, interactive product showcases, and 3D web experiences.
---

# Stitch UI Design System & Aesthetic Enhancement Guide

Inspired by **Google Stitch** design system principles and **Mode Chocolate's** award-winning DTC design benchmarks (Awwwards Honorable Mention, conceptualized by Sorry Studio & Same Same Studio).

## 1. Core Philosophy: Luxury DTC Minimalism

Traditional food websites overwhelm users with clutter and generic brown tones. The **Stitch x Mode Chocolate** design language uses:
- **High Contrast Grounding**: A rich, deep midnight cacao & velvety dark canvas (`#0b0705`, `#130c08`, `#1c120c`) rather than flat brown or sterile white, making products and golden accents glow.
- **Editorial Typography Scale**: Oversized, bold, tight-tracking display headers paired with clean geometric neo-grotesque sans-serif for specifications.
- **Tactile 3D Immersion**: Interactive 3D elements, physics-driven floating pieces, smooth mouse-tracking parallax, and fluid micro-interactions.
- **Frictionless Conversion**: Direct-to-consumer customization (interactive box builder) and zero-friction WhatsApp/Call direct checkout.

---

## 2. Design Tokens

### Color Palette
- **Canvas Base**: `#0B0705` (Deepest Espresso Cacao)
- **Surface Elevation 1**: `#140C08` (Dark Ganache)
- **Surface Elevation 2**: `#1E130D` (Warm Truffle)
- **Surface Elevation 3 / Cards**: `rgba(255, 255, 255, 0.03)` with border `rgba(255, 255, 255, 0.08)`
- **Accent Primary (Gold/Honey)**: `#DCA249` (Rich Gold) / `#F5C77F` (Champagne Gold)
- **Accent Secondary (Milk Cacao)**: `#9B6546` / `#74452C`
- **Accent Tertiary (White Silk)**: `#FAF3E8`
- **Text Primary**: `#FFFFFF` / `#FBF8F5`
- **Text Secondary**: `#A99B91`
- **Text Tertiary / Muted**: `#6E6259`

### Typography Tokens
- **Display Font**: `Syne`, `Playfair Display`, or `Outfit` (Weight: 700/800, Letter-spacing: -0.03em)
- **Body Font**: `Plus Jakarta Sans` or `Inter` (Weight: 400/500/600, Line-height: 1.6)
- **Mono / Eyebrow**: `Space Mono` or `Plus Jakarta Sans` with `uppercase tracking-widest text-xs`

### Shape & Elevation
- **Border Radius**: Cards `1.5rem` (24px) / Buttons `9999px` (Full Pill) / Badges `9999px`
- **Borders**: Subdued luxury glass borders (`1px solid rgba(255, 255, 255, 0.08)`)
- **Backdrop Blur**: `backdrop-blur-xl` (16px to 24px)
- **Glow & Shadows**: `0 20px 50px -10px rgba(0, 0, 0, 0.6), 0 0 30px rgba(220, 162, 73, 0.12)`

---

## 3. High-Impact Sections for Premium Confectionery

1. **Sticky Luxury Header & Announcement Bar**:
   - Sub-header marquee ticker: "Handcrafted Artisanal Chocolates • 100% Pure Cocoa Butter • Pan-India Delivery"
   - Translucent glass navbar with brand logo, smooth navigation anchors, and direct "WhatsApp Order" CTA button.

2. **Hero Section (The Mode Chocolate Style)**:
   - Punchy editorial statement (e.g., "PURE INDULGENCE. ARTISANAL MASTERY.").
   - Interactive 3D WebGL / Three.js chocolate experience (smooth interactive 3D rotation, floating chocolate pieces that respond to mouse movement and scroll).
   - High-contrast value badges: "3 Signature Chocolates", "3 Sculpted Shapes", "Zero Compromise".

3. **The 3x3 Signature Matrix (RichMerry Core Collection)**:
   - 3 Chocolates: Milk Chocolate, White Chocolate, Dark Chocolate.
   - 3 Shapes & Inclusions:
     - Heart: Almond + Kaju
     - Square: Coconut
     - Flower: Hazelnut
   - Dual Blend Innovations: Dark + White & Milk + White.
   - Interactive tabbed switcher with 3D product cards, macro zoom, tasting notes, and direct enquiry.

4. **Tasting Notes & Sensory Breakdown**:
   - Cocoa origin & butter content, nut roasting method, mouthfeel, sweetness profile, pairing suggestions.

5. **"Us vs. Them" Comparison Matrix**:
   - Mode Chocolate-style bold transparency table comparing RichMerry Artisanal Chocolates with mass-market factory chocolates.

6. **Interactive "Build Your Gift Box" (9-Cavity & 12-Cavity)**:
   - Visual chocolate tray where visitors click pieces from the catalog to fill their custom box.
   - Live counter of selected flavors.
   - "Order This Custom Box on WhatsApp" button that generates a pre-formatted WhatsApp message.

7. **Curated Hampers & Corporate Gifting**:
   - Showcase of luxury celebration hampers and corporate presentation sets.

8. **Direct WhatsApp & Phone Order Suite**:
   - Primary numbers: `+91 8689903043` and `+91 89280 33913`.
   - Floating WhatsApp launcher with quick message templates.

---

## 4. Engineering & Visual Polish Checklist
- [x] Smooth Three.js / WebGL 3D chocolate simulation with lighting, shadows, and interactive cursor physics.
- [x] Responsive layout optimized for iPhone/Android screens and desktop ultrawide.
- [x] High-resolution asset integration using extracted PDF catalog images.
- [x] Tailored micro-animations (Framer Motion / Lucide icons / CSS GPU transforms).
- [x] Accessibility (ARIA labels, high contrast ratios, touch targets > 48px).
