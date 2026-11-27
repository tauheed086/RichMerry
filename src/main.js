import confetti from 'canvas-confetti';
import { Snowfall } from 'falling-snow';
import { BoxBuilder } from './box-builder.js';
import {
  BRAND_INFO,
  CHOCOLATE_TYPES,
  SHAPES_INFO,
  PRODUCTS,
  GIFT_BOXES,
  HAMPERS,
  COMPARISON_DATA
} from './catalog-data.js';

let boxBuilder = null;
let snowfall = null;
let activeCategory = 'all';
let currentTheme = 'milk';

// Testimonials data
const TESTIMONIALS = [
  {
    quote: "“You’ve revolutionized our celebration gift boxes.”",
    author: "— Ananya S., Mumbai"
  },
  {
    quote: "“The combination of roasted almonds and rich artisanal chocolate is unmatched.”",
    author: "— Rahul M., Bangalore"
  },
  {
    quote: "“The 9-cavity gift box was the absolute highlight of our festive gifting.”",
    author: "— Priya D., Delhi"
  },
  {
    quote: "“Real chocolate with real nuts. I’ll never go back to grocery store chocolate.”",
    author: "— Vikram K., Pune"
  }
];
let currentTestimonialIdx = 0;

// Initialize Everything on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initUniversalScrollEffects();
  initBoxBuilder();
  renderCatalogProducts();
  renderComparisonTable();
  bindGlobalEvents();
  initLucideIcons();
  startTestimonialAutoRotate();
  initHoverThemeSwitcher();
  initHeroMobileCarousel();

  // Initialize SPA view routing
  initSpaRouter();

  // Initialize Home-only scroll-fading snowfall
  initHomeSnowfall();

  // Set initial theme to milk
  window.switchHeroTheme('milk');
});

// 1. Interactive Theme Switcher Functionality (Pure Seamless Fade-In)
window.switchHeroTheme = function (theme) {
  if (currentTheme === theme && document.body.classList.contains(`theme-${theme}`)) {
    return;
  }
  currentTheme = theme;

  // 1. Update Body Class (triggers single, unified smooth CSS color cross-fade)
  document.body.className = `theme-${theme} antialiased`;

  // 2. Update Card Active States (for visual focus without DOM reflow)
  const cards = {
    dark: document.getElementById('hero-card-dark'),
    milk: document.getElementById('hero-card-milk'),
    white: document.getElementById('hero-card-white')
  };

  Object.entries(cards).forEach(([key, card]) => {
    if (!card) return;
    card.classList.toggle('active', key === theme);
  });

  // 3. Update Hero Mobile Carousel Dots
  const dots = document.querySelectorAll('#hero-mobile-dots .hero-dot');
  const themeIndices = { dark: 0, milk: 1, white: 2 };
  const activeIdx = themeIndices[theme];
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === activeIdx);
  });
};

// Instant, buttery smooth hover theme switcher (zero delay, zero lag, silky transition)
function initHoverThemeSwitcher() {
  const cards = document.querySelectorAll('.hero-chocolate-item[data-theme]');
  cards.forEach(card => {
    const targetTheme = card.getAttribute('data-theme');

    card.addEventListener('mouseenter', () => {
      if (currentTheme !== targetTheme) {
        window.switchHeroTheme(targetTheme);
      }
    });

    // Touchscreen / mobile click support (triggers on intentional tap, not on scroll gestures)
    card.addEventListener('click', () => {
      if (currentTheme !== targetTheme) {
        window.switchHeroTheme(targetTheme);
      }
    });
  });
}

