# Locked Design Specification: Who We Are — Option 2 (Bold Luxury Manifesto)

> **Status:** LOCKED & PRESERVED  
> **Section ID:** `#about-richmerry`  
> **Style Benchmark:** Mode Chocolate Minimalist DTC Luxury

---

## 1. Complete Locked HTML Snippet (`index.html`)

```html
<!-- 5. INTRODUCING RICHMERRY / WHO WE ARE SECTION (LOCKED OPTION 2) -->
<section id="about-richmerry" class="scroll-reveal relative w-full overflow-hidden py-14 sm:py-20 lg:py-28">

  <!-- Decorative Left Flank: Authentic Half-Chocolate Bar & Creamy Splash (Mode Benchmark) -->
  <div class="who-flank who-flank-left pointer-events-none select-none absolute z-0 left-0 top-0 sm:top-[-30px] md:top-[-50px] lg:top-[-70px] w-28 sm:w-44 md:w-60 lg:w-[360px] xl:w-[420px]">
    <div class="who-flank-inner">
      <picture>
        <source media="(min-width: 768px)" srcset="/assets/branding/testimonials-milk-desktop.png" />
        <img src="/assets/branding/testimonials-milk-mobile.png" alt="RichMerry Artisanal Milk Chocolate with Creamy Splash" class="w-full h-auto object-contain" loading="lazy" />
      </picture>
    </div>
  </div>

  <!-- Decorative Right Flank: Authentic Half-Chocolate Bar & Dark Liquid Splash (Mode Benchmark) -->
  <div class="who-flank who-flank-right pointer-events-none select-none absolute z-0 right-0 bottom-0 sm:bottom-[-20px] md:bottom-[-40px] lg:bottom-[-50px] w-28 sm:w-44 md:w-60 lg:w-[350px] xl:w-[410px]">
    <div class="who-flank-inner">
      <picture>
        <source media="(min-width: 768px)" srcset="/assets/branding/testimonials-dark-desktop.png" />
        <img src="/assets/branding/testimonials-dark-mobile.png" alt="RichMerry Artisanal Dark Chocolate with Swirling Splash" class="w-full h-auto object-contain" loading="lazy" />
      </picture>
    </div>
  </div>

  <!-- Inner Elevated Content Container -->
  <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

    <!-- Crown Eyebrow -->
    <div class="mb-6 sm:mb-8">
      <div
        class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[var(--theme-surface)]/80 border border-[var(--theme-border)] text-xs font-heading font-bold uppercase tracking-[0.25em] text-[var(--theme-accent-1)] shadow-sm backdrop-blur-sm">
        <i data-lucide="crown" class="w-3.5 h-3.5"></i>
        <span>Who We Are</span>
      </div>
    </div>

    <!-- Giant Editorial Manifesto Statement -->
    <div class="space-y-4 sm:space-y-6 mb-10 sm:mb-14">
      <h2 class="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.12] max-w-4xl mx-auto">
        “Real chocolate should never hide behind <span class="text-[var(--theme-accent-1)] italic font-normal">palm oil or waxy fillers</span>.”
      </h2>
      <p class="text-base sm:text-xl text-[var(--theme-text-muted)] font-heading max-w-2xl mx-auto leading-relaxed">
        Crafted with 100% pure Belgian cocoa butter, slow-roasted whole nuts, and an authentic 34°C body melt.
      </p>
    </div>

    <!-- 3 Giant Minimalist Stat Pillars (Mode Benchmark) -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-10 max-w-4xl mx-auto py-8 sm:py-12 border-y border-[var(--theme-border)]/60 mb-10 sm:mb-12">

      <!-- Stat 1 -->
      <div class="space-y-2 text-center">
        <div class="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-[var(--theme-accent-1)] tracking-tight">
          100%
        </div>
        <div class="text-sm sm:text-base font-heading font-bold uppercase tracking-wider text-white">
          Pure Cocoa Butter
        </div>
        <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] max-w-[240px] mx-auto leading-relaxed font-heading">
          Imported Belgian foundation. Zero hydrogenated vegetable oil.
        </p>
      </div>

      <!-- Stat 2 -->
      <div class="space-y-2 text-center sm:border-x sm:border-[var(--theme-border)]/60 sm:px-4">
        <div class="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight">
          34°C
        </div>
        <div class="text-sm sm:text-base font-heading font-bold uppercase tracking-wider text-white">
          Natural Body Melt
        </div>
        <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] max-w-[240px] mx-auto leading-relaxed font-heading">
          Tempered to snap with clarity and melt like velvet on the tongue.
        </p>
      </div>

      <!-- Stat 3 -->
      <div class="space-y-2 text-center">
        <div class="text-5xl sm:text-6xl lg:text-7xl font-display font-extrabold text-[var(--theme-accent-2)] tracking-tight">
          0%
        </div>
        <div class="text-sm sm:text-base font-heading font-bold uppercase tracking-wider text-white">
          Waxy Fillers
        </div>
        <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] max-w-[240px] mx-auto leading-relaxed font-heading">
          Only hand-sorted California almonds, Goan cashews & hazelnuts.
        </p>
      </div>

    </div>

    <!-- Action Buttons -->
    <div class="flex flex-wrap items-center justify-center gap-4">
      <button onclick="window.scrollToSection('box-builder')" class="mode-btn mode-btn-primary">
        <span>Build Your Bespoke Box</span>
        <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </button>
      <button onclick="window.scrollToSection('hampers-section')" class="mode-btn mode-btn-coral">
        <span>Explore Festive Hampers</span>
      </button>
    </div>

  </div>

</section>
```

---

## 2. Flanking Assets

- **Left Flank:** `/assets/branding/testimonials-milk-desktop.png` (Desktop) & `/assets/branding/testimonials-milk-mobile.png` (Mobile)
- **Right Flank:** `/assets/branding/testimonials-dark-desktop.png` (Desktop) & `/assets/branding/testimonials-dark-mobile.png` (Mobile)
