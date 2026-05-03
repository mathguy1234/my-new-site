/* ============================================
   OASIS IMMIGRATION — Main JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------
     1. NAV — transparent to scrolled glass
  ------------------------------------------ */
  const nav = document.getElementById('main-nav');

  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('nav-scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------
     2. MOBILE MENU
  ------------------------------------------ */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu   = document.getElementById('mobile-menu');
  const toggleIcon   = document.getElementById('toggle-icon');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      if (toggleIcon) toggleIcon.textContent = isOpen ? 'close' : 'menu';
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* ------------------------------------------
     3. ACTIVE NAV LINK
  ------------------------------------------ */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (
      href === currentFile ||
      (currentFile === '' && href === 'index.html') ||
      (currentFile === 'index.html' && href === 'index.html')
    ) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  /* ------------------------------------------
     4. SCROLL ANIMATIONS (IntersectionObserver)
  ------------------------------------------ */
  const animatedEls = document.querySelectorAll('.fade-up, .img-entrance, .line-reveal');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach(el => io.observe(el));
  } else {
    animatedEls.forEach(el => el.classList.add('visible'));
  }

  /* ------------------------------------------
     5. COUNTER ANIMATION
  ------------------------------------------ */
  const counters = document.querySelectorAll('[data-count]');

  if (counters.length && 'IntersectionObserver' in window) {
    const counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(el => counterIO.observe(el));
  }

  function animateCounter(el) {
    const target   = parseFloat(el.dataset.count);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 1400;
    const start    = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease     = 1 - Math.pow(1 - progress, 3);
      const current  = target * ease;

      const display = Number.isInteger(target)
        ? Math.floor(current).toLocaleString()
        : current.toFixed(0);

      el.textContent = prefix + display + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + target.toLocaleString() + suffix;
      }
    };

    requestAnimationFrame(tick);
  }

  /* ------------------------------------------
     6. FAQ ACCORDION
  ------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn    = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const icon   = item.querySelector('.faq-icon');

    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = answer.classList.contains('open');

      faqItems.forEach(i => {
        i.querySelector('.faq-answer')?.classList.remove('open');
        const ic = i.querySelector('.faq-icon');
        if (ic) ic.textContent = 'add';
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        answer.classList.add('open');
        if (icon) icon.textContent = 'remove';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------
     7. ASSESSMENT SIDEBAR
  ------------------------------------------ */
  const sidebarOpenBtns  = document.querySelectorAll('[data-sidebar-open]');
  const sidebarCloseBtns = document.querySelectorAll('[data-sidebar-close]');
  const sidebar          = document.getElementById('assessment-sidebar');

  sidebarOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (sidebar) {
        sidebar.classList.remove('translate-x-full');
        sidebar.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        const first = sidebar.querySelector('button, input, select, textarea, [tabindex]');
        if (first) first.focus();
      }
    });
  });

  sidebarCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (sidebar) {
        sidebar.classList.add('translate-x-full');
        sidebar.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        const firstOpenBtn = document.querySelector('[data-sidebar-open]');
        if (firstOpenBtn) firstOpenBtn.focus();
      }
    });
  });

  /* ------------------------------------------
     8. SMOOTH SCROLL for anchor links
  ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------
     9. SERVICE MODALS
  ------------------------------------------ */
  const serviceModalData = {
    'express-entry': {
      icon: 'rocket_launch',
      label: 'Permanent Residency',
      title: 'Express Entry',
      desc: `Canada's flagship permanent residency program for skilled workers. The Express Entry system manages three federal economic streams: the Federal Skilled Worker Program, Federal Skilled Trades, and the Canadian Experience Class.`,
      details: `Your profile is ranked on the Comprehensive Ranking System (CRS) — a points-based grid factoring age, education, language scores, and work experience. The highest-ranking candidates receive Invitations to Apply (ITAs) in regular draws.`,
      bullets: [
        'CRS score optimization & profile enhancement',
        'Educational Credential Assessment (ECA) guidance',
        'Full application management from ITA to PR',
        'LMIA and job offer strategy where applicable',
        'Average processing: ~6 months from submission',
      ],
      cta: 'Start Your Express Entry Assessment',
    },
    'pnp': {
      icon: 'location_on',
      label: 'Permanent Residency',
      title: 'Provincial Nominee Program',
      desc: `Each Canadian province operates its own immigration streams tailored to local labour market needs. A provincial nomination adds 600 CRS points — virtually guaranteeing an Invitation to Apply through Express Entry.`,
      details: `We identify which province and stream best matches your occupation, education, and regional ties, then guide your application from initial assessment through to nomination certificate.`,
      bullets: [
        'Province-by-province eligibility assessment',
        'Ontario OINP, BC PNP Tech, Alberta AAIP & more',
        'Full stream selection and application prep',
        'Nomination-to-PR coordination',
        'Enhanced streams for Express Entry candidates',
      ],
      cta: 'Assess My PNP Eligibility',
    },
    'study-permit': {
      icon: 'school',
      label: 'Temporary Permit',
      title: 'Study Permit',
      desc: `A Canadian study permit allows international students to pursue designated learning institution (DLI) programs in Canada. Beyond the permit itself, we plan your full academic immigration journey — including the path to permanent residency after graduation.`,
      details: `IRCC requires proof of acceptance, financial capacity, and strong ties to your home country. Our team reviews every document before submission to minimize the risk of refusal.`,
      bullets: [
        'DLI confirmation and acceptance support',
        'Financial documentation review',
        'Biometrics and medical exam coordination',
        'Post-Graduation Work Permit (PGWP) planning',
        'Extension and restoration if needed',
      ],
      cta: 'Apply for a Study Permit',
    },
    'work-permit': {
      icon: 'work',
      label: 'Temporary Permit',
      title: 'Work Permit',
      desc: `Whether you have a confirmed Canadian job offer or are seeking an open work permit, we navigate LMIA requirements, employer-specific permits, and the bridge from temporary worker to permanent resident.`,
      details: `Canada offers both LMIA-based (employer-specific) and LMIA-exempt pathways under international agreements. We identify the fastest, most appropriate route for your situation.`,
      bullets: [
        'LMIA-based and LMIA-exempt pathways',
        'Intra-company transfers (ICT)',
        'Spousal and dependent open work permits',
        'Employer compliance guidance',
        'Transition strategy to permanent residency',
      ],
      cta: 'Explore Work Permit Options',
    },
    'visitor-visa': {
      icon: 'flight',
      label: 'Temporary Visa',
      title: 'Visitor Visa (TRV)',
      desc: `A Temporary Resident Visa is required for nationals of many countries to enter Canada for tourism, family visits, or business travel. We strengthen your application with the right documentation to demonstrate genuine purpose of visit and solid ties to your home country.`,
      details: `Refusals are common when documentation is insufficient. Our team carefully prepares supporting letters, financial proof, and itinerary documents to present the strongest possible application.`,
      bullets: [
        'Tourism, family visit, and business travel',
        'Documentation and supporting letter prep',
        'Financial proof and itinerary planning',
        'Multiple-entry visa strategy',
        'Refusal recovery if previously denied',
      ],
      cta: 'Apply for a Visitor Visa',
    },
    'super-visa': {
      icon: 'family_restroom',
      label: 'Temporary Visa',
      title: 'Super Visa',
      desc: `The Super Visa allows parents and grandparents of Canadian citizens and permanent residents to visit Canada for up to 5 years per entry, with validity for up to 10 years. It's a multi-entry visa — far more flexible than a standard visitor visa.`,
      details: `Applicants must meet health insurance requirements (minimum $100,000 coverage from a Canadian provider) and demonstrate that their Canadian child or grandchild meets the low-income cut-off. We handle the complete application and insurance coordination.`,
      bullets: [
        'Up to 5 years per stay (multiple entries)',
        'Valid for up to 10 years',
        'Health insurance coordination ($100K+ CAD)',
        'Sponsor income verification support',
        'Complete application preparation and review',
      ],
      cta: 'Check Super Visa Eligibility',
    },
  };

  // Build overlay element
  const overlay = document.createElement('div');
  overlay.className = 'service-modal-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Service details');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.innerHTML = `
    <div class="service-modal" id="service-modal-inner">
      <div class="service-modal-header">
        <div class="flex items-center gap-4">
          <div id="modal-icon-wrap" style="width:3rem;height:3rem;background:rgba(204,0,0,0.1);border-radius:0.75rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <span id="modal-icon" class="material-symbols-outlined" style="color:#CC0000;font-size:1.5rem;" aria-hidden="true">rocket_launch</span>
          </div>
          <div>
            <p id="modal-label" style="font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#CC0000;margin-bottom:0.2rem;"></p>
            <h2 id="modal-title" style="font-family:'Space Grotesk',sans-serif;font-size:1.35rem;font-weight:700;color:#111111;line-height:1.2;"></h2>
          </div>
        </div>
        <button class="service-modal-close" aria-label="Close" id="modal-close-btn">
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
      </div>
      <div class="service-modal-body">
        <p id="modal-desc" style="color:#44474d;line-height:1.7;margin-bottom:1rem;"></p>
        <p id="modal-details" style="color:#44474d;line-height:1.7;margin-bottom:1.5rem;"></p>
        <ul id="modal-bullets" style="list-style:none;padding:0;margin:0 0 2rem;display:flex;flex-direction:column;gap:0.625rem;"></ul>
        <div style="display:flex;gap:1rem;flex-wrap:wrap;">
          <a href="contact.html" id="modal-cta" class="btn-primary" style="font-family:'Plus Jakarta Sans',sans-serif;">
            Book a Free Consultation
            <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </a>
          <a href="services.html" class="btn-outline-navy" style="font-family:'Plus Jakarta Sans',sans-serif;">
            View All Services
          </a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  function openServiceModal(key) {
    const data = serviceModalData[key];
    if (!data) return;

    document.getElementById('modal-icon').textContent = data.icon;
    document.getElementById('modal-label').textContent = data.label;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-desc').textContent = data.desc;
    document.getElementById('modal-details').textContent = data.details;
    document.getElementById('modal-cta').textContent = data.cta;

    // Re-add arrow icon to CTA
    const ctaEl = document.getElementById('modal-cta');
    ctaEl.textContent = data.cta + ' ';
    const arrow = document.createElement('span');
    arrow.className = 'material-symbols-outlined';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = 'arrow_forward';
    ctaEl.appendChild(arrow);

    const ul = document.getElementById('modal-bullets');
    ul.innerHTML = '';
    data.bullets.forEach(b => {
      const li = document.createElement('li');
      li.style.cssText = 'display:flex;align-items:flex-start;gap:0.625rem;color:#44474d;font-size:0.9375rem;line-height:1.5;';
      li.innerHTML = `<span class="material-symbols-outlined" style="color:#CC0000;font-size:1rem;margin-top:2px;flex-shrink:0;" aria-hidden="true">check_circle</span>${b}`;
      ul.appendChild(li);
    });

    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus close button
    setTimeout(() => document.getElementById('modal-close-btn')?.focus(), 50);
  }

  function closeModal() {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Close button
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);

  // Click outside modal content
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeModal();
  });

  // Wire up service cards
  document.querySelectorAll('[data-service]').forEach(el => {
    el.addEventListener('click', (e) => {
      // Don't fire if clicking actual link inside card
      if (e.target.tagName === 'A' || e.target.closest('a')) return;
      openServiceModal(el.dataset.service);
    });

    // Also handle "Learn more" / "Explore" links inside cards
    el.querySelectorAll('[data-modal-trigger]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openServiceModal(el.dataset.service);
      });
    });

    // Keyboard
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openServiceModal(el.dataset.service);
      }
    });
  });

  /* ------------------------------------------
     10. REVIEWS CAROUSEL
  ------------------------------------------ */
  const track    = document.getElementById('reviews-track');
  const prevBtn  = document.getElementById('reviews-prev');
  const nextBtn  = document.getElementById('reviews-next');
  const dotsWrap = document.getElementById('reviews-dots');

  if (track) {
    const cards = Array.from(track.querySelectorAll('.review-card'));
    let current = 0;
    let cardWidth = 0;
    let visibleCount = 1;

    function getVisibleCount() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 640) return 2;
      return 1;
    }

    function updateCarousel() {
      visibleCount = getVisibleCount();
      const maxIndex = Math.max(0, cards.length - visibleCount);
      current = Math.min(current, maxIndex);

      cardWidth = track.parentElement.offsetWidth / visibleCount;
      cards.forEach(c => {
        c.style.minWidth = cardWidth - 12 + 'px';
        c.style.maxWidth = cardWidth - 12 + 'px';
      });

      track.style.transform = `translateX(-${current * cardWidth}px)`;
      updateDots();
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current >= maxIndex;
    }

    function updateDots() {
      if (!dotsWrap) return;
      const maxIndex = Math.max(0, cards.length - visibleCount);
      const total = maxIndex + 1;

      // Rebuild dots if count changed
      if (dotsWrap.children.length !== total) {
        dotsWrap.innerHTML = '';
        for (let i = 0; i < total; i++) {
          const dot = document.createElement('button');
          dot.className = 'review-dot';
          dot.setAttribute('aria-label', `Go to review ${i + 1}`);
          dot.addEventListener('click', () => { current = i; updateCarousel(); });
          dotsWrap.appendChild(dot);
        }
      }

      Array.from(dotsWrap.children).forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => {
      if (current > 0) { current--; updateCarousel(); }
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
      const maxIndex = Math.max(0, cards.length - getVisibleCount());
      if (current < maxIndex) { current++; updateCarousel(); }
    });

    // Touch/swipe support
    let touchStartX = 0;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        const maxIndex = Math.max(0, cards.length - getVisibleCount());
        if (diff > 0 && current < maxIndex) current++;
        else if (diff < 0 && current > 0) current--;
        updateCarousel();
      }
    });

    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

});