// Fixed Header Scroll Controller (Zero layout shift, pure visual smooth class transition)
function initStickyHeader() {
  const header = document.querySelector('header.site-header');
  if (!header) return;

  let isScrolled = false;
  const handleScroll = () => {
    const scrolled = window.scrollY > 20;
    if (scrolled !== isScrolled) {
      isScrolled = scrolled;
      if (isScrolled) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

// Universal Section Scroll Reveal & Parallax Controller
function initUniversalScrollEffects() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  if (!revealElements.length) return;

  // 1. IntersectionObserver for entering viewport
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.05
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));

  // 2. Parallax Controller on scroll (only touches visible elements, avoids forced reflow)
  let ticking = false;

  const handleScroll = () => {
    const windowH = window.innerHeight;

    revealElements.forEach(el => {
      if (!el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();

      // Only calculate parallax for elements in or near the viewport
      if (rect.bottom >= -80 && rect.top <= windowH + 80) {
        const elementCenter = rect.top + rect.height / 2;
        const viewportCenter = windowH / 2;
        const distFromCenter = elementCenter - viewportCenter;

        // Subtle optical depth parallax drift (between -24px and +24px)
        const parallaxOffset = Math.max(-24, Math.min(24, distFromCenter * -0.05));
        el.style.setProperty('--parallax-y', `${parallaxOffset.toFixed(1)}px`);
      }
    });

    // Dedicated Viewport-Locked Parallax Controller for "Who We Are" (#about-richmerry)
    const aboutSection = document.getElementById('about-richmerry');
    if (aboutSection) {
      const rect = aboutSection.getBoundingClientRect();
      const sectionH = aboutSection.offsetHeight;

      if (rect.top > windowH + 150) {
        aboutSection.style.setProperty('--who-milk-opacity', '1');
        aboutSection.style.setProperty('--who-dark-opacity', '0');
        aboutSection.style.setProperty('--who-milk-y', '0px');
        aboutSection.style.setProperty('--who-dark-y', '150px');
        aboutSection.style.setProperty('--who-dark-scale', '0.96');
      } else if (rect.bottom < -150) {
        aboutSection.style.setProperty('--who-milk-opacity', '0');
        aboutSection.style.setProperty('--who-dark-opacity', '1');
        aboutSection.style.setProperty('--who-dark-y', '0px');
        aboutSection.style.setProperty('--who-dark-scale', '1');
      } else {
        const milkEl = aboutSection.querySelector('.who-flank-left');
        const darkEl = aboutSection.querySelector('.who-flank-right');
        const milkH = milkEl ? milkEl.offsetHeight : 380;
        const darkH = darkEl ? darkEl.offsetHeight : 380;

        // 1. Milk Chocolate (Left Flank): Locks vertically in viewport so it never scrolls up out of view
        const maxMilkY = Math.max(0, sectionH - milkH);
        const milkY = rect.top <= 0 ? Math.min(maxMilkY, -rect.top) : 0;

        // 2. Scroll Progress through primary viewing window
        const scrollStart = windowH * 0.45;
        const scrollEnd = -(sectionH - windowH * 0.55);
        const scrollRange = scrollStart - scrollEnd;
        const progress = Math.max(0, Math.min(1, (scrollStart - rect.top) / (scrollRange || 1)));

        const smoothstep = (min, max, val) => {
          const t = Math.max(0, Math.min(1, (val - min) / (max - min)));
          return t * t * (3 - 2 * t);
        };

        // Milk: stays visible on entry, then dissolves out smoothly in place (0.16 -> 0.50)
        let milkProgress = 1;
        if (progress <= 0.16) {
          milkProgress = 1;
        } else if (progress >= 0.50) {
          milkProgress = 0;
        } else {
          milkProgress = 1 - smoothstep(0.16, 0.50, progress);
        }

        // Dark: emerges from below + fades in smoothly as parallax layer (0.24 -> 0.62)
        let darkProgress = 0;
        if (progress <= 0.24) {
          darkProgress = 0;
        } else if (progress >= 0.62) {
          darkProgress = 1;
        } else {
          darkProgress = smoothstep(0.24, 0.62, progress);
        }

        // Dark Chocolate Y: rises smoothly from +150px below into its unclipped bottom-right anchor
        const minDarkY = -(sectionH - darkH);
        const pinDarkY = rect.bottom >= windowH ? Math.max(minDarkY, windowH - rect.bottom) : 0;
        const riseFromBelow = (1 - darkProgress) * 150;
        const darkY = pinDarkY + riseFromBelow;
        const darkScale = 0.96 + darkProgress * 0.04;

        aboutSection.style.setProperty('--who-milk-opacity', milkProgress.toFixed(3));
        aboutSection.style.setProperty('--who-dark-opacity', darkProgress.toFixed(3));
        aboutSection.style.setProperty('--who-milk-y', `${milkY.toFixed(1)}px`);
        aboutSection.style.setProperty('--who-dark-y', `${darkY.toFixed(1)}px`);
        aboutSection.style.setProperty('--who-dark-scale', darkScale.toFixed(4));
      }
    }

    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(handleScroll);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener('resize', handleScroll, { passive: true });

  // 3. Immediately reveal sections in initial view on page load
  setTimeout(() => {
    const windowH = window.innerHeight;
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < windowH * 0.85) {
        el.classList.add('is-visible');
      }
    });
    handleScroll();
  }, 150);
}

