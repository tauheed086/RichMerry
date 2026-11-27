import confetti from 'canvas-confetti';
import { PRODUCTS, GIFT_BOXES, BRAND_INFO } from './catalog-data.js';

export class BoxBuilder {
  constructor() {
    this.currentBoxId = 'box-9';
    this.boxData = GIFT_BOXES.find(b => b.id === 'box-9');
    this.slots = new Array(this.boxData.capacity).fill(null);
    this.selectedSlotIndex = null;
    this.paletteFilter = 'all';
    this.init();
  }

  init() {
    this.boxTrayEl = document.getElementById('box-tray-grid');
    if (!this.boxTrayEl) return;
    this.dropZoneEl = document.getElementById('box-drop-section') || this.boxTrayEl;
    this.paletteGridEl = document.getElementById('box-palette-grid');
    this.counterEl = document.getElementById('box-counter');
    this.progressFillEl = document.getElementById('box-progress-fill');
    this.summaryListEl = document.getElementById('box-summary-list');
    this.orderBtnEl = document.getElementById('box-order-whatsapp-btn');
    this.navCartCountEl = document.getElementById('nav-cart-count');

    // Mobile slide-in drawer refs
    this.drawerEl = document.getElementById('box-chocolate-palette');
    this.drawerBackdropEl = document.getElementById('mobile-palette-backdrop');
    this.drawerTabEl = document.getElementById('mobile-palette-tab');
    this.drawerCloseEl = document.getElementById('mobile-palette-close');
    this.drawerCounterEl = document.getElementById('drawer-box-counter');
    this.mobileTabBadgeEl = document.getElementById('mobile-tab-badge');
    this.isDrawerOpen = false;

    this.fillChefSelection(false);
    this.bindEvents();
    this.renderPalette();
    this.render();

    try {
      const pendingId = localStorage.getItem('richmerry_pending_add');
      if (pendingId) {
        localStorage.removeItem('richmerry_pending_add');
        const prod = PRODUCTS.find(p => p.id === pendingId);
        if (prod) {
          this.addChocolate(prod);
        }
      }
    } catch (e) {}
  }

