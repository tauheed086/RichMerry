# RichMerry 3D Artisanal Chocolate Experience

A luxury, high-conversion direct-to-consumer (DTC) landing page and interactive 3D product visualizer designed for **RichMerry Premium Chocolates**.

Engineered following the aesthetic benchmarks of **[Mode Chocolate](https://modechocolate.com/)** (Awwwards Honorable Mention, conceptualized by Sorry Studio & Same Same Studio) and enhanced using the **Stitch Design System** guidelines.

---

## 🌟 Key Features

### 1. Interactive 3D WebGL Hero Canvas (Three.js)
- **3D Chocolate Geometries**: Procedural, sculpted 3D models of RichMerry's signature shapes:
  - **Heart** (Almond + Kaju)
  - **Square** (Toasted Coconut)
  - **Flower** (Roasted Hazelnut)
  - **Dual Swirl** (Half Dark & Half White Innovation)
- **Physically-Based Rendering (PBR)**: Realistic cocoa butter sheen, specular highlights, micro-surface bump, clearcoat reflection, and floating golden embers.
- **Dynamic Interaction**: 360° mouse drag rotation, cursor parallax tilt, smooth shape morph transitions, and real-time chocolate blend switching (Milk, Dark, White).

### 2. The 3×3 Signature Collection Matrix
Directly mapped from [`Richmerry_Catalog.pdf`](./Richmerry_Catalog.pdf):
- **3 Chocolates × 3 Shapes = 9 Signature Pieces**:
  - **Milk Chocolate**: Heart (Almond + Kaju), Square (Coconut), Flower (Hazelnut)
  - **White Chocolate**: Heart (Almond + Kaju), Square (Coconut), Flower (Hazelnut)
  - **Dark Chocolate**: Heart (Almond + Kaju), Square (Coconut), Flower (Hazelnut)
  - **Dual Blends**: Dark + White Chocolate & Milk + White Chocolate
- **Interactive Filtering**: Filter by chocolate type or shape silhouette with instant updates.
- **Sensory Tasting Notes Modal**: Macro photography, flavor profiles, acoustic snap rating, and melting dynamics.

### 3. Interactive "Build Your Gift Box" Configurator
- Mode Chocolate-inspired DTC custom pack builder:
  - Toggle between **9-Cavity Signature Box** (3×3) and **12-Cavity Grand Luxe Box** (4×3).
  - Visual cavity tray with real-time drop-in animations and remove handlers.
  - One-click presets: *Chef's 9-Piece Catalog Selection*, *Dark Connoisseur Mix*, *Milk & White Delight*.
  - **Direct WhatsApp Order Generator**: Formats the exact custom assortment into a pre-filled WhatsApp message dispatched directly to RichMerry's concierge (`+91 8689903043`).

### 4. Rigid Gift Boxes & Curated Hampers
- Showcase cards for the **9-Cavity Box**, **12-Cavity Box**, and **Bespoke Celebration Hamper** using extracted catalog photography.

### 5. "Us vs. Them" Transparency Matrix
- Side-by-side comparison illustrating why RichMerry's **100% Pure Cocoa Butter** standard outperforms commercial mass-market confectionery made with palm oil and hydrogenated vegetable fats.

### 6. Official Concierge & Contact Suite
- Direct click-to-call and click-to-chat integration for:
  - **Primary**: `8689903043`
  - **Corporate & Concierge**: `89280 33913`
- Downloadable official PDF catalog link.

---

## 🎨 Stitch Design System Specifications

- **Color Tokens**:
  - Background Canvas: `#0B0705` (Deep Espresso Cacao)
  - Surface Elevation: `#140C08` / `#1E130D`
  - Primary Accent: `#DCA249` / `#F5C77F` (Champagne Gold)
  - Dark Chocolate: `#1F110B`
  - Milk Chocolate: `#54321D`
  - White Chocolate: `#F5EBD6`
- **Typography**:
  - Display Headers: `Syne` (Bold, tight tracking)
  - Editorial Accents: `Playfair Display` (Luxury serif)
  - Specifications & Body: `Plus Jakarta Sans`
  - Data / Micro-copy: `Space Mono`
- **Installed Skill**:
  - Installed and registered at [`.agents/skills/stitch/SKILL.md`](./.agents/skills/stitch/SKILL.md).

---

## 🚀 Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173/` in your browser.

3. Build production bundle:
   ```bash
   npm run build
   ```