// 2. Custom Box Configurator
function initBoxBuilder() {
  boxBuilder = new BoxBuilder();
  window._boxBuilderInstance = boxBuilder;
}

// 3. Render Catalog Products (Mode Style)
function renderCatalogProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;

  const filtered = PRODUCTS.filter(p => activeCategory === 'all' || p.type === activeCategory);

  let html = '';
  filtered.forEach(p => {
    html += `
      <div class="product-card group relative rounded-[2.5rem] bg-[var(--theme-surface)] border border-[var(--theme-border)] hover:border-[var(--theme-accent-1)] p-6 transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-2xl hover:-translate-y-2">
        
        <!-- Top Circle Badge -->
        <div class="flex items-center justify-between mb-2">
          <span class="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[var(--theme-bg)] border border-[var(--theme-border)] text-[var(--theme-accent-1)]">
            ${p.shapeName}
          </span>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-heading font-bold uppercase bg-[var(--theme-accent-1)] text-[var(--theme-bg)]">
            ${p.badge || p.typeName}
          </span>
        </div>

        <!-- Product Image Container -->
        <div class="relative w-full aspect-square flex items-center justify-center p-3 my-2 cursor-pointer group-hover:scale-105 transition-transform duration-500" onclick="window.openTastingModal('${p.id}')">
          <img 
            src="${p.image}" 
            alt="${p.name}" 
            loading="lazy" 
            class="max-h-[220px] w-auto object-contain filter drop-shadow-2xl"
          />
        </div>

        <!-- Details -->
        <div class="space-y-3">
          <div>
            <div class="text-[10px] font-heading font-bold uppercase text-[var(--theme-accent-2)] tracking-widest">
              ${p.inclusions}
            </div>
            <h3 class="text-xl font-display font-extrabold uppercase text-white group-hover:text-[var(--theme-accent-1)] transition-colors mt-0.5">
              ${p.name}
            </h3>
            <p class="text-xs text-[var(--theme-text-muted)] line-clamp-2 mt-1 font-body">
              ${p.tagline}
            </p>
          </div>

          <!-- Bottom Actions -->
          <div class="pt-3  flex items-center gap-2">
            <button 
              onclick="window.addChocolateToBox('${p.id}')"
              class="flex-1 py-3 px-4 rounded-full bg-[var(--theme-accent-1)] hover:bg-[var(--theme-accent-2)] text-[var(--theme-bg)] hover:text-white font-heading font-bold text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1.5 shadow"
            >
              + Add to Box
            </button>
            
            <button 
              onclick="window.openTastingModal('${p.id}')"
              title="Tasting Notes"
              class="p-3 rounded-full bg-[var(--theme-bg)] hover:bg-[var(--theme-card)] text-[var(--theme-text-secondary)] hover:text-white border border-[var(--theme-border)] transition-colors"
            >
              <i data-lucide="info" class="w-4 h-4"></i>
            </button>

            <a 
              href="https://wa.me/${BRAND_INFO.phones[0].wa}?text=Hello%20RichMerry!%20I%20am%20interested%20in%20ordering%20${encodeURIComponent(p.name)}." 
              target="_blank" 
              title="Order on WhatsApp"
              class="p-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white transition-colors"
            >
              <i data-lucide="message-circle" class="w-4 h-4 fill-current"></i>
            </a>
          </div>
        </div>

      </div>
    `;
  });

  container.innerHTML = html;
  initLucideIcons();
}

