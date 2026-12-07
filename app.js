/**
 * LIVIA BOUTIQUE — Motion Choreography & Interactive Experience
 * Update BOUTIQUE_CONFIG below anytime with your real WhatsApp number, Instagram handle, and address.
 */
const BOUTIQUE_CONFIG = {
  whatsappNumber: '919000000000', // Country code + number, digits only (e.g. 919876543210)
  whatsappDisplay: '+91 90000 00000 (Tap to Chat)',
  instagramHandle: 'liviaboutique',
  address: 'LIVIA BOUTIQUE Studio · Main Fashion Avenue, India'
};

function buildWhatsAppUrl(message) {
  return `https://wa.me/${BOUTIQUE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function wireBoutiqueLinks() {
  const instaUrl = `https://instagram.com/${BOUTIQUE_CONFIG.instagramHandle}`;
  document.querySelectorAll('[data-wa-link]').forEach((anchor) => {
    const msg = anchor.getAttribute('data-wa-link') || 'Hello LIVIA BOUTIQUE!';
    anchor.setAttribute('href', buildWhatsAppUrl(msg));
  });

  const phoneEl = document.getElementById('contactPhoneDisplay');
  if (phoneEl) phoneEl.textContent = BOUTIQUE_CONFIG.whatsappDisplay;

  const addrEl = document.getElementById('boutiqueAddress');
  if (addrEl) addrEl.textContent = BOUTIQUE_CONFIG.address;

  const instaEls = [
    document.getElementById('instagramLink'),
    document.getElementById('contactInstaDisplay'),
    document.getElementById('footerInstaLink')
  ];
  instaEls.forEach((el) => {
    if (el) el.setAttribute('href', instaUrl);
  });

  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = String(new Date().getFullYear());
}

function wireNavigation() {
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('drawerCloseBtn');

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const setDrawer = (open) => {
    if (!drawer || !menuBtn) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
  };

  menuBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));
  drawer?.addEventListener('click', (ev) => {
    if (ev.target === drawer) setDrawer(false);
  });
  drawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') setDrawer(false);
  });
}

function wireCollectionFilters() {
  const buttons = Array.from(document.querySelectorAll('.filter-btn'));
  const cards = Array.from(document.querySelectorAll('#collectionsGrid .look-card'));

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const visibleCards = [];
      cards.forEach((card) => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) visibleCards.push(card);
      });

      if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.gsap.fromTo(
          visibleCards,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });
  });
}

function wireLightbox() {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  if (!lightbox || !img || !caption) return;

  const close = () => lightbox.classList.remove('open');

  document.querySelectorAll('#galleryGrid .gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      img.hidden = false;
      img.src = item.dataset.src || '';
      img.alt = item.dataset.caption || 'LIVIA BOUTIQUE Lookbook';
      caption.textContent = item.dataset.caption || '';
      lightbox.classList.add('open');
    });
  });

  closeBtn?.addEventListener('click', close);
  lightbox.addEventListener('click', (ev) => {
    if (ev.target === lightbox) close();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') close();
  });
}

function wireEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  const feedback = document.getElementById('formFeedback');
  const typeSelect = document.getElementById('enqType');
  const startCustomBtn = document.getElementById('startCustomOrderBtn');

  startCustomBtn?.addEventListener('click', () => {
    if (typeSelect) typeSelect.value = 'Custom Stitching';
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('enqName')?.focus(), 450);
  });

  form?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    if (!feedback) return;

    const name = document.getElementById('enqName')?.value.trim() || '';
    const phone = document.getElementById('enqPhone')?.value.trim() || '';
    const type = typeSelect?.value || 'Retail Collection';
    const occasion = document.getElementById('enqOccasion')?.value.trim() || 'Not specified';
    const message = document.getElementById('enqMessage')?.value.trim() || '';

    if (!name || !phone || !message) {
      feedback.textContent = 'Please fill in your name, phone/WhatsApp number, and outfit details.';
      feedback.classList.add('show');
      return;
    }

    const composed = [
      `Hello LIVIA BOUTIQUE!`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Enquiry Type: ${type}`,
      `Occasion / Timeline: ${occasion}`,
      `Details: ${message}`
    ].join('\n');

    const waUrl = buildWhatsAppUrl(composed);
    feedback.textContent = `Thank you, ${name}! Opening your pre-filled ${type} enquiry on WhatsApp...`;
    feedback.classList.add('show');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
}

function initMotion() {
  const preloader = document.getElementById('preloader');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dismissPreloader = () => {
    preloader?.classList.add('is-done');
  };

  // Safety guarantee: preloader never stays stuck even if CDN is slow/offline
  setTimeout(dismissPreloader, 1100);

  if (reducedMotion || !window.gsap) {
    dismissPreloader();
    return;
  }

  const gsap = window.gsap;
  if (window.ScrollTrigger) {
    gsap.registerPlugin(window.ScrollTrigger);
  }

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
    });

    if (window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
    }
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Editorial Preloader + Hero Entrance Timeline
  const introTl = gsap.timeline({ onComplete: dismissPreloader });
  if (preloader) {
    introTl
      .from('.preloader-logo', { opacity: 0, y: 12, duration: 0.45, ease: 'power2.out' })
      .from('.preloader-line', { scaleX: 0, duration: 0.4, ease: 'power2.inOut' }, '-=0.2')
      .to(preloader, { opacity: 0, duration: 0.45, ease: 'power2.inOut' });
  }

  gsap.from('#heroImg', {
    scale: 1.09,
    duration: 1.5,
    delay: 0.35,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  gsap.from('.js-hero-reveal', {
    y: 28,
    opacity: 0,
    duration: 0.85,
    stagger: 0.11,
    delay: 0.45,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  if (!window.ScrollTrigger) return;

  // Gentle Hero & Editorial Portrait Parallax
  gsap.to('#heroImg', {
    yPercent: 10,
    ease: 'none',
    scrollTrigger: {
      trigger: '#home',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

  document.querySelectorAll('.js-parallax').forEach((img) => {
    gsap.to(img, {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: {
        trigger: img.parentElement,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });

  // Gold Hairline Draws
  document.querySelectorAll('.js-rule').forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: rule,
        start: 'top 88%',
        once: true
      }
    });
  });

  // Editorial Section Fade-Up Reveals
  document.querySelectorAll('.js-reveal').forEach((block) => {
    gsap.from(block, {
      y: 34,
      opacity: 0,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: block,
        start: 'top 86%',
        once: true
      }
    });
  });

  // Staggered Lookbook & Gallery Cards
  ['#collectionsGrid', '#galleryGrid'].forEach((gridSel) => {
    const cards = document.querySelectorAll(`${gridSel} .js-card`);
    if (cards.length === 0) return;
    gsap.from(cards, {
      y: 32,
      opacity: 0,
      duration: 0.75,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: gridSel,
        start: 'top 84%',
        once: true
      }
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  wireBoutiqueLinks();
  wireNavigation();
  wireCollectionFilters();
  wireLightbox();
  wireEnquiryForm();
  initMotion();
});
