/**
 * THE FEIJOA — Frontend Interactive Script
 * Pure vanilla JavaScript (no external dependencies, frontend-only).
 */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. STICKY HEADER & ACTIVE SECTION SCROLL-SPY
     ======================================================================== */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = Array.from(document.querySelectorAll('main section[id]'));

  const updateHeaderState = () => {
    if (!header) return;
    const shouldBeScrolled = window.scrollY > 24;
    if (header.classList.contains('is-scrolled') !== shouldBeScrolled) {
      header.classList.toggle('is-scrolled', shouldBeScrolled);
    }
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  if ('IntersectionObserver' in window && observedSections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      {
        rootMargin: '-38% 0px -52% 0px',
        threshold: 0.01,
      }
    );

    observedSections.forEach((section) => spyObserver.observe(section));
  }

  /* ========================================================================
     2. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-link, .mobile-cta'));

  const setDrawerOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('is-open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 960 && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
      }
    });
  }

  /* ========================================================================
     3. HERO SUBTLE POINTER PARALLAX
     ======================================================================== */
  const heroSculpture = document.getElementById('hero-sculpture');
  const heroSection = document.getElementById('home');

  if (heroSculpture && heroSection && !prefersReducedMotion) {
    heroSection.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = heroSection.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width - 0.5;
      const relY = (event.clientY - rect.top) / rect.height - 0.5;
      heroSculpture.style.setProperty('--parallax-x', `${(relX * 18).toFixed(2)}px`);
      heroSculpture.style.setProperty('--parallax-y', `${(relY * 18).toFixed(2)}px`);
    });

    heroSection.addEventListener('pointerleave', () => {
      heroSculpture.style.setProperty('--parallax-x', '0px');
      heroSculpture.style.setProperty('--parallax-y', '0px');
    });
  }

  /* ========================================================================
     4. SCROLL-TRIGGERED REVEAL ANIMATIONS
     ======================================================================== */
  const revealItems = Array.from(document.querySelectorAll('.reveal-up'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     5. INTERACTIVE SERVICES (ACCORDIONS + PRE-SELECT CTA)
     ======================================================================== */
  const serviceToggles = Array.from(document.querySelectorAll('.service-details-toggle'));

  serviceToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const panelId = toggle.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!panel) return;

      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
    });
  });

  const serviceCtas = Array.from(document.querySelectorAll('[data-select-service]'));
  const fullNameInput = document.getElementById('full_name');

  serviceCtas.forEach((cta) => {
    cta.addEventListener('click', () => {
      const serviceName = cta.getAttribute('data-select-service');
      if (!serviceName) return;

      const targetCheckbox = document.querySelector(
        `input[name="services[]"][value="${CSS.escape(serviceName)}"]`
      );

      if (targetCheckbox) {
        targetCheckbox.checked = true;
        targetCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
      }

      if (fullNameInput) {
        window.setTimeout(() => {
          fullNameInput.focus({ preventScroll: true });
        }, 550);
      }
    });
  });

  /* ========================================================================
     6. WHY CHOOSE US — FIVE-PART COMPASS INTERACTION
     ======================================================================== */
  const whyCards = Array.from(document.querySelectorAll('.why-card'));
  const compassRotor = document.querySelector('.why-compass .compass-rotor');

  if (whyCards.length && compassRotor && !prefersReducedMotion) {
    whyCards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        const angle = (index % 5) * 72;
        compassRotor.style.transform = `rotate(${angle}deg)`;
      });
    });
  }

  /* ========================================================================
     7. INTERACTIVE PROCESS TIMELINE
     ======================================================================== */
  const processSteps = Array.from(document.querySelectorAll('.process-step'));
  const processProgress = document.getElementById('process-progress');

  const activateProcessStep = (stepIndex) => {
    if (!processSteps.length) return;
    processSteps.forEach((step, idx) => {
      const isSelected = idx === stepIndex;
      step.classList.toggle('is-active', isSelected);
      step.setAttribute('aria-pressed', String(isSelected));
    });

    if (processProgress) {
      const pct = (stepIndex / Math.max(1, processSteps.length - 1)) * 100;
      processProgress.style.width = `${pct}%`;
    }
  };

  processSteps.forEach((step, index) => {
    step.addEventListener('click', () => activateProcessStep(index));
  });

  /* ========================================================================
     8. CONTACT FORM VALIDATION & FRONTEND SUBMISSION HANDLING
     ======================================================================== */
  const inquiryForm = document.getElementById('project-inquiry-form');
  const successPanel = document.getElementById('form-success-panel');
  const successSummary = document.getElementById('success-summary');
  const resetInquiryBtn = document.getElementById('reset-inquiry-btn');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const setFieldError = (fieldId, message) => {
    const errorEl = document.getElementById(`error-${fieldId}`);
    const inputEl = document.getElementById(fieldId);
    const wrapper = inputEl ? inputEl.closest('.form-field') : null;

    if (errorEl) errorEl.textContent = message;
    if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
    if (inputEl) inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
  };

  const isValidOptionalUrl = (value) => {
    if (!value) return true;
    const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    try {
      const parsed = new URL(candidate);
      return Boolean(parsed.hostname && parsed.hostname.includes('.'));
    } catch {
      return false;
    }
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  if (inquiryForm && successPanel && successSummary) {
    // Live error clearing
    ['full_name', 'email', 'website', 'budget', 'timeline', 'project_details'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const eventName = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(eventName, () => setFieldError(id, ''));
    });

    const serviceCheckboxes = Array.from(inquiryForm.querySelectorAll('input[name="services[]"]'));
    serviceCheckboxes.forEach((cb) => {
      cb.addEventListener('change', () => {
        const err = document.getElementById('error-services');
        if (err) err.textContent = '';
      });
    });

    inquiryForm.addEventListener('submit', (event) => {
      // Frontend-only phase: prevent any real network request or page reload
      event.preventDefault();

      const fullName = inquiryForm.full_name.value.trim();
      const companyName = inquiryForm.company_name.value.trim();
      const email = inquiryForm.email.value.trim();
      const phone = inquiryForm.phone.value.trim();
      const website = inquiryForm.website.value.trim();
      const selectedServices = serviceCheckboxes.filter((cb) => cb.checked).map((cb) => cb.value);
      const budget = inquiryForm.budget.value;
      const timeline = inquiryForm.timeline.value;
      const details = inquiryForm.project_details.value.trim();

      let isValid = true;
      let firstInvalidEl = null;

      const flagError = (fieldId, msg, focusEl) => {
        setFieldError(fieldId, msg);
        isValid = false;
        if (!firstInvalidEl && focusEl) firstInvalidEl = focusEl;
      };

      if (fullName.length < 2) {
        flagError('full_name', 'Please enter your full name.', inquiryForm.full_name);
      } else {
        setFieldError('full_name', '');
      }

      if (!emailRegex.test(email)) {
        flagError('email', 'Please enter a valid email address.', inquiryForm.email);
      } else {
        setFieldError('email', '');
      }

      if (!isValidOptionalUrl(website)) {
        flagError('website', 'Please enter a valid website URL (e.g., https://example.com).', inquiryForm.website);
      } else {
        setFieldError('website', '');
      }

      const servicesError = document.getElementById('error-services');
      if (selectedServices.length === 0) {
        if (servicesError) servicesError.textContent = 'Please select at least one service.';
        isValid = false;
        if (!firstInvalidEl) firstInvalidEl = serviceCheckboxes[0];
      } else if (servicesError) {
        servicesError.textContent = '';
      }

      if (!budget) {
        flagError('budget', 'Please choose an estimated budget range.', inquiryForm.budget);
      } else {
        setFieldError('budget', '');
      }

      if (!timeline) {
        flagError('timeline', 'Please choose a project timeline.', inquiryForm.timeline);
      } else {
        setFieldError('timeline', '');
      }

      if (details.length < 12) {
        flagError(
          'project_details',
          'Please share a brief overview of your project (at least 12 characters).',
          inquiryForm.project_details
        );
      } else {
        setFieldError('project_details', '');
      }

      if (!isValid) {
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      /*
       * PHASE 2 BACKEND HOOK:
       * When PHP backend processing is added, replace the preview transition below
       * with a fetch(inquiryForm.dataset.backendReady, { method: 'POST', body: new FormData(inquiryForm) }) call.
       */

      const summaryRows = [
        `<div><strong>Name:</strong> ${escapeHtml(fullName)}</div>`,
        companyName ? `<div><strong>Company:</strong> ${escapeHtml(companyName)}</div>` : '',
        `<div><strong>Email:</strong> ${escapeHtml(email)}</div>`,
        phone ? `<div><strong>Phone:</strong> ${escapeHtml(phone)}</div>` : '',
        website ? `<div><strong>Website:</strong> ${escapeHtml(website)}</div>` : '',
        `<div><strong>Services:</strong> ${escapeHtml(selectedServices.join(', '))}</div>`,
        `<div><strong>Budget:</strong> ${escapeHtml(budget)}</div>`,
        `<div><strong>Timeline:</strong> ${escapeHtml(timeline)}</div>`,
      ].filter(Boolean);

      successSummary.innerHTML = summaryRows.join('');
      inquiryForm.hidden = true;
      successPanel.hidden = false;
      successPanel.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    if (resetInquiryBtn) {
      resetInquiryBtn.addEventListener('click', () => {
        inquiryForm.reset();
        inquiryForm.hidden = false;
        successPanel.hidden = true;
        if (fullNameInput) fullNameInput.focus();
      });
    }
  }

  /* ========================================================================
     9. FOOTER LEGAL MODALS & COPYRIGHT YEAR
     ======================================================================== */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const modalTriggers = Array.from(document.querySelectorAll('[data-modal-target]'));
  let lastFocusedTrigger = null;

  const closeAllModals = () => {
    document.querySelectorAll('.legal-modal').forEach((modal) => {
      modal.hidden = true;
    });
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.getAttribute('data-modal-target');
      const modal = targetId ? document.getElementById(targetId) : null;
      if (!modal) return;

      lastFocusedTrigger = trigger;
      modal.hidden = false;
      document.body.classList.add('modal-open');
      const closeBtn = modal.querySelector('.legal-modal-close');
      if (closeBtn) closeBtn.focus();
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach((closer) => {
    closer.addEventListener('click', closeAllModals);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('modal-open')) {
      closeAllModals();
    }
  });
})();
