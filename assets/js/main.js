/**
 * ABC Handlooms — Main Vanilla ES6+ Script
 * Handles navigation, dropdowns, enquiry shortlist drawer,
 * collection filtering/sorting, product detail rendering,
 * contact form validation, smooth scroll, and scroll reveals.
 */

(() => {
  const { COLLECTIONS, PRODUCTS, formatINR } = window.ABCCatalog;
  const STORAGE_KEY = 'abc_handlooms_enquiry_bag';

  /* ==========================================================================
     Shared Helpers
     ========================================================================== */
  function getEnquiryBag() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveEnquiryBag(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors in demo mode
    }
    updateBagCount();
    renderEnquiryDrawer();
  }

  function addToEnquiryBag(productId, selectedColor = '') {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const bag = getEnquiryBag();
    const colorLabel = selectedColor || (product.colors[0] ? product.colors[0].name : 'Standard');
    const existing = bag.find((item) => item.id === product.id && item.color === colorLabel);

    if (!existing) {
      bag.push({
        id: product.id,
        name: product.name,
        price: product.price,
        color: colorLabel
      });
      saveEnquiryBag(bag);
    }
    openEnquiryDrawer();
  }

  function removeFromEnquiryBag(index) {
    const bag = getEnquiryBag();
    bag.splice(index, 1);
    saveEnquiryBag(bag);
  }

  function updateBagCount() {
    const count = getEnquiryBag().length;
    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = String(count);
      el.setAttribute('aria-label', `${count} items in enquiry shortlist`);
    });
  }

  function renderMediaHTML(item, extraClass = '', eager = false) {
    const loadingAttr = eager ? 'eager' : 'lazy';
    const altText = item.alt || item.name || 'ABC Handlooms textile';
    return `
      <div class="media-frame ${extraClass}">
        <img src="${item.image}" alt="${altText}" loading="${loadingAttr}" decoding="async">
      </div>
    `;
  }

  function createProductCardHTML(product) {
    return `
      <article class="product-card reveal" data-product-id="${product.id}">
        <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-card__media" aria-label="View details for ${product.name}">
          ${renderMediaHTML(product)}
        </a>
        <div class="product-card__body">
          <div class="product-card__meta">
            <span class="product-card__category">${product.categoryLabel}</span>
            <span class="product-card__badge">${product.badge}</span>
          </div>
          <h3 class="product-card__title">
            <a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a>
          </h3>
          <p class="product-card__price">${formatINR(product.price)} <small>(Demo Price)</small></p>
          <p class="product-card__desc">${product.shortDesc}</p>
          <div class="product-card__actions">
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="btn btn--outline btn--sm">View Details</a>
            <button type="button" class="btn btn--primary btn--sm" data-enquire-id="${product.id}">Enquire Now</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ==========================================================================
     Navigation, Dropdowns & Mobile Drawer
     ========================================================================== */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    const mobileNav = document.getElementById('mobile-nav');
    const openMenuBtn = document.getElementById('open-mobile-menu');
    const closeMenuBtn = document.getElementById('close-mobile-menu');

    if (header) {
      const onScroll = () => {
        header.classList.toggle('is-scrolled', window.scrollY > 16);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    document.querySelectorAll('.nav-item--dropdown').forEach((item) => {
      const trigger = item.querySelector('.nav-dropdown-btn');
      if (!trigger) return;

      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (e) => {
        if (!item.contains(e.target)) {
          item.classList.remove('is-open');
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    });

    const setMobileOpen = (open) => {
      if (!mobileNav || !openMenuBtn) return;
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      openMenuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeMenuBtn) closeMenuBtn.focus();
    };

    if (openMenuBtn) openMenuBtn.addEventListener('click', () => setMobileOpen(true));
    if (closeMenuBtn) closeMenuBtn.addEventListener('click', () => setMobileOpen(false));
    if (mobileNav) {
      mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) setMobileOpen(false);
      });
    }

    document.querySelectorAll('[data-mobile-sub-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-mobile-sub-toggle');
        const sub = document.getElementById(targetId);
        if (!sub) return;
        const open = sub.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        closeEnquiryDrawer();
        document.querySelectorAll('.nav-item--dropdown.is-open').forEach((el) => {
          el.classList.remove('is-open');
          const btn = el.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* ==========================================================================
     Enquiry Shortlist Drawer
     ========================================================================== */
  function openEnquiryDrawer() {
    const backdrop = document.getElementById('enquiry-drawer-backdrop');
    if (!backdrop) return;
    renderEnquiryDrawer();
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeEnquiryDrawer() {
    const backdrop = document.getElementById('enquiry-drawer-backdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function renderEnquiryDrawer() {
    const container = document.getElementById('enquiry-drawer-items');
    const ctaLink = document.getElementById('enquiry-proceed-link');
    if (!container) return;

    const bag = getEnquiryBag();
    if (bag.length === 0) {
      container.innerHTML = `
        <p style="color: var(--color-muted); font-size: 0.94rem;">
          Your demonstration enquiry shortlist is currently empty. Click <strong>Enquire Now</strong> on any textile to shortlist it for a sample enquiry.
        </p>
      `;
      if (ctaLink) ctaLink.href = 'contact.html';
      return;
    }

    container.innerHTML = bag
      .map(
        (item, idx) => `
        <div class="enquiry-item">
          <div>
            <strong style="display:block; font-family: var(--font-serif); font-size:1.1rem;">${item.name}</strong>
            <span style="display:block; font-size:0.82rem; color: var(--color-muted);">Finish: ${item.color} &bull; ${formatINR(item.price)} (Demo)</span>
          </div>
          <button type="button" class="enquiry-item__remove" data-remove-enquiry="${idx}">Remove</button>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-remove-enquiry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeFromEnquiryBag(Number(btn.getAttribute('data-remove-enquiry')));
      });
    });

    if (ctaLink) {
      const names = bag.map((i) => `${i.name} (${i.color})`).join(', ');
      ctaLink.href = `contact.html?product=${encodeURIComponent(names)}`;
    }
  }

  function initEnquiryDrawer() {
    updateBagCount();
    document.querySelectorAll('[data-open-enquiry]').forEach((btn) => {
      btn.addEventListener('click', openEnquiryDrawer);
    });

    const closeBtn = document.getElementById('close-enquiry-drawer');
    const backdrop = document.getElementById('enquiry-drawer-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', closeEnquiryDrawer);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeEnquiryDrawer();
      });
    }

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-enquire-id]');
      if (!btn) return;
      const id = btn.getAttribute('data-enquire-id');
      const color = btn.getAttribute('data-enquire-color') || '';
      addToEnquiryBag(id, color);
    });
  }

  /* ==========================================================================
     Back to Top, Smooth Scroll & Reveal Animations
     ========================================================================== */
  function observeReveals() {
    const elements = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initScrollBehaviors() {
    const backTop = document.getElementById('back-to-top');
    if (backTop) {
      const toggleBackTop = () => {
        backTop.classList.toggle('is-visible', window.scrollY > 360);
      };
      window.addEventListener('scroll', toggleBackTop, { passive: true });
      toggleBackTop();

      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    observeReveals();
  }

  /* ==========================================================================
     Page Initializers
     ========================================================================== */
  function initHomePage() {
    const featuredGrid = document.getElementById('featured-products-grid');
    if (!featuredGrid) return;

    const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);
    featuredGrid.innerHTML = featured.map(createProductCardHTML).join('');
    observeReveals();
  }

  function initCollectionsPage() {
    const grid = document.getElementById('collections-product-grid');
    const pillsContainer = document.getElementById('category-filter-pills');
    const sortSelect = document.getElementById('product-sort');
    const countLabel = document.getElementById('catalog-count');
    if (!grid || !pillsContainer || !sortSelect) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get('category') || 'all';
    if (activeCategory !== 'all' && !COLLECTIONS.some((c) => c.id === activeCategory)) {
      activeCategory = 'all';
    }
    let activeSort = 'featured';

    const pillItems = [{ id: 'all', name: 'All Collections' }, ...COLLECTIONS];
    pillsContainer.innerHTML = pillItems
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${cat.id === activeCategory ? 'is-active' : ''}" data-category="${cat.id}">
          ${cat.name}
        </button>
      `
      )
      .join('');

    const renderGrid = () => {
      const list = activeCategory === 'all' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === activeCategory);

      if (activeSort === 'price-asc') {
        list.sort((a, b) => a.price - b.price);
      } else if (activeSort === 'price-desc') {
        list.sort((a, b) => b.price - a.price);
      } else if (activeSort === 'name-asc') {
        list.sort((a, b) => a.name.localeCompare(b.name));
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} demonstration ${list.length === 1 ? 'piece' : 'pieces'}`;
      }

      grid.innerHTML = list.map(createProductCardHTML).join('');
      observeReveals();
    };

    pillsContainer.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-category]');
      if (!pill) return;
      activeCategory = pill.getAttribute('data-category');
      pillsContainer.querySelectorAll('.filter-pill').forEach((btn) => {
        btn.classList.toggle('is-active', btn === pill);
      });
      renderGrid();
    });

    sortSelect.addEventListener('change', () => {
      activeSort = sortSelect.value;
      renderGrid();
    });

    renderGrid();
  }

  function initProductDetailPage() {
    const detailContainer = document.getElementById('product-detail-container');
    const relatedGrid = document.getElementById('related-products-grid');
    if (!detailContainer) return;

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

    document.title = `${product.name} | ABC Handlooms`;
    const breadcrumbName = document.getElementById('breadcrumb-product-name');
    if (breadcrumbName) breadcrumbName.textContent = product.name;

    let selectedColor = product.colors[0] ? product.colors[0].name : 'Standard';

    detailContainer.innerHTML = `
      <div>
        ${renderMediaHTML(product, 'media-frame--hero', true)}
      </div>
      <div>
        <span class="eyebrow">${product.categoryLabel}</span>
        <h1>${product.name}</h1>
        <p class="product-detail__price">${formatINR(product.price)} <span>(Fictional Demo Price &bull; Enquiry Only)</span></p>
        <p>${product.description}</p>

        <div style="margin-top: 1.5rem;">
          <strong style="font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.1em;">Available Demo Finishes: <span id="selected-color-label">${selectedColor}</span></strong>
          <div class="color-swatches" role="radiogroup" aria-label="Available finishes">
            ${product.colors
              .map(
                (c, idx) => `
                <button type="button" class="swatch-btn ${idx === 0 ? 'is-active' : ''}" data-swatch-name="${c.name}" aria-pressed="${idx === 0}">
                  <span class="swatch-dot" style="background-color: ${c.hex};"></span>
                  <span>${c.name}</span>
                </button>
              `
              )
              .join('')}
          </div>
        </div>

        <dl class="product-specs">
          <div class="product-specs__row">
            <dt>Fabric Composition</dt>
            <dd>${product.fabric}</dd>
          </div>
          <div class="product-specs__row">
            <dt>Weave Technique</dt>
            <dd>${product.weave}</dd>
          </div>
          <div class="product-specs__row">
            <dt>Dimensions</dt>
            <dd>${product.dimensions}</dd>
          </div>
          <div class="product-specs__row">
            <dt>Care Guidance</dt>
            <dd>${product.care}</dd>
          </div>
        </dl>

        <div class="demo-notice-box">
          <strong>Portfolio Demonstration Notice:</strong> This product showcase is fictional. No real checkout or payment processing is active. Use the button below to test the enquiry shortlist or proceed to the demo contact form.
        </div>

        <div class="hero__actions">
          <button type="button" class="btn btn--primary" id="detail-enquire-btn" data-enquire-id="${product.id}" data-enquire-color="${selectedColor}">
            Add to Enquiry Shortlist
          </button>
          <a href="contact.html?product=${encodeURIComponent(product.name)}" class="btn btn--outline">Send Direct Enquiry</a>
        </div>
      </div>
    `;

    detailContainer.querySelectorAll('[data-swatch-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedColor = btn.getAttribute('data-swatch-name');
        detailContainer.querySelectorAll('[data-swatch-name]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        const label = document.getElementById('selected-color-label');
        const enquireBtn = document.getElementById('detail-enquire-btn');
        if (label) label.textContent = selectedColor;
        if (enquireBtn) enquireBtn.setAttribute('data-enquire-color', selectedColor);
      });
    });

    if (relatedGrid) {
      const related = PRODUCTS.filter((p) => p.id !== product.id)
        .sort((a, b) => (a.category === product.category ? -1 : 1))
        .slice(0, 3);
      relatedGrid.innerHTML = related.map(createProductCardHTML).join('');
      observeReveals();
    }
  }

  function initContactPage() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');
    const statusBox = document.getElementById('contact-form-status');

    const params = new URLSearchParams(window.location.search);
    const prefillProduct = params.get('product');
    if (prefillProduct && subjectInput && messageInput) {
      subjectInput.value = `Demo Enquiry: ${prefillProduct}`;
      messageInput.value = `Hello ABC Handlooms Team,\n\nI would like to submit a demonstration enquiry regarding: ${prefillProduct}.\n\nPlease share fictional lookbook details.`;
    }

    const validators = {
      'contact-name': (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
      'contact-email': (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
      'contact-phone': (v) => {
        const digits = v.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15
          ? ''
          : 'Please enter a valid 10 to 15 digit phone number.';
      },
      'contact-subject': (v) => (v.trim().length >= 3 ? '' : 'Please enter a brief subject.'),
      'contact-message': (v) => (v.trim().length >= 10 ? '' : 'Please write a message of at least 10 characters.')
    };

    const validateField = (id) => {
      const input = document.getElementById(id);
      const errEl = document.getElementById(`${id}-error`);
      if (!input || !errEl || !validators[id]) return true;

      const msg = validators[id](input.value);
      errEl.textContent = msg;
      input.classList.toggle('is-invalid', Boolean(msg));
      return !msg;
    };

    Object.keys(validators).forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('blur', () => validateField(id));
        el.addEventListener('input', () => {
          if (el.classList.contains('is-invalid')) validateField(id);
        });
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = Object.keys(validators).map(validateField).every(Boolean);
      if (!allValid) {
        const firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nameVal = document.getElementById('contact-name').value.trim();
      if (statusBox) {
        statusBox.className = 'form-status is-success';
        statusBox.innerHTML = `
          <strong>Demonstration Form Validated:</strong> Thank you, ${nameVal}. Your sample enquiry passed client-side validation. Because <strong>ABC Handlooms</strong> is a fictional portfolio demonstration website, no data has been transmitted to a server or real business.
        `;
      }
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initEnquiryDrawer();
    initScrollBehaviors();
    initHomePage();
    initCollectionsPage();
    initProductDetailPage();
    initContactPage();
  });
})();
