'use strict';

/**
 * Main UI controller: sticky header, accessible mobile nav, scroll reveal,
 * and XSS-safe DOM-rendered package details modal with keyboard focus trap.
 */
(function initApp(global) {
  const ns = global.NovaDigital || {};
  const config = ns.config;
  const packages = ns.packages || {};

  /* ---------- Sticky Header ---------- */
  const header = document.getElementById('header');
  if (header) {
    const syncHeaderState = () => {
      header.classList.toggle('scrolled', window.scrollY > 30);
    };
    window.addEventListener('scroll', syncHeaderState, { passive: true });
    syncHeaderState();
  }

  /* ---------- Accessible Mobile Menu ---------- */
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  function setMenuOpen(isOpen) {
    if (!burger || !navLinks) return;
    navLinks.classList.toggle('open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.textContent = isOpen ? '✕' : '☰';
  }

  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const nextState = !navLinks.classList.contains('open');
      setMenuOpen(nextState);
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (event) => {
      if (
        navLinks.classList.contains('open') &&
        !navLinks.contains(event.target) &&
        !burger.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach((el) => observer.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('in'));
    }
  }

  /* ---------- Active Navigation Link Highlight ---------- */
  const navAnchors = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navAnchors.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ---------- Safe DOM Helper (Zero innerHTML) ---------- */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /* ---------- Package Details Modal ---------- */
  const backdrop = document.getElementById('pkgBackdrop');
  const modalBox = backdrop ? backdrop.querySelector('.pkg-modal') : null;
  const badgeEl = document.getElementById('pkgBadge');
  const titleEl = document.getElementById('pkgTitle');
  const bodyEl = document.getElementById('pkgBody');
  const footPriceEl = document.getElementById('pkgFootPrice');
  const footHintEl = document.getElementById('pkgFootHint');
  const waBtn = document.getElementById('pkgWaBtn');
  const closeBtn = document.getElementById('pkgClose');
  const tabBtns = Array.from(document.querySelectorAll('[data-pkg-tab]'));

  let lastTriggerEl = null;

  function syncModalTabs(activeKey) {
    tabBtns.forEach((tab) => {
      const isActive = tab.dataset.pkgTab === activeKey;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });
  }

  function renderPackageBody(pkg) {
    const fragment = document.createDocumentFragment();

    if (pkg.intro) {
      fragment.appendChild(createEl('p', 'pkg-intro', pkg.intro));
    }

    pkg.items.forEach((item) => {
      const card = createEl('div', 'pkg-item');
      card.appendChild(createEl('h4', '', item.t));

      if (item.d) {
        card.appendChild(createEl('p', '', item.d));
      }

      if (Array.isArray(item.list) && item.list.length > 0) {
        const ul = createEl('ul');
        item.list.forEach((point) => {
          ul.appendChild(createEl('li', '', point));
        });
        card.appendChild(ul);
      }

      if (item.sub) {
        card.appendChild(createEl('p', 'pkg-sub', item.sub));
      }

      fragment.appendChild(card);
    });

    if (pkg.adBudget) {
      const budgetBox = createEl('div', 'pkg-budget');
      budgetBox.appendChild(createEl('h4', '', 'অ্যাড বাজেট সম্পর্কে:'));
      budgetBox.appendChild(createEl('p', '', pkg.adBudget.lead));

      const ol = createEl('ol');
      pkg.adBudget.opts.forEach((opt) => {
        ol.appendChild(createEl('li', '', opt));
      });
      budgetBox.appendChild(ol);
      fragment.appendChild(budgetBox);
    }

    if (Array.isArray(pkg.notes) && pkg.notes.length > 0) {
      const notesBox = createEl('div', 'pkg-notes');
      notesBox.appendChild(createEl('h4', '', 'কিছু গুরুত্বপূর্ণ বিষয়:'));

      const ul = createEl('ul');
      pkg.notes.forEach((note) => {
        ul.appendChild(createEl('li', '', note));
      });
      notesBox.appendChild(ul);
      fragment.appendChild(notesBox);
    }

    bodyEl.replaceChildren(fragment);
  }

  function openPackageModal(key, triggerEl) {
    if (!backdrop || !Object.prototype.hasOwnProperty.call(packages, key)) {
      return;
    }

    const pkg = packages[key];
    const wasAlreadyOpen = backdrop.classList.contains('open');
    if (!wasAlreadyOpen) {
      lastTriggerEl = triggerEl || document.activeElement;
    }

    syncModalTabs(key);
    badgeEl.textContent = pkg.badge;
    titleEl.textContent = pkg.title;
    footPriceEl.textContent = pkg.cost;
    footHintEl.textContent = pkg.footHint;
    waBtn.href = config ? config.buildWhatsAppUrl(pkg.waText) : '#contact';

    renderPackageBody(pkg);
    bodyEl.scrollTop = 0;

    if (!wasAlreadyOpen) {
      backdrop.classList.add('open');
      backdrop.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');

      if (closeBtn) {
        closeBtn.focus();
      }
    }
  }

  function closePackageModal() {
    if (!backdrop || !backdrop.classList.contains('open')) return;

    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function handleModalFocusTrap(event) {
    if (event.key !== 'Tab' || !modalBox) return;
    const focusable = modalBox.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.querySelectorAll('[data-pkg]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openPackageModal(btn.dataset.pkg, btn);
    });
  });

  tabBtns.forEach((tab) => {
    tab.addEventListener('click', () => {
      openPackageModal(tab.dataset.pkgTab, null);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closePackageModal);
  }

  if (backdrop) {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closePackageModal();
      }
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (backdrop && backdrop.classList.contains('open')) {
        closePackageModal();
      } else if (navLinks && navLinks.classList.contains('open')) {
        setMenuOpen(false);
        if (burger) burger.focus();
      }
      return;
    }

    if (backdrop && backdrop.classList.contains('open')) {
      handleModalFocusTrap(event);
    }
  });

  /* ---------- Optional Hash Deep-Link (#pkg-basic / #pkg-premium / #pkg-super) ---------- */
  const hashMatch = /^#pkg-(basic|premium|super)$/.exec(window.location.hash);
  if (hashMatch) {
    openPackageModal(hashMatch[1], null);
  }
})(window);