// 4. Comparison Table (Mode Us vs. Them Style - Responsive Mobile & Desktop)
function renderComparisonTable() {
  const container = document.getElementById('comparison-table-body');
  if (!container) return;

  let html = '';
  COMPARISON_DATA.forEach(row => {
    html += `
      <tr class="border-b border-[var(--theme-border)] hover:bg-[var(--theme-card)]/40 transition-colors">
        <td class="py-3.5 sm:py-5 px-3 sm:px-6 text-xs sm:text-sm font-heading font-bold uppercase text-white whitespace-normal">
          ${row.feature}
        </td>
        <td class="py-3.5 sm:py-5 px-3 sm:px-6 text-xs sm:text-sm text-[var(--theme-accent-1)] font-heading font-semibold bg-[var(--theme-accent-1)]/[0.04]">
          <div class="flex items-start gap-1.5 sm:gap-2.5">
            <span class="text-[var(--theme-accent-1)] font-bold text-sm sm:text-base">✓</span>
            <span>${row.richmerry}</span>
          </div>
        </td>
        <td class="py-3.5 sm:py-5 px-3 sm:px-6 text-xs sm:text-sm text-[var(--theme-text-secondary)]/70 font-body">
          <div class="flex items-start gap-1.5 sm:gap-2.5">
            <span class="text-[var(--theme-accent-2)] font-bold text-sm sm:text-base">✗</span>
            <span>${row.commercial}</span>
          </div>
        </td>
      </tr>
    `;
  });

  container.innerHTML = html;
}

// 4.5 Mobile Hero Swipe Carousel & Dots Controller (Strict Single-Swipe Engine)
let currentMobileSlideIndex = 1; // Default: Milk Chocolate

function initHeroMobileCarousel() {
  const carousel = document.getElementById('hero-chocolate-carousel');
  const viewport = document.getElementById('hero-carousel-viewport');
  const dots = document.querySelectorAll('#hero-mobile-dots .hero-dot');
  if (!carousel || !viewport) return;

  const themes = ['dark', 'milk', 'white'];

  function updateMobileSlide(index, animate = true) {
    currentMobileSlideIndex = Math.max(0, Math.min(2, index));
    const targetTheme = themes[currentMobileSlideIndex];

    if (window.innerWidth < 768) {
      carousel.style.transition = animate ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
      carousel.style.transform = `translateX(-${currentMobileSlideIndex * 100}%)`;
    } else {
      carousel.style.transition = 'none';
      carousel.style.transform = 'none';
    }

    // Update dots
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentMobileSlideIndex);
    });

    // Switch color theme
    window.switchHeroTheme(targetTheme);
  }

  window.selectMobileHeroSlide = function (index) {
    updateMobileSlide(index, true);
  };

  // Touch Gesture Controller (Strict Single-Swipe: 1 swipe = exactly 1 card advance)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchCurrentX = 0;
  let isDragging = false;
  let isHorizontalMove = false;

  viewport.addEventListener('touchstart', (e) => {
    if (window.innerWidth >= 768) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchCurrentX = touchStartX;
    isDragging = true;
    isHorizontalMove = false;
    carousel.style.transition = 'none';
  }, { passive: true });

  viewport.addEventListener('touchmove', (e) => {
    if (!isDragging || window.innerWidth >= 768) return;
    touchCurrentX = e.touches[0].clientX;
    const deltaX = touchCurrentX - touchStartX;
    const deltaY = e.touches[0].clientY - touchStartY;

    if (!isHorizontalMove) {
      // If user is swiping vertically, IMMEDIATELY release carousel drag so native vertical scrolling has 100% priority
      if (Math.abs(deltaY) > 8 && Math.abs(deltaY) >= Math.abs(deltaX)) {
        isDragging = false;
        return;
      }
      if (Math.abs(deltaX) > 10 && Math.abs(deltaX) > Math.abs(deltaY)) {
        isHorizontalMove = true;
      }
    }

    if (isHorizontalMove) {
      const basePercent = -currentMobileSlideIndex * 100;
      const dragPercent = (deltaX / viewport.offsetWidth) * 100;
      // Subtle spring resistance at boundaries
      const dampedDrag = (currentMobileSlideIndex === 0 && deltaX > 0) || (currentMobileSlideIndex === 2 && deltaX < 0)
        ? dragPercent * 0.25
        : dragPercent;
      carousel.style.transform = `translateX(${basePercent + dampedDrag}%)`;
    }
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    if (!isDragging || window.innerWidth >= 768) return;
    isDragging = false;
    const deltaX = touchCurrentX - touchStartX;

    // Only update slides if it was a genuine horizontal swipe gesture
    if (isHorizontalMove) {
      // Fixed single swipe threshold: 38px
      if (deltaX < -38 && currentMobileSlideIndex < 2) {
        // Swiped Left -> advance strictly +1 slide
        updateMobileSlide(currentMobileSlideIndex + 1, true);
      } else if (deltaX > 38 && currentMobileSlideIndex > 0) {
        // Swiped Right -> go back strictly -1 slide
        updateMobileSlide(currentMobileSlideIndex - 1, true);
      } else {
        // Snap cleanly back to current slide
        updateMobileSlide(currentMobileSlideIndex, true);
      }
    }
    isHorizontalMove = false;
  }, { passive: true });

  // Initial setup: Center on Milk Chocolate without animation on mobile
  if (window.innerWidth < 768) {
    updateMobileSlide(1, false);
  }

  // Handle responsive resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      carousel.style.transform = 'none';
      carousel.style.transition = 'none';
    } else {
      updateMobileSlide(currentMobileSlideIndex, false);
    }
  });
}

