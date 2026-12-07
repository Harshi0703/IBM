/**
 * Hitchin Bakery — Core State (Cart, Wishlist, Modals, Toast) & Page Controllers
 */

(function () {
  const DATA = window.BAKERY_DATA;
  const UI = window.BAKERY_COMPONENTS;

  const CART_KEY = 'hitchin_bakery_cart_v1';
  const WISHLIST_KEY = 'hitchin_bakery_wishlist_v1';

  /* ---------- Storage Helpers ---------- */
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
  }

  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveWishlist(list) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
  }

  function updateCartBadge() {
    const badge = document.getElementById('headerCartBadge');
    if (!badge) return;
    const totalCount = getCart().reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalCount;
    badge.style.display = totalCount > 0 ? 'inline-flex' : 'none';
  }

  /* ---------- Toast Notification ---------- */
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color: var(--accent);">✦</span> <span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 2600);
  }

  /* ---------- Cart Mutations ---------- */
  function addToCart(productId, options = {}) {
    const product = DATA.products.find(p => p.id === productId);
    if (!product && !options.customItem) return;

    const cart = getCart();
    if (options.customItem) {
      cart.push(options.customItem);
      saveCart(cart);
      showToast(`Added "${options.customItem.name}" to cart`);
      return;
    }

    const sizeLabel = options.sizeLabel || (product.sizes ? product.sizes[0] : 'Standard');
    const unitPrice = options.unitPrice || product.price;
    const qty = options.qty || 1;
    const key = `${product.id}__${sizeLabel}`;

    const existing = cart.find(item => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        size: sizeLabel,
        price: unitPrice,
        image: product.image,
        qty
      });
    }

    saveCart(cart);
    showToast(`Added "${product.name}" to cart`);
  }

  /* ---------- Modal Helper ---------- */
  function openModal(html) {
    const overlay = document.getElementById('globalModal');
    const body = document.getElementById('globalModalBody');
    if (!overlay || !body) return;
    body.innerHTML = `
      <button type="button" class="modal-close" id="modalCloseBtn" aria-label="Close modal">${UI.ICONS.close}</button>
      ${html}
    `;
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  }

  function closeModal() {
    const overlay = document.getElementById('globalModal');
    if (!overlay) return;
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openQuickView(productId) {
    const product = DATA.products.find(p => p.id === productId);
    if (!product) return;

    const sizes = product.sizes || ['Standard'];
    const multipliers = product.sizeMultipliers || [1];
    let selectedIdx = 0;
    let qty = 1;

    const html = `
      <div class="quickview-grid">
        <img src="${product.image}" alt="${product.name}" class="quickview-img" onerror="this.src='images/chocolate-truffle-cake.jpg'" />
        <div>
          <span class="eyebrow-label">${product.category}</span>
          <h2 style="font-size:1.9rem;margin-bottom:10px;">${product.name}</h2>
          <p style="color:var(--text-muted);font-size:0.94rem;margin-bottom:16px;">${product.description}</p>
          <div id="qvPrice" style="font-size:1.4rem;font-weight:700;color:var(--accent-deep);margin-bottom:18px;">
            ${UI.formatPrice(product.price)}
          </div>

          <div style="margin-bottom:18px;">
            <div class="form-label" style="margin-bottom:8px;">Select Size / Portion</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;" id="qvSizeOptions">
              ${sizes.map((s, idx) => `
                <button type="button" class="category-pill ${idx === 0 ? 'active' : ''}" data-size-idx="${idx}">${s}</button>
              `).join('')}
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;">
            <div class="qty-control">
              <button type="button" class="qty-btn" id="qvMinus" aria-label="Decrease quantity">−</button>
              <span id="qvQty" style="min-width:24px;text-align:center;font-weight:600;">1</span>
              <button type="button" class="qty-btn" id="qvPlus" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="qvAddCart">Add to Cart →</button>
          </div>
        </div>
      </div>
    `;

    openModal(html);

    const priceEl = document.getElementById('qvPrice');
    const qtyEl = document.getElementById('qvQty');

    function syncPrice() {
      const unit = product.price * (multipliers[selectedIdx] || 1);
      priceEl.textContent = UI.formatPrice(unit * qty);
    }

    document.querySelectorAll('#qvSizeOptions button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#qvSizeOptions button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedIdx = Number(btn.dataset.sizeIdx);
        syncPrice();
      });
    });

    document.getElementById('qvMinus').addEventListener('click', () => {
      if (qty > 1) {
        qty -= 1;
        qtyEl.textContent = qty;
        syncPrice();
      }
    });

    document.getElementById('qvPlus').addEventListener('click', () => {
      qty += 1;
      qtyEl.textContent = qty;
      syncPrice();
    });

    document.getElementById('qvAddCart').addEventListener('click', () => {
      const unit = Number((product.price * (multipliers[selectedIdx] || 1)).toFixed(2));
      addToCart(product.id, {
        sizeLabel: sizes[selectedIdx],
        unitPrice: unit,
        qty
      });
      closeModal();
    });
  }

  function openPolicyModal(type) {
    const copy = {
      faq: {
        title: 'Frequently Asked Questions',
        body: `
          <p style="margin-bottom:12px;"><strong>Do you bake fresh every day?</strong><br>Yes! Our ovens warm up at 4:00 AM daily. Everything on display is baked fresh that morning with real butter and organic flour.</p>
          <p style="margin-bottom:12px;"><strong>How far in advance should I order a custom cake?</strong><br>We recommend 48 hours for celebration cakes and 1–2 weeks for multi-tier wedding cakes.</p>
          <p><strong>Do you offer eggless options?</strong><br>Yes! Nearly all our cakes and cupcakes can be made 100% eggless upon request.</p>
        `
      },
      terms: {
        title: 'Terms & Conditions',
        body: '<p>Orders are confirmed upon checkout. Custom cake modifications are accepted up to 24 hours before scheduled pickup or delivery. Allergen notice: our kitchen handles dairy, wheat, eggs, and tree nuts.</p>'
      },
      privacy: {
        title: 'Privacy Policy',
        body: '<p>Hitchin Bakery respects your privacy. Your contact and delivery details are used solely to fulfill your bakery orders and send updates if you subscribed to our newsletter.</p>'
      },
      shipping: {
        title: 'Delivery & Pickup Policy',
        body: '<p>Same-day local delivery across Ludhiana is available between 9:00 AM and 9:00 PM for orders placed before 5:00 PM. Complimentary pickup is always available at 123 Bakery Lane.</p>'
      }
    }[type];

    if (!copy) return;
    openModal(`
      <span class="eyebrow-label">Help &amp; Support</span>
      <h2 style="font-size:1.85rem;margin-bottom:14px;">${copy.title}</h2>
      <div style="color:var(--text-muted);font-size:0.95rem;line-height:1.7;">${copy.body}</div>
    `);
  }

  /* ---------- Mount Global Layout ---------- */
  function mountChrome() {
    const headerHost = document.getElementById('appHeader');
    const newsletterHost = document.getElementById('appNewsletter');
    const footerHost = document.getElementById('appFooter');

    if (headerHost) headerHost.innerHTML = UI.renderHeader();
    if (newsletterHost) newsletterHost.innerHTML = UI.renderNewsletterBanner();
    if (footerHost) footerHost.innerHTML = UI.renderFooter();

    updateCartBadge();

    // Sticky header & back-to-top
    const siteHeader = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      siteHeader?.classList.toggle('scrolled', y > 24);
      backToTop?.classList.toggle('visible', y > 320);
    }, { passive: true });

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile drawer
    const drawer = document.getElementById('mobileDrawer');
    const openDrawer = () => {
      drawer?.classList.add('open');
      drawer?.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
    const closeDrawer = () => {
      drawer?.classList.remove('open');
      drawer?.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    document.getElementById('mobileMenuOpen')?.addEventListener('click', openDrawer);
    document.getElementById('mobileMenuClose')?.addEventListener('click', closeDrawer);
    document.getElementById('mobileDrawerBackdrop')?.addEventListener('click', closeDrawer);

    // Search toggle
    const searchBar = document.getElementById('headerSearchBar');
    const searchInput = document.getElementById('headerSearchInput');
    document.getElementById('headerSearchToggle')?.addEventListener('click', () => {
      const isOpen = searchBar?.classList.toggle('open');
      searchBar?.setAttribute('aria-hidden', String(!isOpen));
      if (isOpen) setTimeout(() => searchInput?.focus(), 120);
    });
    document.getElementById('headerSearchClose')?.addEventListener('click', () => {
      searchBar?.classList.remove('open');
      searchBar?.setAttribute('aria-hidden', 'true');
    });
    document.getElementById('headerSearchForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const q = searchInput?.value.trim();
      if (q) window.location.href = `menu.html?q=${encodeURIComponent(q)}`;
    });

    // Global modal backdrop & Escape key
    document.getElementById('globalModal')?.addEventListener('click', e => {
      if (e.target.id === 'globalModal') closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role="button"]')) {
        e.preventDefault();
        e.target.click();
      }
    });

    // Delegated click handlers for product cards & footer policies
    document.addEventListener('click', e => {
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart);
        return;
      }

      const wishBtn = e.target.closest('[data-wishlist]');
      if (wishBtn) {
        e.stopPropagation();
        const id = wishBtn.dataset.wishlist;
        const list = getWishlist();
        const idx = list.indexOf(id);
        if (idx >= 0) {
          list.splice(idx, 1);
          wishBtn.classList.remove('active');
          showToast('Removed from wishlist');
        } else {
          list.push(id);
          wishBtn.classList.add('active');
          showToast('Saved to wishlist ♥');
        }
        saveWishlist(list);
        return;
      }

      const qvTrigger = e.target.closest('[data-quickview]');
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.quickview);
        return;
      }

      const policyBtn = e.target.closest('[data-policy]');
      if (policyBtn) {
        openPolicyModal(policyBtn.dataset.policy);
      }
    });

    // Newsletter validation
    const nlForm = document.getElementById('newsletterForm');
    nlForm?.addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const email = input?.value.trim() || '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Please enter a valid email address');
        input?.focus();
        return;
      }
      input.value = '';
      showToast('Welcome to Hitchin Bakery! Check your inbox for sweet treats ✦');
    });

    // Scroll reveal observer
    initScrollReveal();
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('revealed'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
  }

  /* ==========================================================================
     PAGE 1: HOME CONTROLLER
     ========================================================================== */
  function initHomePage() {
    const specialsTrack = document.getElementById('specialsTrack');
    if (specialsTrack) {
      const specials = DATA.products.filter(p => p.special);
      specialsTrack.innerHTML = specials.map(p => UI.renderProductCard(p)).join('');

      const scrollStep = () => Math.max(260, specialsTrack.clientWidth * 0.72);
      document.getElementById('specialsPrev')?.addEventListener('click', () => {
        specialsTrack.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
      });
      document.getElementById('specialsNext')?.addEventListener('click', () => {
        specialsTrack.scrollBy({ left: scrollStep(), behavior: 'smooth' });
      });

      // Touch swipe support (native overflow-x scroll-snap + pointer drag on desktop)
      let isDown = false, startX = 0, scrollLeft = 0;
      specialsTrack.addEventListener('pointerdown', e => {
        if (e.target.closest('button')) return;
        isDown = true;
        startX = e.pageX - specialsTrack.offsetLeft;
        scrollLeft = specialsTrack.scrollLeft;
      });
      window.addEventListener('pointerup', () => { isDown = false; });
      specialsTrack.addEventListener('pointermove', e => {
        if (!isDown) return;
        const x = e.pageX - specialsTrack.offsetLeft;
        specialsTrack.scrollLeft = scrollLeft - (x - startX);
      });
    }

    // Home Menu Preview Tabs + Featured Showcase
    const tabsHost = document.getElementById('homeMenuTabs');
    const showcaseHost = document.getElementById('homeMenuShowcase');
    if (tabsHost && showcaseHost) {
      let currentCat = 'Cakes';
      let featuredIdx = 0;

      function renderTabs() {
        tabsHost.innerHTML = DATA.categories.map(cat => `
          <button type="button" class="category-pill ${cat === currentCat ? 'active' : ''}" data-home-cat="${cat}">
            ${cat}
          </button>
        `).join('');
      }

      function renderShowcase() {
        const items = DATA.products.filter(p => p.category === currentCat);
        if (!items.length) return;
        if (featuredIdx >= items.length) featuredIdx = 0;
        const featured = items[featuredIdx];
        const others = items.filter((_, i) => i !== featuredIdx).slice(0, 3);

        showcaseHost.innerHTML = `
          <div class="featured-product">
            <div>
              <h3 class="featured-product-title">${featured.name}</h3>
              <p class="featured-product-desc">${featured.description}</p>
              <div class="featured-product-price">${UI.formatPrice(featured.price)}</div>
              <button type="button" class="btn btn-primary" data-add-cart="${featured.id}">Add to Cart →</button>
            </div>
            <div class="featured-product-media">
              <span class="sparkle" style="top:12px;left:16px;">${UI.ICONS.sparkle}</span>
              <span class="sparkle sparkle--brown" style="bottom:16px;right:14px;transform:scale(0.75);">${UI.ICONS.sparkle}</span>
              <img src="${featured.image}" alt="${featured.name}" onerror="this.src='images/red-velvet-cake.jpg'" />
            </div>
          </div>

          <div class="mini-cards-grid">
            ${others.map(item => `
              <div class="mini-arch-card" data-select-featured="${item.id}" tabindex="0" role="button" aria-label="Feature ${item.name}">
                <div class="mini-arch-media">
                  <img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='images/chocolate-truffle-cake.jpg'" />
                </div>
                <div class="mini-arch-title">${item.name}</div>
                <div class="mini-arch-price">${UI.formatPrice(item.price)}</div>
              </div>
            `).join('')}
          </div>
        `;
      }

      tabsHost.addEventListener('click', e => {
        const btn = e.target.closest('[data-home-cat]');
        if (!btn) return;
        currentCat = btn.dataset.homeCat;
        featuredIdx = currentCat === 'Cakes' ? 1 : 0; // Red Velvet default for Cakes matching visual showcase
        renderTabs();
        renderShowcase();
      });

      showcaseHost.addEventListener('click', e => {
        const mini = e.target.closest('[data-select-featured]');
        if (!mini) return;
        const items = DATA.products.filter(p => p.category === currentCat);
        const found = items.findIndex(p => p.id === mini.dataset.selectFeatured);
        if (found >= 0) {
          featuredIdx = found;
          renderShowcase();
        }
      });

      document.getElementById('showcasePrev')?.addEventListener('click', () => {
        const items = DATA.products.filter(p => p.category === currentCat);
        featuredIdx = (featuredIdx - 1 + items.length) % items.length;
        renderShowcase();
      });
      document.getElementById('showcaseNext')?.addEventListener('click', () => {
        const items = DATA.products.filter(p => p.category === currentCat);
        featuredIdx = (featuredIdx + 1) % items.length;
        renderShowcase();
      });

      // Default Cakes view features Red Velvet Cake first
      featuredIdx = 1;
      renderTabs();
      renderShowcase();
    }
  }

  /* ==========================================================================
     PAGE 2: MENU CONTROLLER
     ========================================================================== */
  function initMenuPage() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let activeCat = params.get('cat') || 'All';
    let searchQuery = params.get('q') || '';
    let sortBy = 'featured';

    const tabsEl = document.getElementById('menuCategoryTabs');
    const searchEl = document.getElementById('menuSearchInput');
    const sortEl = document.getElementById('menuSortSelect');
    const countEl = document.getElementById('menuResultCount');

    if (searchEl && searchQuery) searchEl.value = searchQuery;

    function renderFilterTabs() {
      const cats = ['All', ...DATA.categories];
      tabsEl.innerHTML = cats.map(c => `
        <button type="button" class="category-pill ${c === activeCat ? 'active' : ''}" data-menu-cat="${c}">${c}</button>
      `).join('');
    }

    function renderGrid() {
      let list = [...DATA.products];
      if (activeCat !== 'All') {
        list = list.filter(p => p.category === activeCat);
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      }
      if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (sortBy === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));

      if (countEl) countEl.textContent = `${list.length} freshly baked treat${list.length === 1 ? '' : 's'}`;

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1/-1;">
            <h3 style="margin-bottom:8px;">No treats matched "${searchQuery}"</h3>
            <p style="margin-bottom:18px;">Try clearing your filter or explore our signature cakes.</p>
            <button type="button" class="btn btn-primary btn-sm" id="resetMenuFilters">Show All Menu</button>
          </div>
        `;
        document.getElementById('resetMenuFilters')?.addEventListener('click', () => {
          activeCat = 'All';
          searchQuery = '';
          if (searchEl) searchEl.value = '';
          renderFilterTabs();
          renderGrid();
        });
        return;
      }

      const wishlistIds = getWishlist();
      grid.innerHTML = list.map(p => UI.renderProductCard(p, {
        showDescription: true,
        showWishlist: true,
        showBadge: true,
        wishlistIds
      })).join('');
    }

    tabsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-menu-cat]');
      if (!btn) return;
      activeCat = btn.dataset.menuCat;
      renderFilterTabs();
      renderGrid();
    });

    searchEl?.addEventListener('input', e => {
      searchQuery = e.target.value.trim();
      renderGrid();
    });

    sortEl?.addEventListener('change', e => {
      sortBy = e.target.value;
      renderGrid();
    });

    renderFilterTabs();
    renderGrid();
  }

  /* ==========================================================================
     PAGE 3: OUR SPECIALS CONTROLLER
     ========================================================================== */
  function initSpecialsPage() {
    const grid = document.getElementById('specialsGrid');
    if (!grid) return;

    const specials = DATA.products.filter(p => p.special || p.badge);
    const wishlistIds = getWishlist();
    grid.innerHTML = specials.map(p => UI.renderProductCard(p, {
      showDescription: true,
      showWishlist: true,
      showBadge: true,
      wishlistIds
    })).join('');
  }

  /* ==========================================================================
     PAGE 4: OUR STORY CONTROLLER
     ========================================================================== */
  function initStoryPage() {
    const timelineEl = document.getElementById('storyTimeline');
    const teamEl = document.getElementById('storyTeamGrid');
    const counters = document.querySelectorAll('[data-count-target]');

    if (timelineEl) {
      timelineEl.innerHTML = DATA.milestones.map(m => `
        <div class="timeline-item reveal">
          <div class="timeline-year">${m.year}</div>
          <h3 style="font-size:1.25rem;margin-bottom:6px;">${m.title}</h3>
          <p style="color:var(--text-muted);font-size:0.93rem;">${m.text}</p>
        </div>
      `).join('');
      initScrollReveal();
    }

    if (teamEl) {
      teamEl.innerHTML = DATA.team.map(member => `
        <article class="team-card reveal">
          <div class="team-photo">
            <img src="${member.image}" alt="${member.name} — ${member.role}" loading="lazy" />
          </div>
          <h3 style="font-size:1.25rem;margin-bottom:4px;">${member.name}</h3>
          <div style="color:var(--accent-deep);font-size:0.84rem;font-weight:600;margin-bottom:10px;">${member.role}</div>
          <p style="color:var(--text-muted);font-size:0.88rem;">${member.bio}</p>
        </article>
      `).join('');
      initScrollReveal();
    }

    if (counters.length) {
      const animateCounter = el => {
        const target = Number(el.dataset.countTarget);
        const suffix = el.dataset.countSuffix || '';
        const duration = 1200;
        const start = performance.now();
        function frame(now) {
          const progress = Math.min(1, (now - start) / duration);
          const val = Math.floor(progress * target);
          el.textContent = val.toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      };

      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });

      counters.forEach(c => io.observe(c));
    }
  }

  /* ==========================================================================
     PAGE 5: GALLERY CONTROLLER
     ========================================================================== */
  function initGalleryPage() {
    const masonry = document.getElementById('galleryMasonry');
    const filterHost = document.getElementById('galleryFilters');
    if (!masonry || !filterHost) return;

    let activeCat = 'All';
    const cats = ['All', 'Cakes', 'Pastries', 'Bakery', 'Coffee'];

    function renderFilters() {
      filterHost.innerHTML = cats.map(c => `
        <button type="button" class="category-pill ${c === activeCat ? 'active' : ''}" data-gal-cat="${c}">${c}</button>
      `).join('');
    }

    function renderItems() {
      const items = activeCat === 'All' ? DATA.gallery : DATA.gallery.filter(i => i.category === activeCat);
      masonry.innerHTML = items.map((item, idx) => `
        <figure class="gallery-item" data-lightbox-idx="${idx}" tabindex="0" role="button" aria-label="View ${item.title}">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <figcaption class="gallery-caption">
            <span style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.12em;color:var(--accent);display:block;">${item.category}</span>
            <strong>${item.title}</strong>
          </figcaption>
        </figure>
      `).join('');
    }

    filterHost.addEventListener('click', e => {
      const btn = e.target.closest('[data-gal-cat]');
      if (!btn) return;
      activeCat = btn.dataset.galCat;
      renderFilters();
      renderItems();
    });

    masonry.addEventListener('click', e => {
      const card = e.target.closest('[data-lightbox-idx]');
      if (!card) return;
      const items = activeCat === 'All' ? DATA.gallery : DATA.gallery.filter(i => i.category === activeCat);
      let idx = Number(card.dataset.lightboxIdx);

      function showSlide() {
        const cur = items[idx];
        openModal(`
          <img src="${cur.image}" alt="${cur.title}" class="lightbox-img" />
          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:16px;">
            <div>
              <span style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.15em;color:var(--accent-deep);font-weight:600;">${cur.category}</span>
              <h3 style="font-size:1.3rem;">${cur.title}</h3>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn-icon-circle" id="lbPrev" aria-label="Previous photo">←</button>
              <button type="button" class="btn-icon-circle" id="lbNext" aria-label="Next photo">→</button>
            </div>
          </div>
        `);
        document.getElementById('lbPrev')?.addEventListener('click', () => {
          idx = (idx - 1 + items.length) % items.length;
          showSlide();
        });
        document.getElementById('lbNext')?.addEventListener('click', () => {
          idx = (idx + 1) % items.length;
          showSlide();
        });
      }
      showSlide();
    });

    renderFilters();
    renderItems();
  }

  /* ==========================================================================
     PAGE 6: CONTACT FORM CONTROLLER
     ========================================================================== */
  function initContactPage() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = document.getElementById('contactName');
      const email = document.getElementById('contactEmail');
      const phone = document.getElementById('contactPhone');
      const message = document.getElementById('contactMessage');

      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      setErr('errName', name.value.trim().length < 2 ? 'Please enter your full name.' : '');
      setErr('errEmail', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? 'Please enter a valid email.' : '');
      setErr('errPhone', phone.value.trim() && phone.value.trim().length < 7 ? 'Please enter a valid phone number.' : '');
      setErr('errMessage', message.value.trim().length < 8 ? 'Please write a short message (at least 8 characters).' : '');

      if (!valid) return;

      form.reset();
      showToast('Thank you! Our bakery concierge will reply shortly ✦');
    });
  }

  /* ==========================================================================
     PAGE 7: CART & CHECKOUT CONTROLLER
     ========================================================================== */
  function initCartPage() {
    const listEl = document.getElementById('cartList');
    const summaryEl = document.getElementById('cartSummaryBody');
    const checkoutForm = document.getElementById('checkoutForm');
    const dateInput = document.getElementById('deliveryDate');
    if (!listEl || !summaryEl) return;

    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
    }

    function renderCart() {
      const cart = getCart();
      if (!cart.length) {
        listEl.innerHTML = `
          <div class="empty-state">
            <h3 style="font-size:1.5rem;margin-bottom:8px;">Your pastry box is empty</h3>
            <p style="margin-bottom:20px;">Explore our freshly baked cakes, croissants, and artisan coffees.</p>
            <a href="menu.html" class="btn btn-primary">Explore Our Menu →</a>
          </div>
        `;
        summaryEl.innerHTML = `
          <div class="summary-row"><span>Subtotal</span><span>${UI.formatPrice(0)}</span></div>
          <div class="summary-row"><span>Delivery</span><span>${UI.formatPrice(0)}</span></div>
          <div class="summary-row summary-total"><span>Total</span><span>${UI.formatPrice(0)}</span></div>
        `;
        return;
      }

      listEl.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='images/chocolate-truffle-cake.jpg'" />
          <div class="cart-item-info">
            <h3 style="font-size:1.1rem;margin-bottom:2px;">${item.name}</h3>
            <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:4px;">${item.size || 'Standard'}</div>
            <div style="font-weight:600;color:var(--accent-deep);">${UI.formatPrice(item.price)}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-idx="${idx}" aria-label="Decrease quantity">−</button>
            <span style="min-width:24px;text-align:center;font-weight:600;">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-idx="${idx}" aria-label="Increase quantity">+</button>
          </div>
          <div style="font-weight:700;min-width:72px;text-align:right;">${UI.formatPrice(item.price * item.qty)}</div>
          <button type="button" class="header-icon-btn" data-remove-idx="${idx}" aria-label="Remove ${item.name}">${UI.ICONS.close}</button>
        </div>
      `).join('');

      const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const delivery = subtotal >= 35 ? 0 : 4.50;
      const tax = subtotal * 0.05;
      const total = subtotal + delivery + tax;

      summaryEl.innerHTML = `
        <div class="summary-row"><span>Subtotal</span><span>${UI.formatPrice(subtotal)}</span></div>
        <div class="summary-row"><span>Local Delivery ${subtotal >= 35 ? '(Free over $35)' : ''}</span><span>${delivery === 0 ? 'Free' : UI.formatPrice(delivery)}</span></div>
        <div class="summary-row"><span>Bakery Tax (5%)</span><span>${UI.formatPrice(tax)}</span></div>
        <div class="summary-row summary-total"><span>Total</span><span>${UI.formatPrice(total)}</span></div>
      `;
    }

    listEl.addEventListener('click', e => {
      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const cart = getCart();
        const idx = Number(qtyBtn.dataset.idx);
        const delta = Number(qtyBtn.dataset.qtyDelta);
        if (cart[idx]) {
          cart[idx].qty += delta;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
          saveCart(cart);
          renderCart();
        }
        return;
      }

      const remBtn = e.target.closest('[data-remove-idx]');
      if (remBtn) {
        const cart = getCart();
        cart.splice(Number(remBtn.dataset.removeIdx), 1);
        saveCart(cart);
        renderCart();
        showToast('Item removed from cart');
      }
    });

    checkoutForm?.addEventListener('submit', e => {
      e.preventDefault();
      const cart = getCart();
      if (!cart.length) {
        showToast('Please add items to your cart before checking out');
        return;
      }
      const name = document.getElementById('checkoutName');
      const phone = document.getElementById('checkoutPhone');
      const address = document.getElementById('checkoutAddress');
      const date = document.getElementById('deliveryDate');

      let ok = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) ok = false;
      };
      setErr('errCheckoutName', name.value.trim().length < 2 ? 'Enter recipient name.' : '');
      setErr('errCheckoutPhone', phone.value.trim().length < 7 ? 'Enter a valid contact number.' : '');
      setErr('errCheckoutAddress', address.value.trim().length < 6 ? 'Enter full Ludhiana delivery address.' : '');
      setErr('errCheckoutDate', !date.value ? 'Select a delivery date.' : '');
      if (!ok) return;

      const orderId = 'HB-' + Math.floor(100000 + Math.random() * 900000);
      saveCart([]);
      renderCart();
      checkoutForm.reset();

      openModal(`
        <div style="text-align:center;padding:12px 0;">
          <span class="eyebrow-label">Order Confirmed</span>
          <h2 style="font-size:2.1rem;margin-bottom:10px;">Sweetness is on the way!</h2>
          <p style="color:var(--text-muted);margin-bottom:20px;">Order <strong>#${orderId}</strong> has been received by our Ludhiana bakehouse for <strong>${date.value}</strong>.</p>
          <a href="menu.html" class="btn btn-primary">Continue Exploring →</a>
        </div>
      `);
    });

    renderCart();
  }

  /* ==========================================================================
     PAGE 8: CUSTOM CAKE ORDER WIZARD
     ========================================================================== */
  function initCustomOrderPage() {
    const wizard = document.getElementById('customCakeWizard');
    if (!wizard) return;

    const state = {
      step: 1,
      flavor: 'Belgian Chocolate Truffle',
      size: '1 Kg (Serves 10–12)',
      sizePrice: 54,
      shape: 'Classic Round',
      message: '',
      deliveryDate: '',
      referenceName: ''
    };

    const dateEl = document.getElementById('customCakeDate');
    if (dateEl) {
      const minDate = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0];
      dateEl.min = minDate;
      dateEl.value = minDate;
      state.deliveryDate = minDate;
    }

    function syncWizard() {
      document.querySelectorAll('[data-wizard-step]').forEach(el => {
        el.classList.toggle('active', Number(el.dataset.wizardStep) <= state.step);
      });
      document.querySelectorAll('[data-step-panel]').forEach(panel => {
        panel.style.display = Number(panel.dataset.stepPanel) === state.step ? 'block' : 'none';
      });
      const summary = document.getElementById('customCakePricePreview');
      if (summary) summary.textContent = UI.formatPrice(state.sizePrice);
    }

    wizard.addEventListener('click', e => {
      const tile = e.target.closest('[data-option-group]');
      if (tile) {
        const group = tile.dataset.optionGroup;
        document.querySelectorAll(`[data-option-group="${group}"]`).forEach(t => t.classList.remove('selected'));
        tile.classList.add('selected');
        state[group] = tile.dataset.optionValue;
        if (tile.dataset.optionPrice) state.sizePrice = Number(tile.dataset.optionPrice);
        syncWizard();
      }
    });

    document.getElementById('step1Next')?.addEventListener('click', () => { state.step = 2; syncWizard(); });
    document.getElementById('step2Prev')?.addEventListener('click', () => { state.step = 1; syncWizard(); });
    document.getElementById('step2Next')?.addEventListener('click', () => { state.step = 3; syncWizard(); });
    document.getElementById('step3Prev')?.addEventListener('click', () => { state.step = 2; syncWizard(); });

    const fileInput = document.getElementById('customCakeRef');
    const previewImg = document.getElementById('customRefPreview');
    fileInput?.addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      state.referenceName = file.name;
      const reader = new FileReader();
      reader.onload = ev => {
        if (previewImg) {
          previewImg.src = ev.target.result;
          previewImg.style.display = 'block';
        }
      };
      reader.readAsDataURL(file);
    });

    wizard.addEventListener('submit', e => {
      e.preventDefault();
      state.message = document.getElementById('customCakeMsg')?.value.trim() || 'Happy Celebration!';
      state.deliveryDate = document.getElementById('customCakeDate')?.value || state.deliveryDate;

      addToCart(null, {
        customItem: {
          key: 'custom-' + Date.now(),
          id: 'custom-cake',
          name: `Custom ${state.flavor} Cake`,
          size: `${state.size} · ${state.shape} · "${state.message}"`,
          price: state.sizePrice,
          image: 'images/red-velvet-cake.jpg',
          qty: 1
        }
      });

      setTimeout(() => {
        window.location.href = 'cart.html';
      }, 850);
    });

    syncWizard();
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    mountChrome();
    initHomePage();
    initMenuPage();
    initSpecialsPage();
    initStoryPage();
    initGalleryPage();
    initContactPage();
    initCartPage();
    initCustomOrderPage();
  });
})();
