# Locked Design Specification: Who We Are — Option 3 (Interactive 3-Tab Story Switcher)

> **Status:** ACTIVE & PRESERVED  
> **Section ID:** `#about-richmerry`  
> **Style Benchmark:** Mode Chocolate Interactive DTC Luxury Tab Switcher

---

## 1. Complete HTML Snippet (`index.html`)

```html
<!-- 5. INTRODUCING RICHMERRY / WHO WE ARE SECTION (OPTION 3) -->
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
  <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <!-- Top Eyebrow & Title -->
    <div class="text-center mb-10 sm:mb-14 space-y-4 max-w-3xl mx-auto">
      <div
        class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--theme-surface)]/80 border border-[var(--theme-border)] text-xs font-heading font-bold uppercase tracking-[0.25em] text-[var(--theme-accent-1)] shadow-sm backdrop-blur-sm">
        <i data-lucide="crown" class="w-3.5 h-3.5"></i>
        <span>Who We Are</span>
      </div>
      <h2 class="text-3xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-normal leading-[1.12]">
        Crafted with Devotion.<br>
        <span class="italic font-normal text-[var(--theme-accent-1)]">Made with Love.</span>
      </h2>
      <p class="text-[var(--theme-text-muted)] text-base sm:text-lg font-heading max-w-2xl mx-auto leading-relaxed">
        The return to uncompromised chocolate. 100% pure cocoa butter, slow-roasted whole nuts, and zero artificial shortcuts.
      </p>
    </div>

    <!-- Option 3: 2-Column Luxury Split with Interactive Story Tabs -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

      <!-- Left Column: Visual Heritage Showcase (5 Cols) -->
      <div class="lg:col-span-5 relative">
        <div
          class="relative rounded-[2.5rem] bg-gradient-to-b from-[var(--theme-surface)] to-[var(--theme-card)] border border-[var(--theme-border)] p-8 sm:p-10 text-center shadow-2xl overflow-hidden group hover:border-[var(--theme-accent-1)] transition-colors duration-500">

          <!-- Ambient Radial Glow -->
          <div
            class="absolute -top-24 -left-24 w-64 h-64 bg-[var(--theme-accent-1)]/10 rounded-full filter blur-3xl pointer-events-none">
          </div>

          <!-- Royal Crest Emblem -->
          <div class="relative z-10 w-24 h-24 mx-auto mb-5 flex items-center justify-center">
            <img src="/assets/branding/nav-logo-icon.png" alt="RichMerry Royal Crest"
              class="w-full h-full object-contain filter drop-shadow-[0_4px_14px_rgba(220,161,54,0.4)] group-hover:scale-105 transition-transform duration-500" />
          </div>

          <!-- Gold Brand Wordmark -->
          <div class="relative z-10 mb-6 flex justify-center">
            <img src="/assets/branding/richmerry-gold-logo.png" alt="RichMerry"
              class="h-8 w-auto object-contain filter drop-shadow-md" />
          </div>

          <!-- Editorial Quote -->
          <div class="relative z-10 text-lg sm:text-xl font-serif italic text-white/90 leading-relaxed mb-8">
            “We believe chocolate is not merely a confection. It is a moment of pure bliss, handcrafted without
            shortcuts.”
          </div>

          <!-- Purity Pillars Mini-Grid -->
          <div class="grid grid-cols-3 gap-3 pt-6 border-t border-[var(--theme-border)]/60 text-center relative z-10">
            <div class="space-y-1">
              <div class="text-xl sm:text-2xl font-display font-bold text-[var(--theme-accent-1)]">100%</div>
              <div class="text-[10px] uppercase font-mono tracking-wider text-[var(--theme-text-muted)]">Cocoa Butter</div>
            </div>
            <div class="space-y-1">
              <div class="text-xl sm:text-2xl font-display font-bold text-white">0%</div>
              <div class="text-[10px] uppercase font-mono tracking-wider text-[var(--theme-text-muted)]">Palm Oil</div>
            </div>
            <div class="space-y-1">
              <div class="text-xl sm:text-2xl font-display font-bold text-[var(--theme-accent-2)]">34°C</div>
              <div class="text-[10px] uppercase font-mono tracking-wider text-[var(--theme-text-muted)]">Natural Melt</div>
            </div>
          </div>

        </div>
      </div>

      <!-- Right Column: Interactive Story Tab Stage (7 Cols) -->
      <div class="lg:col-span-7 space-y-6">

        <!-- 3 Interactive Story Tabs -->
        <div class="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[var(--theme-surface)]/80 border border-[var(--theme-border)] backdrop-blur-sm w-fit">
          <button onclick="window.switchStoryTab('obsession')" id="story-tab-btn-obsession"
            class="story-tab-btn active px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all">
            01 · The Obsession
          </button>
          <button onclick="window.switchStoryTab('ingredients')" id="story-tab-btn-ingredients"
            class="story-tab-btn px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all">
            02 · The Ingredients
          </button>
          <button onclick="window.switchStoryTab('gifting')" id="story-tab-btn-gifting"
            class="story-tab-btn px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all">
            03 · The Gifting
          </button>
        </div>

        <!-- Dynamic Story Stage Panels (Smooth cross-fade) -->
        <div class="relative min-h-[260px] sm:min-h-[220px]">

          <!-- Panel 1: The Obsession -->
          <div id="story-panel-obsession" class="story-panel active space-y-5">
            <div class="space-y-2">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--theme-accent-2)]/15 text-[var(--theme-accent-2)] border border-[var(--theme-accent-2)]/30">
                <i data-lucide="shield-check" class="w-3.5 h-3.5"></i>
                <span>Why We Started</span>
              </div>
              <h3 class="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
                No Fake Fats. Zero Palm Oil.
              </h3>
            </div>
            <p class="text-base sm:text-lg text-[var(--theme-text-secondary)] font-heading leading-relaxed">
              Commercial chocolate dilutes real cocoa with cheap hydrogenated vegetable oils and artificial waxy fillers. We founded RichMerry on one uncompromising rule: 100% genuine cocoa butter or nothing.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-1">
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">0% Hydrogenated Oil</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">Clean Crisp Snap</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">No Waxy Aftertaste</span>
            </div>
          </div>

          <!-- Panel 2: The Ingredients -->
          <div id="story-panel-ingredients" class="story-panel hidden space-y-5">
            <div class="space-y-2">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-[var(--theme-accent-1)]/15 text-[var(--theme-accent-1)] border border-[var(--theme-accent-1)]/30">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                <span>Artisanal Craft</span>
              </div>
              <h3 class="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
                Belgian Cocoa & Whole Roasted Nuts
              </h3>
            </div>
            <p class="text-base sm:text-lg text-[var(--theme-text-secondary)] font-heading leading-relaxed">
              Imported Belgian cocoa solids tempered to melt naturally at human body temperature (34°C). We pair this velvety base with whole, slow-roasted California almonds, Goan cashews, and aromatic Turkish hazelnuts.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-1">
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-accent-1)] border border-[var(--theme-accent-1)]/30">100% Cocoa Butter</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">34°C Body Melt</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">Hand-Sorted Inclusions</span>
            </div>
          </div>

          <!-- Panel 3: The Gifting -->
          <div id="story-panel-gifting" class="story-panel hidden space-y-5">
            <div class="space-y-2">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <i data-lucide="gift" class="w-3.5 h-3.5"></i>
                <span>Mindful Luxury</span>
              </div>
              <h3 class="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-white leading-tight">
                Curated Moments That Matter
              </h3>
            </div>
            <p class="text-base sm:text-lg text-[var(--theme-text-secondary)] font-heading leading-relaxed">
              From our interactive DTC custom box builder to rigid keepsake presentation boxes with gold-cavity dividers and satin ribbons, every detail is engineered for personal indulgence and unforgettable celebration gifting.
            </p>
            <div class="flex flex-wrap gap-2.5 pt-1">
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">9 & 12 Cavity Trays</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">Gold Keepsake Dividers</span>
              <span class="px-3 py-1.5 rounded-xl text-xs font-mono uppercase bg-[var(--theme-surface)] text-[var(--theme-text-muted)] border border-[var(--theme-border)]">Satin Luxury Ribbon</span>
            </div>
          </div>

        </div>

        <!-- Action CTAs -->
        <div class="flex flex-wrap items-center gap-4 pt-3 border-t border-[var(--theme-border)]/60">
          <button onclick="window.scrollToSection('box-builder')" class="mode-btn mode-btn-primary">
            <span>Customize Your Box</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
          <button onclick="window.scrollToSection('hampers-section')" class="mode-btn mode-btn-coral">
            <span>View Festive Hampers</span>
          </button>
        </div>

      </div>

    </div>

  </div>

</section>
```