// Global removal helper for tap-to-remove on touchscreens
window.removeChocolateFromBox = function (index) {
  if (boxBuilder) {
    boxBuilder.removeSlot(index);
  }
};

// 5. Testimonial Rotator
function startTestimonialAutoRotate() {
  setInterval(() => {
    currentTestimonialIdx = (currentTestimonialIdx + 1) % TESTIMONIALS.length;
    window.setTestimonial(currentTestimonialIdx);
  }, 4500);
}

window.setTestimonial = function (idx) {
  currentTestimonialIdx = idx;
  const quoteEl = document.getElementById('testimonial-quote');
  const authorEl = document.getElementById('testimonial-author');

  if (quoteEl && authorEl) {
    quoteEl.style.opacity = '0';
    quoteEl.style.transform = 'translateY(10px)';

    setTimeout(() => {
      quoteEl.textContent = TESTIMONIALS[idx].quote;
      authorEl.textContent = TESTIMONIALS[idx].author;
      quoteEl.style.opacity = '1';
      quoteEl.style.transform = 'translateY(0)';
    }, 250);
  }

  for (let i = 0; i < TESTIMONIALS.length; i++) {
    const dot = document.getElementById(`test-dot-${i}`);
    if (dot) {
      dot.className = i === idx
        ? 'w-3 h-3 rounded-full bg-[var(--theme-accent-1)] transition-all'
        : 'w-3 h-3 rounded-full bg-[var(--theme-surface)] transition-all';
    }
  }
};

// 6. Global Event Binders
function bindGlobalEvents() {
  document.querySelectorAll('[data-cat-tab]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cat = e.currentTarget.getAttribute('data-cat-tab');
      activeCategory = cat;

      document.querySelectorAll('[data-cat-tab]').forEach(b => {
        const active = b.getAttribute('data-cat-tab') === cat;
        b.classList.toggle('bg-[var(--theme-accent-1)]', active);
        b.classList.toggle('text-[var(--theme-bg)]', active);
        b.classList.toggle('bg-[var(--theme-surface)]', !active);
        b.classList.toggle('text-[var(--theme-text-secondary)]', !active);
      });

      renderCatalogProducts();
    });
  });

  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
}

// 7. Single Page Application (SPA) View Router
let currentView = 'home';

