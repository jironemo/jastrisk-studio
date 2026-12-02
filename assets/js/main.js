// Jastrisk Software - Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const navMenu = document.getElementById('navMenu');

  function setMenuState(open) {
    if (!mobileToggle || !navMenu) return;
    navMenu.classList.toggle('open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    const icon = mobileToggle.querySelector('svg');
    if (icon) {
      icon.innerHTML = open
        ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />'
        : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />';
    }
  }

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      setMenuState(!navMenu.classList.contains('open'));
    });

    navMenu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // Toast Notification System
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // Copy to Clipboard
  function fallbackCopy(text, label) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(`Copied ${label} to clipboard`);
    } catch {
      showToast(`Copy failed: ${text}`);
    }
    document.body.removeChild(textarea);
  }

  document.querySelectorAll('.copy-trigger').forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const textToCopy = button.getAttribute('data-copy') || '';
      const label = button.getAttribute('data-label') || 'text';

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(textToCopy)
          .then(() => showToast(`Copied ${label} to clipboard`))
          .catch(() => fallbackCopy(textToCopy, label));
      } else {
        fallbackCopy(textToCopy, label);
      }
    });
  });

  // Featured Project Gallery & Lightbox
  const thumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
  const mainImage = document.getElementById('galleryMainImage');
  const captionTitle = document.getElementById('galleryCaptionTitle');
  const captionDesc = document.getElementById('galleryCaptionDesc');
  const counterEl = document.getElementById('galleryCounter');
  const prevBtn = document.getElementById('galleryPrevBtn');
  const nextBtn = document.getElementById('galleryNextBtn');
  const expandBtn = document.getElementById('galleryExpandBtn');
  const openLightboxBtn = document.getElementById('galleryOpenLightboxBtn');

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');

  let activeSlide = 0;

  function renderSlide(index) {
    if (!thumbs.length) return;
    activeSlide = (index + thumbs.length) % thumbs.length;
    const currentThumb = thumbs[activeSlide];
    const src = currentThumb.getAttribute('data-src') || '';
    const title = currentThumb.getAttribute('data-title') || '';
    const desc = currentThumb.getAttribute('data-desc') || '';
    const countText = `${activeSlide + 1} / ${thumbs.length}`;

    if (mainImage) {
      mainImage.src = src;
      mainImage.alt = `${title} — Pyin Oo Lwin Golf Club`;
    }
    if (captionTitle) captionTitle.textContent = title;
    if (captionDesc) captionDesc.textContent = desc;
    if (counterEl) counterEl.textContent = countText;

    thumbs.forEach((thumb, i) => {
      const isSelected = i === activeSlide;
      thumb.classList.toggle('active', isSelected);
      thumb.setAttribute('aria-selected', String(isSelected));
    });

    if (lightbox && !lightbox.hidden) {
      syncLightbox(src, title, desc, countText);
    }
  }

  function syncLightbox(src, title, desc, countText) {
    if (lightboxImage) {
      lightboxImage.src = src;
      lightboxImage.alt = `${title} — Pyin Oo Lwin Golf Club`;
    }
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxCounter) lightboxCounter.textContent = countText;
  }

  function openLightbox() {
    if (!lightbox || !thumbs.length) return;
    const currentThumb = thumbs[activeSlide];
    syncLightbox(
      currentThumb.getAttribute('data-src') || '',
      currentThumb.getAttribute('data-title') || '',
      currentThumb.getAttribute('data-desc') || '',
      `${activeSlide + 1} / ${thumbs.length}`
    );
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => renderSlide(index));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeSlide + 1));
  if (expandBtn) expandBtn.addEventListener('click', openLightbox);
  if (openLightboxBtn) openLightboxBtn.addEventListener('click', openLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderSlide(activeSlide - 1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => renderSlide(activeSlide + 1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderSlide(activeSlide - 1);
    if (e.key === 'ArrowRight') renderSlide(activeSlide + 1);
  });

  // Project Inquiry Form Handler
  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName')?.value || '';
      const email = document.getElementById('clientEmail')?.value || '';
      const phone = document.getElementById('clientPhone')?.value || '';
      const service = document.getElementById('clientService')?.value || 'Software Development';
      const message = document.getElementById('clientMessage')?.value || '';

      const subject = encodeURIComponent(`Project Inquiry: ${service} - from ${name}`);
      const body = encodeURIComponent(
        `Hello Jastrisk Software Team,\n\n` +
          `Name: ${name}\n` +
          `Email: ${email}\n` +
          `Phone: ${phone}\n` +
          `Project Type: ${service}\n\n` +
          `Project Details:\n${message}\n\n` +
          `Looking forward to hearing from you!`
      );

      window.location.href = `mailto:aung.kk@jastrisksoftware.site?subject=${subject}&body=${body}`;
      showToast('Opening your email client to send inquiry...');
    });
  }

  // Smooth Back to Top
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id') || '';

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = sectionId;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
});
