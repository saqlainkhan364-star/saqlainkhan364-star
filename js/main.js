'use strict';

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Optional LinkedIn link hydration from centralized config
  const cfg = window.PORTFOLIO_CONFIG || {};
  const linkedinAnchor = document.getElementById('linkedin-link');
  if (linkedinAnchor) {
    const url = cfg.links && cfg.links.linkedinUrl;
    if (url) {
      linkedinAnchor.href = url;
      linkedinAnchor.hidden = false;
    } else {
      linkedinAnchor.hidden = true;
    }
  }

  // Scroll progress indicator
  const progress = document.querySelector('.progress');
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Mobile navigation drawer
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('navigation');
  if (menuToggle && nav) {
    const setMenuState = (open) => {
      nav.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menuToggle.innerHTML = open ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
      if (window.lucide) window.lucide.createIcons();
    };

    menuToggle.addEventListener('click', () => {
      setMenuState(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // Project category filtering
  document.querySelectorAll('.filter').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      const filter = button.dataset.filter;
      document.querySelectorAll('.project-card').forEach((card) => {
        const tags = (card.dataset.tags || '').split(' ');
        const hide = filter !== 'all' && !tags.includes(filter);
        card.hidden = hide;
        if (card.parentElement && card.parentElement.classList.contains('project-item')) {
          card.parentElement.hidden = hide;
        }
      });
    });
  });

  // Case study modal
  const dialog = document.getElementById('project-dialog');
  const closeBtn = dialog ? dialog.querySelector('.modal-close') : null;
  let lastTrigger = null;

  if (dialog && closeBtn) {
    document.querySelectorAll('.open-project').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.project;
        const p = cfg.projects && cfg.projects[key];
        if (!p) return;

        lastTrigger = btn;
        document.getElementById('modal-category').textContent = p.category;
        document.getElementById('modal-title').textContent = p.title;
        document.getElementById('modal-description').textContent = p.description;

        const metricsEl = document.getElementById('modal-metrics');
        metricsEl.replaceChildren(
          ...p.metrics.map(([value, label]) => {
            const box = document.createElement('div');
            box.className = 'modal-metric';
            const strong = document.createElement('strong');
            const small = document.createElement('small');
            strong.textContent = value;
            small.textContent = label;
            box.append(strong, small);
            return box;
          })
        );

        const scopeHeading = document.getElementById('modal-responsibilities-heading');
        const scopeList = document.getElementById('modal-responsibilities');
        scopeHeading.hidden = !p.scope.length;
        scopeList.replaceChildren(
          ...p.scope.map((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            return li;
          })
        );

        const gallery = document.getElementById('modal-gallery');
        gallery.replaceChildren(
          ...p.images.map((src) => {
            const img = document.createElement('img');
            img.src = src;
            img.alt = p.title + ' project visual';
            img.loading = 'lazy';
            return img;
          })
        );

        const extLink = document.getElementById('modal-instagram-link');
        if (p.url) {
          extLink.href = p.url;
          extLink.textContent = p.urlLabel || 'VIEW PROJECT ↗';
          extLink.hidden = false;
        } else {
          extLink.hidden = true;
        }

        dialog.showModal();
      });
    });

    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  // WhatsApp contact form
  const form = document.getElementById('whatsapp-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!this.reportValidity()) return;

      const data = new FormData(this);
      const fields = [
        ['Name', 'name'],
        ['Business / Brand', 'business'],
        ['Contact', 'contact'],
        ['Service', 'service'],
        ['Budget', 'budget'],
        ['Project Details', 'message']
      ];
      const msg =
        'Hello Saqlain, I would like to discuss a project.\n\n' +
        fields.map(([label, key]) => `${label}: ${data.get(key) || 'Not provided'}`).join('\n');

      const phone = cfg.whatsappNumber || '918079005047';
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) window.location.href = url;
    });
  }

  if (typeof window.initPortfolioAnimations === 'function') {
    window.initPortfolioAnimations();
  }
});