function applyView(view, { updateHistory = true, targetSection = null, shouldScroll = true } = {}) {
  const homeEl = document.getElementById('view-home');
  const shopEl = document.getElementById('view-shop');
  const navShopLink = document.getElementById('nav-shop-link');
  if (!homeEl || !shopEl) return;

  const isShop = view === 'shop';
  currentView = isShop ? 'shop' : 'home';

  homeEl.classList.toggle('hidden', isShop);
  shopEl.classList.toggle('hidden', !isShop);

  if (navShopLink) {
    navShopLink.classList.toggle('text-[var(--theme-accent-1)]', isShop);
    navShopLink.classList.toggle('text-[var(--theme-text-secondary)]', !isShop);
  }

  document.title = isShop
    ? 'Shop Bespoke Boxes | RichMerry Chocolate'
    : 'RichMerry Chocolate | Pure Artisanal Indulgence';

  if (updateHistory) {
    const nextPath = isShop ? '/shop' : '/';
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({ view: currentView, sectionId: targetSection }, '', nextPath);
    }
  }

  if (isShop) {
    updateHomeSnowfall();
    shopEl.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('is-visible'));
    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    requestAnimationFrame(() => {
      if (boxBuilder && typeof boxBuilder.updateDrawerTabVisibility === 'function') {
        boxBuilder.updateDrawerTabVisibility();
      }
    });
  } else {
    if (boxBuilder && typeof boxBuilder.closeDrawer === 'function') {
      boxBuilder.closeDrawer();
    }
    requestAnimationFrame(() => {
      if (shouldScroll) {
        if (targetSection) {
          const el = document.getElementById(targetSection);
          if (el) {
            const yOffset = -70;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
      window.dispatchEvent(new Event('scroll'));
      updateHomeSnowfall();
    });
  }

  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) mobileMenu.classList.add('hidden');
}

function initSpaRouter() {
  const syncFromLocation = (isInitial = false) => {
    const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const hash = window.location.hash.replace(/^#/, '');

    if (hash === 'shop' || rawPath === '/shop') {
      if (window.location.hash) {
        window.history.replaceState({ view: 'shop', sectionId: null }, '', '/shop');
      }
      applyView('shop', { updateHistory: false, shouldScroll: !isInitial });
    } else {
      if (window.location.hash === '#home') {
        window.history.replaceState({ view: 'home', sectionId: null }, '', '/');
      }
      const target = hash && hash !== 'home' && document.getElementById(hash) ? hash : null;
      applyView('home', { updateHistory: false, targetSection: target, shouldScroll: Boolean(target) || !isInitial });
    }
  };

  window.addEventListener('popstate', () => syncFromLocation(false));
  syncFromLocation(true);
}

// Window Exposed Global Functions
window.navigateTo = function (view, sectionId = null) {
  applyView(view, { updateHistory: true, targetSection: sectionId, shouldScroll: true });
};

window.scrollToSection = function (sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const shopEl = document.getElementById('view-shop');
  const inShopView = shopEl && shopEl.contains(el);
  if (inShopView && currentView !== 'shop') {
    applyView('shop', { updateHistory: true, targetSection: sectionId, shouldScroll: true });
    return;
  }
  if (!inShopView && currentView !== 'home') {
    applyView('home', { updateHistory: true, targetSection: sectionId, shouldScroll: true });
    return;
  }
  const yOffset = -70;
  const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: 'smooth' });
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) mobileMenu.classList.add('hidden');
};

window.addChocolateToBox = function (productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (prod && boxBuilder && boxBuilder.boxTrayEl) {
    boxBuilder.addChocolate(prod);
    if (currentView !== 'shop') {
      window.navigateTo('shop');
    }
  }
};

window.switchBoxSize = function (boxId) {
  if (boxBuilder && boxBuilder.boxTrayEl) {
    boxBuilder.switchBoxSize(boxId);
  }
};