  bindEvents() {
    document.querySelectorAll('[data-box-size]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const sizeId = e.currentTarget.getAttribute('data-box-size');
        this.switchBoxSize(sizeId);
      });
    });

    document.querySelectorAll('[data-palette-filter]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filter = e.currentTarget.getAttribute('data-palette-filter');
        this.setPaletteFilter(filter);
      });
    });

    if (this.dropZoneEl) {
      this.dropZoneEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = 'copy';
        }
        if (this.boxTrayEl) {
          this.boxTrayEl.classList.add('tray-drop-active');
        }
      });

      this.dropZoneEl.addEventListener('dragleave', (e) => {
        if (!e.relatedTarget || !this.dropZoneEl.contains(e.relatedTarget)) {
          if (this.boxTrayEl) {
            this.boxTrayEl.classList.remove('tray-drop-active');
          }
        }
      });

      this.dropZoneEl.addEventListener('drop', (e) => {
        e.preventDefault();
        this.clearDropHighlights();
        if (!e.dataTransfer) return;
        try {
          const payload = JSON.parse(e.dataTransfer.getData('text/plain'));
          if (payload.source === 'palette' && payload.productId) {
            const prod = PRODUCTS.find(p => p.id === payload.productId);
            if (prod) this.addChocolate(prod);
          }
        } catch (err) {}
      });
    }

    const chefBtn = document.getElementById('preset-chef-mix');
    if (chefBtn) chefBtn.addEventListener('click', () => this.fillChefSelection(true));

    const darkBtn = document.getElementById('preset-dark-mix');
    if (darkBtn) darkBtn.addEventListener('click', () => this.fillPreset('dark'));

    const milkWhiteBtn = document.getElementById('preset-milk-white');
    if (milkWhiteBtn) milkWhiteBtn.addEventListener('click', () => this.fillPreset('milk-white'));

    const clearBtn = document.getElementById('box-clear-btn');
    if (clearBtn) clearBtn.addEventListener('click', () => this.clearBox());

    if (this.orderBtnEl) {
      this.orderBtnEl.addEventListener('click', () => this.dispatchWhatsAppOrder());
    }

    // Mobile Slide-In Side Drawer controls & touch swipe gestures
    if (this.drawerTabEl) {
      this.drawerTabEl.addEventListener('click', () => this.openDrawer());
    }
    if (this.drawerCloseEl) {
      this.drawerCloseEl.addEventListener('click', () => this.closeDrawer());
    }
    if (this.drawerBackdropEl) {
      this.drawerBackdropEl.addEventListener('click', () => this.closeDrawer());
    }

    this.bindMobileSwipeGestures();
    this.initTrayVisibilityWatcher();
    let lastIsDesktop = window.innerWidth >= 1024;
    window.addEventListener('resize', () => {
      const nowDesktop = window.innerWidth >= 1024;
      if (nowDesktop && this.isDrawerOpen) {
        this.closeDrawer();
      }
      if (nowDesktop !== lastIsDesktop) {
        lastIsDesktop = nowDesktop;
        this.renderPalette();
      }
      this.updateDrawerTabVisibility();
    });
  }

  initTrayVisibilityWatcher() {
    if (!this.boxTrayEl || !this.drawerTabEl) return;

    this.isTrayVisible = false;
    let rafPending = false;

    const scheduleCheck = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          this.updateDrawerTabVisibility();
        });
      }
    };

    window.addEventListener('scroll', scheduleCheck, { passive: true });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        () => scheduleCheck(),
        { threshold: [0, 0.1, 0.25] }
      );
      observer.observe(this.boxTrayEl);
    }

    scheduleCheck();
  }

  updateDrawerTabVisibility() {
    if (!this.drawerTabEl || !this.boxTrayEl) return;

    const shopView = document.getElementById('view-shop');
    const shopActive = shopView && !shopView.classList.contains('hidden');

    if (!shopActive || window.innerWidth >= 1024 || this.isDrawerOpen) {
      this.isTrayVisible = false;
      this.drawerTabEl.classList.remove('is-visible');
      return;
    }

    const rect = this.boxTrayEl.getBoundingClientRect();
    const windowH = window.innerHeight;
    // Show Menu tab smoothly only while a meaningful portion of the chocolate box tray is on screen
    const visibleTop = Math.max(rect.top, 80);
    const visibleBottom = Math.min(rect.bottom, windowH - 40);
    const visibleHeight = Math.max(0, visibleBottom - visibleTop);
    const minRequired = Math.min(160, rect.height * 0.45);
    const visibleOnScreen = rect.width > 0 && rect.height > 0 && visibleHeight >= minRequired;
    this.isTrayVisible = visibleOnScreen;
    this.drawerTabEl.classList.toggle('is-visible', visibleOnScreen);
  }

  openDrawer() {
    if (!this.drawerEl || window.innerWidth >= 1024) return;
    this.isDrawerOpen = true;
    this.drawerEl.classList.add('is-open');
    document.body.classList.add('drawer-open-mobile');
    if (this.drawerBackdropEl) {
      this.drawerBackdropEl.classList.remove('hidden');
    }
    this.updateDrawerTabVisibility();
  }

  closeDrawer() {
    if (!this.drawerEl) return;
    this.isDrawerOpen = false;
    this.drawerEl.classList.remove('is-open');
    document.body.classList.remove('drawer-open-mobile');
    if (this.drawerBackdropEl) {
      this.drawerBackdropEl.classList.add('hidden');
    }
    this.updateDrawerTabVisibility();
  }

  bindMobileSwipeGestures() {
    const shopView = document.getElementById('view-shop');
    if (!shopView) return;

    let startX = 0;
    let startY = 0;
    let tracking = false;

    shopView.addEventListener('touchstart', (e) => {
      if (window.innerWidth >= 1024 || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    shopView.addEventListener('touchend', (e) => {
      if (!tracking || window.innerWidth >= 1024 || e.changedTouches.length !== 1) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;

      // Require deliberate horizontal swipe (dx dominates dy)
      if (Math.abs(dx) < 50 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;

      if (!this.isDrawerOpen && dx < -50 && startX > window.innerWidth * 0.45) {
        this.openDrawer();
      } else if (this.isDrawerOpen && dx > 50) {
        this.closeDrawer();
      }
    }, { passive: true });
  }

  setPaletteFilter(filter) {
    this.paletteFilter = filter || 'all';
    document.querySelectorAll('[data-palette-filter]').forEach(btn => {
      const active = btn.getAttribute('data-palette-filter') === this.paletteFilter;
      btn.classList.toggle('active', active);
      btn.classList.toggle('bg-[var(--theme-accent-1)]', active);
      btn.classList.toggle('text-[var(--theme-bg)]', active);
      btn.classList.toggle('bg-[var(--theme-bg)]/70', !active);
      btn.classList.toggle('text-[var(--theme-text-secondary)]', !active);
      btn.classList.toggle('border', !active);
      btn.classList.toggle('border-[var(--theme-border)]', !active);
    });
    this.renderPalette();
  }

  renderPalette() {
    if (!this.paletteGridEl) return;

    const filtered = PRODUCTS.filter(p => this.paletteFilter === 'all' || p.type === this.paletteFilter);
    const inBoxCounts = {};
    this.slots.forEach(s => {
      if (s) inBoxCounts[s.id] = (inBoxCounts[s.id] || 0) + 1;
    });

    let html = '';

    const isDesktop = window.innerWidth >= 1024;
    filtered.forEach(p => {
      const shortShape = p.shapeName.replace(' Shape', '').replace('Multi-Shape (Heart / Square / Flower)', 'Multi-Shape');
      const countInBox = inBoxCounts[p.id] || 0;
      const isSelected = countInBox > 0;
      html += `
        <div
          class="palette-item group relative rounded-2xl bg-[var(--theme-bg)]/75 hover:bg-[var(--theme-bg)] border ${isSelected ? 'border-[var(--theme-accent-1)]/60' : 'border-[var(--theme-border)]'} hover:border-[var(--theme-accent-1)] p-2.5 sm:p-3 flex items-center justify-between gap-2.5 sm:gap-3 cursor-pointer lg:cursor-grab lg:active:cursor-grabbing select-none transition-all duration-200 hover:shadow-lg"
          ${isDesktop ? 'draggable="true"' : ''}
          data-palette-id="${p.id}"
          title="Tap + / - or drag into any box slot"
        >
          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 pointer-events-none">
            <span class="hidden lg:inline text-[var(--theme-text-secondary)]/50 text-xs font-mono tracking-tighter flex-shrink-0" aria-hidden="true">⋮⋮</span>
            <div class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[var(--theme-surface)]/80 border border-[var(--theme-border)] p-1 flex items-center justify-center flex-shrink-0">
              <img
                src="${p.thumb || p.image}"
                alt="${p.name}"
                draggable="false"
                loading="lazy"
                class="max-h-full w-auto object-contain filter drop-shadow-md group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <div class="min-w-0">
              <div class="font-heading font-bold text-xs sm:text-sm text-white leading-tight truncate">${p.name}</div>
              <div class="text-[10px] sm:text-[11px] font-mono text-[var(--theme-accent-1)] mt-0.5 truncate">${shortShape} • ${p.inclusions}</div>
            </div>
          </div>
          <div class="palette-stepper ${isSelected ? 'is-active' : ''} flex-shrink-0 inline-flex items-center rounded-full border ${isSelected ? 'border-[var(--theme-accent-1)] bg-[var(--theme-accent-1)] text-[var(--theme-bg)]' : 'border-[var(--theme-border)] bg-[var(--theme-surface)] text-white'} overflow-hidden shadow-sm">
            <button
              type="button"
              data-palette-dec="${p.id}"
              aria-label="Remove one ${p.name}"
              ${countInBox === 0 ? 'disabled' : ''}
              class="stepper-btn w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-sm leading-none transition-colors ${countInBox === 0 ? 'opacity-35 cursor-not-allowed' : 'hover:bg-black/15 active:scale-90'}"
            >−</button>
            <span class="stepper-count min-w-[24px] sm:min-w-[28px] h-7 sm:h-8 px-1 flex items-center justify-center font-mono font-bold text-xs border-x ${isSelected ? 'border-black/20' : 'border-[var(--theme-border)]'}">${countInBox}</span>
            <button
              type="button"
              data-palette-inc="${p.id}"
              aria-label="Add one ${p.name}"
              class="stepper-btn w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center font-bold text-sm leading-none hover:bg-black/15 active:scale-90 transition-colors"
            >+</button>
          </div>
        </div>
      `;
    });

    const prevScroll = this.paletteGridEl.scrollTop;
    this.paletteGridEl.innerHTML = html;
    this.paletteGridEl.scrollTop = prevScroll;

    this.paletteGridEl.querySelectorAll('[data-palette-id]').forEach(card => {
      const prodId = card.getAttribute('data-palette-id');
      const prod = PRODUCTS.find(p => p.id === prodId);
      if (!prod) return;

      const decBtn = card.querySelector('[data-palette-dec]');
      const incBtn = card.querySelector('[data-palette-inc]');

      if (decBtn) {
        decBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.removeChocolateById(prodId);
        });
      }

      if (incBtn) {
        incBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.addChocolate(prod);
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.palette-stepper')) return;
        this.addChocolate(prod);
      });

      card.addEventListener('dragstart', (e) => {
        if (!e.dataTransfer) return;
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'palette', productId: prodId }));
        card.classList.add('opacity-50', 'scale-95');
      });

      card.addEventListener('dragend', () => {
        card.classList.remove('opacity-50', 'scale-95');
        this.clearDropHighlights();
      });
    });
  }

  removeChocolateById(productId) {
    for (let i = this.slots.length - 1; i >= 0; i--) {
      if (this.slots[i] && this.slots[i].id === productId) {
        this.removeSlot(i);
        return true;
      }
    }
    return false;
  }

  switchBoxSize(boxId) {
    this.currentBoxId = boxId;
    this.boxData = GIFT_BOXES.find(b => b.id === boxId) || GIFT_BOXES[0];
    this.selectedSlotIndex = null;

    document.querySelectorAll('[data-box-size]').forEach(btn => {
      const active = btn.getAttribute('data-box-size') === boxId;
      btn.classList.toggle('active', active);
      btn.classList.toggle('bg-[var(--theme-accent-1)]', active);
      btn.classList.toggle('text-[var(--theme-bg)]', active);
      btn.classList.toggle('bg-transparent', !active);
      btn.classList.toggle('text-[var(--theme-text-secondary)]', !active);
      btn.classList.remove('bg-[#FFF17D]', 'text-[#0D103C]', 'text-[#A5B0F3]');
    });

    const newCapacity = this.boxData.capacity;
    const preserved = this.slots.filter(Boolean).slice(0, newCapacity);
    const nextSlots = new Array(newCapacity).fill(null);
    preserved.forEach((item, idx) => {
      nextSlots[idx] = item;
    });
    this.slots = nextSlots;

    this.render();
  }

  addChocolate(product) {
    let targetIdx = -1;
    if (
      this.selectedSlotIndex !== null &&
      this.selectedSlotIndex >= 0 &&
      this.selectedSlotIndex < this.boxData.capacity &&
      !this.slots[this.selectedSlotIndex]
    ) {
      targetIdx = this.selectedSlotIndex;
    } else {
      targetIdx = this.slots.findIndex(slot => !slot);
    }

    if (targetIdx === -1) {
      const upgradeMsg = this.boxData.capacity < 12
        ? `Click slots to remove or upgrade to ${this.boxData.capacity === 6 ? '9 or 12' : '12'} Cavity.`
        : `Click slots to remove or drag a piece to replace.`;
      this.showToast(`Your ${this.boxData.capacity}-Cavity Box is full! ${upgradeMsg}`);
      return false;
    }

    return this.placeChocolateAt(product, targetIdx);
  }

  placeChocolateAt(product, index) {
    if (index < 0 || index >= this.boxData.capacity || !product) return false;
    const wasEmpty = !this.slots[index];
    this.slots[index] = product;
    this.selectedSlotIndex = null;
    this.render();

    const filledCount = this.slots.filter(Boolean).length;
    if (filledCount === this.boxData.capacity) {
      this.triggerMiniConfetti();
      this.showToast(`🎉 Box Complete! Ready to order on WhatsApp.`);
    } else {
      const action = wasEmpty ? 'Added' : 'Placed';
      this.showToast(`${action} ${product.name} in Slot ${index + 1} (${filledCount}/${this.boxData.capacity})`);
    }
    return true;
  }

  swapSlots(fromIdx, toIdx) {
    if (
      fromIdx === toIdx ||
      fromIdx < 0 || fromIdx >= this.boxData.capacity ||
      toIdx < 0 || toIdx >= this.boxData.capacity
    ) {
      return;
    }
    const temp = this.slots[toIdx];
    this.slots[toIdx] = this.slots[fromIdx];
    this.slots[fromIdx] = temp;
    this.selectedSlotIndex = null;
    this.render();
  }

  removeSlot(index) {
    if (index >= 0 && index < this.slots.length && this.slots[index]) {
      this.slots[index] = null;
      this.selectedSlotIndex = null;
      this.render();
      this.showToast(`Removed Slot ${index + 1}`);
    }
  }

  clearBox() {
    this.slots = new Array(this.boxData.capacity).fill(null);
    this.selectedSlotIndex = null;
    this.render();
    this.showToast(`Box cleared`);
  }

  fillChefSelection(showCelebration = true) {
    const mixIds = this.boxData.recommendedMix;
    const nextSlots = new Array(this.boxData.capacity).fill(null);
    let idx = 0;
    mixIds.forEach(id => {
      const prod = PRODUCTS.find(p => p.id === id);
      if (prod && idx < this.boxData.capacity) {
        nextSlots[idx++] = prod;
      }
    });
    this.slots = nextSlots;
    this.selectedSlotIndex = null;

    this.render();
    if (showCelebration) {
      this.triggerMiniConfetti();
      this.showToast(`✨ Loaded Chef's Signature ${this.boxData.capacity}-Piece Selection!`);
    }
  }

  fillPreset(type) {
    let pool = [];
    if (type === 'dark') {
      pool = PRODUCTS.filter(p => p.type === 'dark' || p.id === 'dual-dark-white');
    } else if (type === 'milk-white') {
      pool = PRODUCTS.filter(p => p.type === 'milk' || p.type === 'white' || p.type === 'dual');
    }

    if (pool.length === 0) pool = PRODUCTS;

    this.slots = Array.from({ length: this.boxData.capacity }, (_, i) => pool[i % pool.length]);
    this.selectedSlotIndex = null;

    this.render();
    this.triggerMiniConfetti();
    this.showToast(`Loaded ${type === 'dark' ? "Dark Connoisseur" : "Milk & White"} Mix!`);
  }

  clearDropHighlights() {
    if (!this.boxTrayEl) return;
    this.boxTrayEl.classList.remove('tray-drop-active');
    this.boxTrayEl.querySelectorAll('.slot-drop-active').forEach(el => {
      el.classList.remove('slot-drop-active');
    });
  }

  render() {
    if (!this.boxTrayEl) return;

    const capacity = this.boxData.capacity;
    const filledCount = this.slots.filter(Boolean).length;

    if (this.counterEl) {
      this.counterEl.innerHTML = `<span class="text-[#FFF17D] font-bold">${filledCount}</span> / ${capacity} Pieces`;
    }

    if (this.progressFillEl) {
      const pct = (filledCount / capacity) * 100;
      this.progressFillEl.style.width = `${pct}%`;
    }

    if (this.navCartCountEl) {
      this.navCartCountEl.textContent = `${filledCount}`;
    }

    if (this.drawerCounterEl) {
      this.drawerCounterEl.textContent = `${filledCount} / ${capacity}`;
    }

    if (this.mobileTabBadgeEl) {
      this.mobileTabBadgeEl.textContent = `${filledCount}`;
    }

    this.boxTrayEl.className = capacity <= 9
      ? 'grid grid-cols-3 gap-2.5 sm:gap-4 p-3.5 sm:p-5 rounded-2xl sm:rounded-[2rem] bg-[#101344] border border-[#A5B0F3]/25 shadow-2xl relative'
      : 'grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-4 p-3.5 sm:p-5 rounded-2xl sm:rounded-[2rem] bg-[#101344] border border-[#A5B0F3]/25 shadow-2xl relative';

    let html = '';
    for (let i = 0; i < capacity; i++) {
      const item = this.slots[i];
      if (item) {
        html += `
          <div
            class="tray-slot relative group aspect-square rounded-xl sm:rounded-2xl bg-[#141852] border border-[#A5B0F3]/40 flex flex-col items-center justify-center p-1 sm:p-2 transition-all duration-200 hover:border-[#FFF17D] shadow-md overflow-hidden cursor-grab active:cursor-grabbing"
            draggable="true"
            data-slot-index="${i}"
            data-slot-filled="true"
          >
            <img src="${item.thumb || item.image}" alt="${item.name}" draggable="false" class="w-full h-full object-contain filter drop-shadow pointer-events-none" />
            <button data-remove-slot="${i}" title="Remove piece" class="absolute top-1 right-1 bg-[#FC8A62] text-white w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-md hover:scale-110 active:scale-95 transition-transform z-20">✕</button>
            <span class="absolute top-1 left-1.5 text-[8px] sm:text-[9px] font-mono text-[#A5B0F3] bg-[#0D103C]/90 px-1 rounded pointer-events-none">${i + 1}</span>
            <div class="absolute bottom-0 left-0 right-0 text-[8px] sm:text-[10px] font-heading font-bold text-[#FFF17D] truncate px-1 text-center bg-[#0D103C]/85 pointer-events-none py-0.5">
              ${item.name}
            </div>
          </div>
        `;
      } else {
        const isTargeted = this.selectedSlotIndex === i;
        html += `
          <div
            class="tray-slot aspect-square rounded-xl sm:rounded-2xl border-2 border-dashed ${isTargeted ? 'border-[#FFF17D] bg-[#141852] ring-2 ring-[#FFF17D]/60' : 'border-[#A5B0F3]/30 hover:border-[#FFF17D]/70 bg-[#0D103C]/60 hover:bg-[#141852]'} flex flex-col items-center justify-center p-2 text-center transition-all duration-200 cursor-pointer group"
            data-slot-index="${i}"
            data-slot-filled="false"
            title="Drop a chocolate here or tap to target Slot ${i + 1}"
          >
            <span class="w-5 h-5 sm:w-6 sm:h-6 rounded-full border ${isTargeted ? 'border-[#FFF17D] text-[#FFF17D]' : 'border-[#A5B0F3]/40 text-[#A5B0F3] group-hover:border-[#FFF17D] group-hover:text-[#FFF17D]'} flex items-center justify-center text-xs font-mono pointer-events-none">+</span>
            <span class="text-[9px] sm:text-[10px] ${isTargeted ? 'text-[#FFF17D] font-bold' : 'text-[#A5B0F3]/70 group-hover:text-white'} mt-1 pointer-events-none">${isTargeted ? `Target #${i + 1}` : `Slot ${i + 1}`}</span>
          </div>
        `;
      }
    }
    this.boxTrayEl.innerHTML = html;

    this.boxTrayEl.querySelectorAll('[data-remove-slot]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const slotIdx = parseInt(btn.getAttribute('data-remove-slot'), 10);
        this.removeSlot(slotIdx);
      });
    });

    this.boxTrayEl.querySelectorAll('[data-slot-index]').forEach(slotEl => {
      const slotIdx = parseInt(slotEl.getAttribute('data-slot-index'), 10);
      const isFilled = slotEl.getAttribute('data-slot-filled') === 'true';

      slotEl.addEventListener('click', () => {
        if (isFilled) {
          this.removeSlot(slotIdx);
        } else {
          this.selectedSlotIndex = this.selectedSlotIndex === slotIdx ? null : slotIdx;
          this.render();
          if (this.selectedSlotIndex !== null && window.innerWidth < 1024) {
            this.openDrawer();
          }
        }
      });

      if (isFilled) {
        slotEl.addEventListener('dragstart', (e) => {
          if (!e.dataTransfer) return;
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'slot', slotIndex: slotIdx }));
          slotEl.classList.add('opacity-50');
        });
        slotEl.addEventListener('dragend', () => {
          slotEl.classList.remove('opacity-50');
          this.clearDropHighlights();
        });
      }

      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (e.dataTransfer) {
          e.dataTransfer.dropEffect = 'copy';
        }
        slotEl.classList.add('slot-drop-active');
      });

      slotEl.addEventListener('dragleave', () => {
        slotEl.classList.remove('slot-drop-active');
      });

      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.clearDropHighlights();
        if (!e.dataTransfer) return;
        try {
          const payload = JSON.parse(e.dataTransfer.getData('text/plain'));
          if (payload.source === 'palette' && payload.productId) {
            const prod = PRODUCTS.find(p => p.id === payload.productId);
            if (!prod) return;
            const hasEmptySlot = this.slots.some(slot => !slot);
            if (!isFilled || !hasEmptySlot) {
              this.placeChocolateAt(prod, slotIdx);
            } else {
              // Casual drop onto an already-filled slot auto-fills the next empty slot
              this.addChocolate(prod);
            }
          } else if (payload.source === 'slot' && typeof payload.slotIndex === 'number') {
            this.swapSlots(payload.slotIndex, slotIdx);
          }
        } catch (err) {}
      });
    });

    this.renderPalette();
    this.renderSummary();
  }

  renderSummary() {
    if (!this.summaryListEl) return;

    const filledItems = this.slots.filter(Boolean);
    if (filledItems.length === 0) {
      this.summaryListEl.innerHTML = `
        <div class="text-[var(--theme-text-muted)] text-xs py-4 text-center italic">
          Your box is empty. Click or drag chocolates from the right panel to fill your tray!
        </div>
      `;
      return;
    }

    const counts = {};
    filledItems.forEach(item => {
      if (!counts[item.id]) {
        counts[item.id] = { item, count: 0 };
      }
      counts[item.id].count += 1;
    });

    let html = '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">';
    Object.values(counts).forEach(({ item, count }) => {
      html += `
        <div class="flex items-center justify-between text-xs py-1.5 px-3 rounded-xl bg-[var(--theme-bg)]/80 border border-[var(--theme-border)]">
          <div class="flex items-center gap-2 min-w-0">
            <span class="w-2 h-2 flex-shrink-0 rounded-full ${item.type === 'dark' ? 'bg-[#FC8A62]' : item.type === 'white' ? 'bg-[#FFF17D]' : 'bg-[#A5B0F3]'}"></span>
            <span class="text-white font-medium truncate">${item.name}</span>
          </div>
          <div class="flex items-center gap-2 flex-shrink-0 ml-2">
            <span class="text-[var(--theme-accent-1)] font-mono font-bold">×${count}</span>
            <span class="text-[10px] text-[var(--theme-text-secondary)] uppercase">${item.shape}</span>
          </div>
        </div>
      `;
    });
    html += '</div>';

    this.summaryListEl.innerHTML = html;
  }

  dispatchWhatsAppOrder() {
    const capacity = this.boxData.capacity;
    const filledItems = this.slots.filter(Boolean);
    const filled = filledItems.length;

    if (filled === 0) {
      this.showToast('Please add at least 1 chocolate to your box!');
      return;
    }

    const counts = {};
    filledItems.forEach(item => {
      counts[item.name] = (counts[item.name] || 0) + 1;
    });

    let piecesBreakdown = '';
    Object.entries(counts).forEach(([name, count]) => {
      piecesBreakdown += `• ${count}x ${name}%0A`;
    });

    const boxTitle = this.boxData.name;
    const text = `Hello RichMerry Chocolates! 🍫%0A%0AI would like to order a *${boxTitle}* (${filled}/${capacity} pieces):%0A%0A${piecesBreakdown}%0APlease confirm availability and delivery details. Thank you!`;

    const primaryNumber = BRAND_INFO.phones[0].wa;
    const url = `https://wa.me/${primaryNumber}?text=${text}`;

    this.triggerMiniConfetti();
    window.open(url, '_blank');
  }

  triggerMiniConfetti() {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FFF17D', '#FC8A62', '#A5B0F3', '#FFFFFF']
      });
    } catch (e) {}
  }

  showToast(msg) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full bg-[#141852] border border-[#A5B0F3] text-white text-xs font-heading font-bold shadow-2xl transition-all duration-300 pointer-events-none opacity-0 translate-y-4';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-4');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2800);
  }
}

// Global hook for mobile tap-to-remove
window.removeChocolateFromBox = function(index) {
  if (window._boxBuilderInstance) {
    window._boxBuilderInstance.removeSlot(index);
  }
};
