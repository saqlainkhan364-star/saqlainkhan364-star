'use strict';

window.initPortfolioAnimations = function initPortfolioAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const roles = (window.PORTFOLIO_CONFIG && window.PORTFOLIO_CONFIG.roles) || ['SOCIAL MEDIA MANAGER'];
  const roleEl = document.getElementById('role');

  if (roleEl && !reduced && roles.length > 1) {
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % roles.length;
      roleEl.textContent = roles[idx];
    }, 2600);
  }

  if (reduced) return;

  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (t) => {
      lenis.raf(t);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        const target = href && href.length > 1 ? document.querySelector(href) : null;
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -70 });
        }
      });
    });
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.from('.hero-main > *', {
      y: 28,
      opacity: 0,
      stagger: 0.08,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform,opacity'
    });

    gsap.utils.toArray('.section:not(.hero)').forEach((section) => {
      const targets = section.querySelectorAll(
        '.section-head, .section-title, .about-layout, .service, .case, .project-item, .timeline > div, .why-layout, .skill-card, .contact-layout'
      );
      if (!targets.length) return;
      gsap.from(targets, {
        scrollTrigger: { trigger: section, start: 'top 86%', once: true },
        y: 24,
        opacity: 0,
        stagger: 0.05,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    });

    gsap.utils.toArray('.counter').forEach((el) => {
      const target = parseFloat(el.dataset.count);
      if (Number.isNaN(target)) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top 95%',
        once: true,
        onEnter: () => {
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.4,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = Number.isInteger(target)
                ? String(Math.round(state.value))
                : state.value.toFixed(1);
            }
          });
        }
      });
    });
  }

  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
      document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursor.classList.add('visible');
      });
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
      });
    }

    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.12}px, ${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }
};