window.openTastingModal = function (productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById('tasting-modal');
  const modalContent = document.getElementById('tasting-modal-body');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="relative">
      <button onclick="window.closeTastingModal()" class="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-[var(--theme-bg)] hover:bg-[var(--theme-accent-2)] text-white flex items-center justify-center transition-colors">
        ✕
      </button>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div class="aspect-square rounded-2xl bg-[var(--theme-bg)] p-4 flex items-center justify-center">
          <img src="${prod.image}" alt="${prod.name}" class="max-h-[260px] w-auto object-contain filter drop-shadow-2xl" />
        </div>

        <div class="space-y-4">
          <div>
            <span class="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[var(--theme-accent-1)] text-[var(--theme-bg)] font-bold">
              ${prod.shapeName}
            </span>
            <h2 class="text-3xl font-display font-extrabold uppercase text-white mt-2">
              ${prod.name}
            </h2>
            <p class="text-xs font-heading font-bold text-[var(--theme-accent-2)] uppercase tracking-wider mt-0.5">
              ${prod.inclusions}
            </p>
          </div>

          <div class="p-4 rounded-2xl bg-[var(--theme-bg)] border border-[var(--theme-border)] space-y-1">
            <h4 class="text-xs font-heading font-bold text-[var(--theme-accent-1)] uppercase">Tasting Profile</h4>
            <p class="text-xs sm:text-sm text-[var(--theme-text-muted)] leading-relaxed">
              ${prod.tastingNotes}
            </p>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center text-xs">
            <div class="p-2 rounded-xl bg-[var(--theme-bg)]">
              <div class="text-[10px] uppercase text-[var(--theme-text-secondary)]">Aroma</div>
              <div class="font-bold text-white mt-0.5">Warm Cacao</div>
            </div>
            <div class="p-2 rounded-xl bg-[var(--theme-bg)]">
              <div class="text-[10px] uppercase text-[var(--theme-text-secondary)]">Snap</div>
              <div class="font-bold text-white mt-0.5">Clean Crack</div>
            </div>
            <div class="p-2 rounded-xl bg-[var(--theme-bg)]">
              <div class="text-[10px] uppercase text-[var(--theme-text-secondary)]">Melt</div>
              <div class="font-bold text-white mt-0.5">Velvet Smooth</div>
            </div>
          </div>

          <div class="pt-2 flex items-center gap-3">
            <button 
              onclick="window.addChocolateToBox('${prod.id}'); window.closeTastingModal();"
              class="flex-1 mode-btn mode-btn-primary !py-3 !text-xs justify-center"
            >
              + Add to Custom Box
            </button>
            <a 
              href="https://wa.me/${BRAND_INFO.phones[0].wa}?text=Hello%20RichMerry!%20Tell%20me%20more%20about%20${encodeURIComponent(prod.name)}."
              target="_blank"
              class="mode-btn mode-btn-coral !py-3 !px-4 !text-xs"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  initLucideIcons();
};

window.closeTastingModal = function () {
  const modal = document.getElementById('tasting-modal');
  if (modal) modal.classList.add('hidden');
};

function initLucideIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// Interactive Story Tab Switcher (Safe Stub)
window.switchStoryTab = function () {};

// 8. Home-Only Falling Snow (Active at start, fades out smoothly near the bottom)
function initHomeSnowfall() {
  snowfall = new Snowfall({
    flake: 'mixed',
    count: window.innerWidth < 768 ? 75 : 120,
    speed: 0.9,
    wind: 0.2,
    size: [3, 18],
    opacity: [0.35, 0.9],
    zIndex: 25,
    autoStart: false
  });

  if (snowfall.canvas) {
    snowfall.canvas.style.transition = 'opacity 0.35s ease';
    snowfall.canvas.style.opacity = '0';
  }

  let snowTicking = false;
  const scheduleSnowUpdate = () => {
    if (!snowTicking) {
      snowTicking = true;
      requestAnimationFrame(() => {
        snowTicking = false;
        updateHomeSnowfall();
      });
    }
  };

  window.addEventListener('scroll', scheduleSnowUpdate, { passive: true });
  window.addEventListener('resize', scheduleSnowUpdate, { passive: true });
  updateHomeSnowfall();
}

function updateHomeSnowfall() {
  if (!snowfall || !snowfall.canvas) return;

  if (currentView !== 'home') {
    snowfall.canvas.style.opacity = '0';
    if (snowfall.isRunning) snowfall.stop();
    return;
  }

  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const scrollRatio = Math.max(0, Math.min(1, window.scrollY / maxScroll));

  // Active from top (scrollRatio <= 0.55), smoothly fades out toward the end (0.55 -> 0.92)
  let targetOpacity = 1;
  if (scrollRatio >= 0.92) {
    targetOpacity = 0;
  } else if (scrollRatio > 0.55) {
    const t = (scrollRatio - 0.55) / (0.92 - 0.55);
    const smooth = t * t * (3 - 2 * t);
    targetOpacity = 1 - smooth;
  }

  snowfall.canvas.style.opacity = targetOpacity.toFixed(3);

  if (targetOpacity > 0.01) {
    if (!snowfall.isRunning) snowfall.start();
  } else if (snowfall.isRunning) {
    snowfall.stop();
  }
}

