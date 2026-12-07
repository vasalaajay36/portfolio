/**
 * Vasala Ajay Portfolio — Interactive Client-Side Logic
 * Canvas Frame Scroll · Active Nav Tracking · Mobile Menu · Contact Form Validation
 */

(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // 1. Fixed Canvas Scroll-Frame Sequence Animation
  // ---------------------------------------------------------------------------
  const FRAME_COUNT = 240;
  const canvas = document.getElementById('canvas');
  const ctx = canvas ? canvas.getContext('2d', { alpha: false }) : null;
  const navbar = document.getElementById('site-header');
  const floatingBtn = document.getElementById('floating-btn');

  const frames = new Array(FRAME_COUNT);
  const loadedSet = new Set();

  let targetFrame = 0;
  let currentFrame = 0;
  let lastRenderedIndex = -1;
  let isTicking = false;
  let canvasWidth = 0;
  let canvasHeight = 0;

  function getFramePath(index) {
    const padded = String(index + 1).padStart(3, '0');
    return `frames/ezgif-frame-${padded}.jpg`;
  }

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = Math.round(window.innerWidth * dpr);
    canvasHeight = Math.round(window.innerHeight * dpr);
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    if (lastRenderedIndex >= 0) {
      render(lastRenderedIndex, true);
    } else {
      render(0, true);
    }
  }

  function render(frameIndex, force = false) {
    if (!canvas || !ctx) return;
    const rounded = Math.round(frameIndex);
    const safeIndex = Math.max(0, Math.min(FRAME_COUNT - 1, rounded));

    if (!force && safeIndex === lastRenderedIndex) return;

    let frame = frames[safeIndex];

    if (!frame) {
      // Find nearest loaded frame
      let step = 1;
      while (safeIndex - step >= 0 || safeIndex + step < FRAME_COUNT) {
        if (safeIndex - step >= 0 && frames[safeIndex - step]) {
          frame = frames[safeIndex - step];
          break;
        }
        if (safeIndex + step < FRAME_COUNT && frames[safeIndex + step]) {
          frame = frames[safeIndex + step];
          break;
        }
        step++;
      }
    }

    if (!frame) return;

    const cw = canvasWidth || canvas.width;
    const ch = canvasHeight || canvas.height;
    const iw = frame.width || frame.naturalWidth;
    const ih = frame.height || frame.naturalHeight;

    if (!iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const nw = Math.ceil(iw * scale);
    const nh = Math.ceil(ih * scale);
    const dx = Math.floor((cw - nw) * 0.5);
    const dy = Math.floor((ch - nh) * 0.5);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'medium';
    ctx.drawImage(frame, 0, 0, iw, ih, dx, dy, nw, nh);
    lastRenderedIndex = safeIndex;
  }

  function loadFrame(index) {
    if (frames[index]) return Promise.resolve();

    return new Promise((resolve) => {
      const img = new Image();
      img.src = getFramePath(index);

      const onLoaded = async () => {
        try {
          if (window.createImageBitmap) {
            frames[index] = await createImageBitmap(img);
          } else {
            frames[index] = img;
          }
        } catch {
          frames[index] = img;
        }

        loadedSet.add(index);
        if (index === 0 && lastRenderedIndex === -1) {
          render(0, true);
        }
        resolve();
      };

      if (img.complete && img.naturalWidth !== 0) {
        onLoaded();
      } else {
        img.onload = onLoaded;
        img.onerror = resolve;
      }
    });
  }

  async function preloadAllFrames() {
    // 1. Initial critical frame
    await loadFrame(0);

    // 2. High-priority keyframes across the entire scroll range (every 8th frame)
    const keyframes = [];
    for (let i = 8; i < FRAME_COUNT; i += 8) {
      keyframes.push(i);
    }
    await Promise.all(keyframes.map((idx) => loadFrame(idx)));

    // 3. Fill in all remaining in-between frames with high concurrency (24 workers)
    const remaining = [];
    for (let i = 1; i < FRAME_COUNT; i++) {
      if (!loadedSet.has(i)) remaining.push(i);
    }

    const CONCURRENCY = 24;
    async function worker() {
      while (remaining.length > 0) {
        const idx = remaining.shift();
        await loadFrame(idx);
      }
    }

    await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  }

  function calculateTargetFrame() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return 0;
    const fraction = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    return fraction * (FRAME_COUNT - 1);
  }

  function tick() {
    const diff = targetFrame - currentFrame;
    if (Math.abs(diff) > 0.005) {
      currentFrame += diff * 0.22;
      render(currentFrame);
      requestAnimationFrame(tick);
    } else {
      currentFrame = targetFrame;
      render(currentFrame);
      isTicking = false;
    }
  }

  function requestTick() {
    targetFrame = calculateTargetFrame();
    if (!isTicking) {
      isTicking = true;
      requestAnimationFrame(tick);
    }
  }

  // ---------------------------------------------------------------------------
  // 2. Scroll Handling: Sticky Header & Floating Button
  // ---------------------------------------------------------------------------
  function onScroll() {
    requestTick();

    const scrollY = window.scrollY;

    // Header scrolled state
    if (navbar) {
      if (scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    // Floating Back-to-Top Button (Bug A.7)
    if (floatingBtn) {
      if (scrollY > 400) {
        floatingBtn.classList.add('visible');
      } else {
        floatingBtn.classList.remove('visible');
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Active Section Tracking (Bug A.2: IntersectionObserver)
  // ---------------------------------------------------------------------------
  const trackedSections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');

  function updateActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const targetSec = link.getAttribute('data-section') || link.getAttribute('href').replace('#', '');
      if (targetSec === sectionId) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // Update URL hash without causing page jump (only after user has scrolled or interacted)
    if (history.replaceState && sectionId && isInitialHashHandled) {
      const newHash = sectionId === 'home' ? '' : '#' + sectionId;
      const currentHash = window.location.hash;
      if (currentHash !== newHash) {
        history.replaceState(null, '', newHash || window.location.pathname);
      }
    }
  }

  let isInitialHashHandled = false;

  // Handle direct URL hash landing on load
  function handleInitialHash() {
    const rawHash = window.location.hash;
    if (rawHash && rawHash.length > 1) {
      const targetSec = document.querySelector(rawHash);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'instant', block: 'start' });
        updateActiveNavLink(rawHash.replace('#', ''));
      }
    }
    setTimeout(() => {
      isInitialHashHandled = true;
    }, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', handleInitialHash);
  } else {
    handleInitialHash();
  }

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateActiveNavLink(entry.target.id);
        }
      });
    }, observerOptions);

    trackedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  // ---------------------------------------------------------------------------
  // 4. Mobile Navigation Menu Toggle
  // ---------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');

  if (mobileToggle && primaryNav) {
    function toggleMobileMenu() {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileToggle.classList.toggle('open');
      primaryNav.classList.toggle('open');
    }

    mobileToggle.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking any nav link
    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (primaryNav.classList.contains('open')) {
          toggleMobileMenu();
        }
      });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && primaryNav.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 5. Contact Form Submission & Validation (Bug A.6)
  // ---------------------------------------------------------------------------
  const leadForm = document.getElementById('lead-form');
  const statusBanner = document.getElementById('form-status-banner');
  const submitBtn = document.getElementById('submit-btn');
  const submitBtnText = document.getElementById('submit-btn-text');

  // Contact Service Configuration (Fallback to mailto if no key configured)
  const CONTACT_CONFIG = {
    service: 'mailto', // Options: 'formspree' | 'emailjs' | 'mailto'
    formspreeEndpoint: '', // e.g., 'https://formspree.io/f/YOUR_FORM_ID'
    emailJsKey: '', // e.g., 'YOUR_EMAILJS_PUBLIC_KEY'
    recipientEmail: 'vasalaajay36@gmail.com'
  };

  if (leadForm) {
    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Check Spam Honeypot Field
      const honeyField = leadForm.querySelector('input[name="_gotcha"]');
      if (honeyField && honeyField.value.trim() !== '') {
        // Silently ignore bots
        showStatus('Thank you! Your message has been received.', 'success');
        leadForm.reset();
        return;
      }

      // Validate required fields
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const phoneInput = document.getElementById('number');
      const companyInput = document.getElementById('company');
      const oppTypeSelect = document.getElementById('opportunity-type');
      const locationModeSelect = document.getElementById('location-mode');

      let isValid = true;

      function checkField(el, errorId, errorMsg) {
        const errorEl = document.getElementById(errorId);
        if (!el || !el.value.trim()) {
          el.style.borderColor = '#ef4444';
          if (errorEl) {
            errorEl.textContent = errorMsg;
            errorEl.style.display = 'block';
          }
          isValid = false;
        } else {
          el.style.borderColor = '';
          if (errorEl) errorEl.style.display = 'none';
        }
      }

      checkField(nameInput, 'name-error', 'Please enter your name.');
      checkField(emailInput, 'email-error', 'Please enter a valid email address.');
      checkField(messageInput, 'message-error', 'Please include role or project details.');

      if (emailInput && emailInput.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
          emailInput.style.borderColor = '#ef4444';
          const errorEl = document.getElementById('email-error');
          if (errorEl) {
            errorEl.textContent = 'Please enter a valid email format.';
            errorEl.style.display = 'block';
          }
          isValid = false;
        }
      }

      if (!isValid) return;

      const formData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput ? phoneInput.value.trim() : '',
        company: companyInput ? companyInput.value.trim() : '',
        opportunityType: oppTypeSelect ? oppTypeSelect.value : '',
        locationMode: locationModeSelect ? locationModeSelect.value : '',
        message: messageInput.value.trim()
      };

      // Set Loading State
      if (submitBtnText) submitBtnText.textContent = 'Sending...';
      if (submitBtn) submitBtn.disabled = true;

      try {
        if (CONTACT_CONFIG.service === 'formspree' && CONTACT_CONFIG.formspreeEndpoint) {
          const res = await fetch(CONTACT_CONFIG.formspreeEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(formData)
          });
          if (res.ok) {
            showStatus(`Thank you, ${formData.name}! Your message has been sent successfully.`, 'success');
            leadForm.reset();
          } else {
            throw new Error('Server response error');
          }
        } else {
          // Robust Default Fallback to mailto:
          const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.opportunityType.toUpperCase()} - ${formData.name}`);
          const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Phone: ${formData.phone || 'N/A'}\n` +
            `Organization: ${formData.company || 'N/A'}\n` +
            `Opportunity Type: ${formData.opportunityType}\n` +
            `Location Mode: ${formData.locationMode}\n\n` +
            `Message:\n${formData.message}\n`
          );

          window.location.href = `mailto:${CONTACT_CONFIG.recipientEmail}?subject=${subject}&body=${body}`;
          showStatus(`Thank you, ${formData.name}! Your email client has been opened to dispatch your message.`, 'success');
          leadForm.reset();
        }
      } catch (err) {
        showStatus('There was an issue dispatching your message. Please reach out directly to vasalaajay36@gmail.com.', 'error');
      } finally {
        if (submitBtnText) submitBtnText.textContent = 'Send Message';
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    function showStatus(msg, type) {
      if (!statusBanner) return;
      statusBanner.textContent = msg;
      statusBanner.className = `form-status-banner ${type}`;
      statusBanner.style.display = 'block';
      setTimeout(() => {
        statusBanner.style.display = 'none';
      }, 7000);
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Smooth Scroll for Anchor Links (Respecting prefers-reduced-motion)
  // ---------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      if (!targetId) return;

      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
        targetElement.focus({ preventScroll: true });
      }
    });
  });

  // ---------------------------------------------------------------------------
  // 7. URL Parameter Section Jump Helper (For automated audits)
  // ---------------------------------------------------------------------------
  const queryParams = new URLSearchParams(window.location.search);
  if (queryParams.has('y')) {
    window.scrollTo({ top: parseInt(queryParams.get('y')), behavior: 'instant' });
  } else if (queryParams.has('sec')) {
    const targetEl = document.getElementById(queryParams.get('sec'));
    if (targetEl) targetEl.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  // ---------------------------------------------------------------------------
  // 8. Initialization
  // ---------------------------------------------------------------------------
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });

  resizeCanvas();
  targetFrame = calculateTargetFrame();
  currentFrame = targetFrame;
  onScroll();
  preloadAllFrames();
  requestAnimationFrame(tick);
})();
