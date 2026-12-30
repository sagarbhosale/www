/* ==========================================================================
   Sagar Bhosale — Portfolio Interactions (Vanilla JS, zero dependencies)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2200);
  }

  /* ------------------------------------------------------------------------
     Theme Switcher (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const metaTheme = document.getElementById('meta-theme-color');

  function applyTheme(theme, persist = false) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-checked', String(theme === 'dark'));
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#09090b' : '#fbfbfd');
    }
    if (persist) {
      try {
        localStorage.setItem('sb-theme', theme);
      } catch (e) {}
    }
  }

  applyTheme(document.documentElement.getAttribute('data-theme') || 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ------------------------------------------------------------------------
     Sticky Nav Blur + Scroll Spy + Reveal
     ------------------------------------------------------------------------ */
  const navWrap = document.getElementById('nav-wrap');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  function updateNavScroll() {
    if (!navWrap) return;
    navWrap.classList.toggle('scrolled', window.scrollY > 12);
  }
  updateNavScroll();
  window.addEventListener('scroll', updateNavScroll, { passive: true });

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-38% 0px -54% 0px', threshold: 0 }
    );
    ['engineering', 'impact', 'principles', 'contact'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) spyObs.observe(sec);
    });
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('in'));
  }

  /* ------------------------------------------------------------------------
     Copy Email
     ------------------------------------------------------------------------ */
  const copyBtns = Array.from(document.querySelectorAll('[data-copy-email]'));
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = 'sagarbhosale019@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied sagarbhosale019@gmail.com');
      } catch (e) {
        showToast(email);
      }
    });
  });

  /* ------------------------------------------------------------------------
     01: Server-Driven UI Architecture Switcher (Native vs In-App Web)
     ------------------------------------------------------------------------ */
  const sduiTabs = Array.from(document.querySelectorAll('[data-sdui-tab]'));
  const archNodes = [
    document.getElementById('arch-n1'),
    document.getElementById('arch-n2'),
    document.getElementById('arch-n3'),
    document.getElementById('arch-n4')
  ];
  const archNote = document.getElementById('sdui-arch-note');

  const SDUI_MODES = {
    native: {
      nodes: [
        'Telephony & Family Services',
        'Typed Codable Schema',
        'SwiftUI / UIKit Native Host',
        'Call Forwarding & Family Sharing'
      ],
      note: 'Native server-driven screens backed by typed Codable schemas deliver full iOS ergonomics and VoiceOver fidelity \u2014 integrating with carrier telephony services for multi-number Call Forwarding and family-group services for Family Location Sharing.'
    },
    web: {
      nodes: [
        'Onboarding Service',
        'Shared Web Flow',
        'WKWebView + Bridge',
        'New Member Onboarding'
      ],
      note: 'In-app web flows bridged via WKScriptMessageHandler enable rapid cross-platform iteration for new member onboarding across iOS, Android, and Web while preserving native navigation and session handoff.'
    }
  };

  sduiTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = SDUI_MODES[btn.dataset.sduiTab];
      if (!mode) return;
      sduiTabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      archNodes.forEach((el, i) => {
        if (el) el.textContent = mode.nodes[i];
      });
      if (archNote) archNote.textContent = mode.note;
    });
  });

  /* ------------------------------------------------------------------------
     03: A/B Experiment Dimensions Switcher
     ------------------------------------------------------------------------ */
  const expTabs = Array.from(document.querySelectorAll('[data-exp-tab]'));
  const expTitle = document.getElementById('exp-detail-title');
  const expCopy = document.getElementById('exp-detail-copy');

  const EXP_DATA = {
    offers: {
      title: 'Offer Placement & Framing',
      copy: 'Evaluated how promotional offer modules rendered on the app homepage impacted engagement and eligibility discovery across iOS and Android cohorts.'
    },
    referrals: {
      title: 'Referral Entry Points',
      copy: 'Tested referral surfaces and timing across mobile platforms to measure share initiation and conversion without adding friction to core account journeys.'
    },
    ordering: {
      title: 'Dynamic Content Ordering',
      copy: 'Experimented with server-driven homepage module ordering so high-priority account, billing, and family actions surface cleanly based on user context.'
    }
  };

  expTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = EXP_DATA[btn.dataset.expTab];
      if (!item) return;
      expTabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      if (expTitle) expTitle.textContent = item.title;
      if (expCopy) expCopy.textContent = item.copy;
    });
  });

  /* ------------------------------------------------------------------------
     04: Startup Latency & Deferred RPC Switcher
     ------------------------------------------------------------------------ */
  const rpcTabs = Array.from(document.querySelectorAll('[data-rpc-tab]'));
  const rpcNodes = [
    document.getElementById('rpc-n1'),
    document.getElementById('rpc-n2'),
    document.getElementById('rpc-n3'),
    document.getElementById('rpc-n4')
  ];
  const rpcNote = document.getElementById('rpc-arch-note');

  const RPC_MODES = {
    deferred: {
      nodes: [
        'App Launch + Cached Shell',
        'Critical-Path First Paint',
        'Deferred RPCs (Async)',
        'Progressive UI Hydration'
      ],
      note: 'Separating must-have launch state from slower secondary RPCs eliminates tail-latency stalls at startup while preserving smooth, non-janky updates as responses arrive.'
    },
    blocking: {
      nodes: [
        'App Launch',
        'Fan-Out Multiple RPCs',
        'Slowest RPC Bottleneck',
        'Delayed First Paint'
      ],
      note: 'Waiting on every backend RPC before rendering ties cold-start latency to the slowest downstream dependency, leaving users on a loading state.'
    }
  };

  rpcTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = RPC_MODES[btn.dataset.rpcTab];
      if (!mode) return;
      rpcTabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      rpcNodes.forEach((el, i) => {
        if (el) el.textContent = mode.nodes[i];
      });
      if (rpcNote) rpcNote.textContent = mode.note;
    });
  });
})();
