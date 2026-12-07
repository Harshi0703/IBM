/**
 * Hitchin Bakery — Reusable UI Components (Header, Footer, Newsletter, Product Card, Quick View, Toast)
 */

window.BAKERY_COMPONENTS = (function () {
  const { brand } = window.BAKERY_DATA;

  const ICONS = {
    wheat: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 22V8"/>
      <path d="M12 8c-2.5 0-4.5-2-4.5-4.5C10 3.5 12 5.5 12 8Z"/>
      <path d="M12 8c2.5 0 4.5-2 4.5-4.5C14 3.5 12 5.5 12 8Z"/>
      <path d="M12 13c-2.5 0-4.5-2-4.5-4.5C10 8.5 12 10.5 12 13Z"/>
      <path d="M12 13c2.5 0 4.5-2 4.5-4.5C14 8.5 12 10.5 12 13Z"/>
      <path d="M12 18c-2.5 0-4.5-2-4.5-4.5C10 13.5 12 15.5 12 18Z"/>
      <path d="M12 18c2.5 0 4.5-2 4.5-4.5C14 13.5 12 15.5 12 18Z"/>
    </svg>`,
    search: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    cart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    heart: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    menu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    pin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    sparkle: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z"/></svg>`,
    arrowUp: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`
  };

  function getCurrentPage() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    return file === '' ? 'index.html' : file;
  }

  function renderLogo(light = false) {
    return `
      <a href="index.html" class="brand-logo ${light ? 'brand-logo--light' : ''}" aria-label="${brand.fullName} Home">
        <span style="color: ${light ? 'var(--accent)' : 'var(--accent-deep)'}; display:inline-flex;">${ICONS.wheat}</span>
        <span class="brand-logo-text">
          <span class="brand-name-script">${brand.name}</span>
          <span class="brand-sub-label">BAKERY</span>
        </span>
      </a>
    `;
  }

  function renderHeader() {
    const active = getCurrentPage();
    const isMenuActive = active === 'menu.html' || active === 'custom-order.html';

    return `
      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          ${renderLogo(false)}

          <nav class="main-nav" aria-label="Main Navigation">
            <ul class="nav-list">
              <li class="nav-item">
                <a href="index.html" class="nav-link ${active === 'index.html' ? 'active' : ''}">Home</a>
              </li>
              <li class="nav-item">
                <a href="menu.html" class="nav-link ${isMenuActive ? 'active' : ''}" aria-haspopup="true">
                  Menu ${ICONS.chevronDown}
                </a>
                <div class="nav-dropdown" role="menu">
                  <a href="menu.html" class="dropdown-link" role="menuitem">All Bakery Treats <span>→</span></a>
                  <a href="menu.html?cat=Cakes" class="dropdown-link" role="menuitem">Signature Cakes</a>
                  <a href="menu.html?cat=Pastries" class="dropdown-link" role="menuitem">Fresh Pastries</a>
                  <a href="menu.html?cat=Cookies" class="dropdown-link" role="menuitem">Artisan Cookies</a>
                  <a href="menu.html?cat=Breads" class="dropdown-link" role="menuitem">Sourdough &amp; Breads</a>
                  <a href="menu.html?cat=Coffee" class="dropdown-link" role="menuitem">Coffee &amp; Espresso</a>
                  <a href="menu.html?cat=Beverages" class="dropdown-link" role="menuitem">Cold Beverages</a>
                  <a href="custom-order.html" class="dropdown-link" role="menuitem" style="font-weight:600;color:var(--accent-deep);">Custom Cake Order ✦</a>
                </div>
              </li>
              <li class="nav-item">
                <a href="specials.html" class="nav-link ${active === 'specials.html' ? 'active' : ''}">Our Specials</a>
              </li>
              <li class="nav-item">
                <a href="story.html" class="nav-link ${active === 'story.html' ? 'active' : ''}">Our Story</a>
              </li>
              <li class="nav-item">
                <a href="gallery.html" class="nav-link ${active === 'gallery.html' ? 'active' : ''}">Gallery</a>
              </li>
              <li class="nav-item">
                <a href="contact.html" class="nav-link ${active === 'contact.html' ? 'active' : ''}">Contact</a>
              </li>
            </ul>
          </nav>

          <div class="header-actions">
            <button type="button" class="header-icon-btn" id="headerSearchToggle" aria-label="Search menu">
              ${ICONS.search}
            </button>
            <a href="cart.html" class="header-icon-btn" aria-label="View shopping cart">
              ${ICONS.cart}
              <span class="cart-badge" id="headerCartBadge">0</span>
            </a>
            <a href="menu.html" class="btn btn-primary btn-sm header-order-btn">Order Online →</a>
            <button type="button" class="mobile-menu-toggle" id="mobileMenuOpen" aria-label="Open navigation menu">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <div class="header-search-bar" id="headerSearchBar" aria-hidden="true">
        <form class="header-search-form" id="headerSearchForm">
          ${ICONS.search}
          <input type="search" class="header-search-input" id="headerSearchInput" placeholder="Search Chocolate Truffle, Croissant, Red Velvet..." aria-label="Search bakery treats" />
          <button type="submit" class="btn btn-primary btn-sm">Find →</button>
          <button type="button" class="header-icon-btn" id="headerSearchClose" aria-label="Close search">${ICONS.close}</button>
        </form>
      </div>

      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-backdrop" id="mobileDrawerBackdrop"></div>
        <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile Navigation">
          <div class="mobile-drawer-header">
            ${renderLogo(false)}
            <button type="button" class="header-icon-btn" id="mobileMenuClose" aria-label="Close navigation menu">${ICONS.close}</button>
          </div>
          <nav class="mobile-nav-list">
            <a href="index.html" class="mobile-nav-link ${active === 'index.html' ? 'active' : ''}">Home</a>
            <a href="menu.html" class="mobile-nav-link ${active === 'menu.html' ? 'active' : ''}">Our Menu</a>
            <a href="specials.html" class="mobile-nav-link ${active === 'specials.html' ? 'active' : ''}">Our Specials</a>
            <a href="story.html" class="mobile-nav-link ${active === 'story.html' ? 'active' : ''}">Our Story</a>
            <a href="gallery.html" class="mobile-nav-link ${active === 'gallery.html' ? 'active' : ''}">Gallery</a>
            <a href="custom-order.html" class="mobile-nav-link ${active === 'custom-order.html' ? 'active' : ''}">Custom Cake Order</a>
            <a href="contact.html" class="mobile-nav-link ${active === 'contact.html' ? 'active' : ''}">Contact</a>
            <a href="cart.html" class="mobile-nav-link ${active === 'cart.html' ? 'active' : ''}">Cart &amp; Checkout</a>
          </nav>
          <a href="menu.html" class="btn btn-primary" style="margin-top:auto;">Order Online →</a>
        </div>
      </div>
    `;
  }

  function renderNewsletterBanner() {
    return `
      <section class="newsletter-section">
        <div class="container">
          <div class="newsletter-banner reveal">
            <div>
              <h2 class="newsletter-title">Stay Sweet,<br>Stay Updated</h2>
            </div>
            <form class="newsletter-form" id="newsletterForm" novalidate>
              <label for="newsletterEmail" class="sr-only">Email address</label>
              <input type="email" id="newsletterEmail" class="newsletter-input" placeholder="Enter your email address" required />
              <button type="submit" class="newsletter-submit">Subscribe →</button>
            </form>
            <div class="newsletter-art">
              <div class="newsletter-art-frame">
                <img src="images/coffee-macaron.jpg" alt="Warm cappuccino latte art and strawberry macaron" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter() {
    return `
      <footer class="site-footer">
        <div class="footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path fill="#3B1F14" d="M0,44 C240,84 480,4 720,42 C960,80 1200,12 1440,46 L1440,80 L0,80 Z"></path>
          </svg>
        </div>

        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand-block">
              ${renderLogo(true)}
              <p class="footer-tagline">${brand.tagline}</p>
              <span class="footer-est">EST. ${brand.estYear}</span>
            </div>

            <div>
              <h3 class="footer-col-title">Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="menu.html">Menu</a></li>
                <li><a href="specials.html">Our Specials</a></li>
                <li><a href="story.html">Our Story</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-col-title">Help &amp; Support</h3>
              <ul class="footer-links">
                <li><button type="button" data-policy="faq">FAQ</button></li>
                <li><button type="button" data-policy="terms">Terms &amp; Conditions</button></li>
                <li><button type="button" data-policy="privacy">Privacy Policy</button></li>
                <li><button type="button" data-policy="shipping">Shipping Policy</button></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-col-title">Visit Us</h3>
              <div class="footer-contact-list">
                <div class="footer-contact-item">${ICONS.pin}<span>${brand.address}</span></div>
                <div class="footer-contact-item">${ICONS.phone}<span>${brand.phone}</span></div>
                <div class="footer-contact-item">${ICONS.clock}<span>${brand.hours}</span></div>
              </div>
            </div>

            <div>
              <h3 class="footer-col-title">Follow Us</h3>
              <div class="social-circles">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="Facebook">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="Pinterest">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 20l4-9"/><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="social-circle" aria-label="YouTube">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${brand.fullName}. Baked fresh daily in Ludhiana.</span>
            <span>Handcrafted with love since ${brand.estYear} ✦</span>
          </div>
        </div>
      </footer>

      <button type="button" class="back-to-top" id="backToTop" aria-label="Back to top">
        ${ICONS.arrowUp}
      </button>

      <div class="toast-container" id="toastContainer" aria-live="polite"></div>

      <div class="modal-overlay" id="globalModal" aria-hidden="true" role="dialog" aria-modal="true">
        <div class="modal-dialog" id="globalModalBody"></div>
      </div>
    `;
  }

  function formatPrice(val) {
    return `${brand.currency}${Number(val).toFixed(2)}`;
  }

  function renderProductCard(product, options = {}) {
    const { showDescription = false, showWishlist = false, showBadge = false, wishlistIds = [] } = options;
    const isFav = wishlistIds.includes(product.id);
    const badgeClass = product.badge && product.badge.toLowerCase().includes('new') ? 'product-badge--new' : '';

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-arch-media" data-quickview="${product.id}" tabindex="0" role="button" aria-label="Quick view ${product.name}">
          ${showBadge && product.badge ? `<span class="product-badge ${badgeClass}">${product.badge}</span>` : ''}
          ${showWishlist ? `
            <button type="button" class="wishlist-btn ${isFav ? 'active' : ''}" data-wishlist="${product.id}" aria-label="Toggle wishlist for ${product.name}">
              ${ICONS.heart}
            </button>
          ` : ''}
          <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='images/chocolate-truffle-cake.jpg'" />
        </div>
        <div class="product-card-body">
          <div class="product-card-info">
            <h3 class="product-title" data-quickview="${product.id}">${product.name}</h3>
            ${showDescription ? `<p class="product-desc-short">${product.description}</p>` : ''}
            <div class="product-price">${formatPrice(product.price)}</div>
          </div>
          <button type="button" class="btn-cart-round" data-add-cart="${product.id}" aria-label="Add ${product.name} to cart">
            ${ICONS.cart}
          </button>
        </div>
      </article>
    `;
  }

  return {
    ICONS,
    renderHeader,
    renderNewsletterBanner,
    renderFooter,
    renderProductCard,
    formatPrice
  };
})();
