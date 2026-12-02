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

  // Shared Lightbox & Multi-Project Gallery Controller
  const projectTabs = Array.from(document.querySelectorAll('.project-tab'));
  const projectPanels = Array.from(document.querySelectorAll('.project-panel'));

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxCounter = document.getElementById('lightboxCounter');

  let activeProjectKey = 'golf-club';
  const galleryControllers = new Map();

  function syncLightbox(src, title, desc, countText) {
    if (lightboxImage) {
      lightboxImage.src = src;
      lightboxImage.alt = title;
    }
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxDesc) lightboxDesc.textContent = desc;
    if (lightboxCounter) lightboxCounter.textContent = countText;
  }

  function openLightboxForPanel(panelKey) {
    const controller = galleryControllers.get(panelKey);
    if (!lightbox || !controller) return;
    const slide = controller.getCurrentSlide();
    syncLightbox(slide.src, slide.title, slide.desc, slide.countText);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  projectPanels.forEach((panel) => {
    const key = panel.getAttribute('data-project') || '';
    const thumbs = Array.from(panel.querySelectorAll('.gallery-thumb'));
    const mainImage = panel.querySelector('.gallery-main-image');
    const captionTitle = panel.querySelector('.gallery-caption-title');
    const captionDesc = panel.querySelector('.gallery-caption-desc');
    const counterEl = panel.querySelector('.gallery-counter');
    const prevBtn = panel.querySelector('.gallery-prev-btn');
    const nextBtn = panel.querySelector('.gallery-next-btn');
    const stageBtn = panel.querySelector('.gallery-stage-image-btn');
    const expandBtn = panel.querySelector('.gallery-expand-btn');

    let activeSlide = 0;

    function getSlideData(index) {
      const thumb = thumbs[index];
      return {
        src: thumb?.getAttribute('data-src') || '',
        title: thumb?.getAttribute('data-title') || '',
        desc: thumb?.getAttribute('data-desc') || '',
        countText: `${index + 1} / ${thumbs.length}`
      };
    }

    function renderSlide(index) {
      if (!thumbs.length) return;
      activeSlide = (index + thumbs.length) % thumbs.length;
      const slide = getSlideData(activeSlide);

      if (mainImage) {
        mainImage.src = slide.src;
        mainImage.alt = slide.title;
      }
      if (captionTitle) captionTitle.textContent = slide.title;
      if (captionDesc) captionDesc.textContent = slide.desc;
      if (counterEl) counterEl.textContent = slide.countText;

      thumbs.forEach((thumb, i) => {
        const isSelected = i === activeSlide;
        thumb.classList.toggle('active', isSelected);
        thumb.setAttribute('aria-selected', String(isSelected));
      });

      if (lightbox && !lightbox.hidden && activeProjectKey === key) {
        syncLightbox(slide.src, slide.title, slide.desc, slide.countText);
      }
    }

    thumbs.forEach((thumb, index) => {
      thumb.addEventListener('click', () => renderSlide(index));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(activeSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(activeSlide + 1));
    if (stageBtn) stageBtn.addEventListener('click', () => openLightboxForPanel(key));
    if (expandBtn) expandBtn.addEventListener('click', () => openLightboxForPanel(key));

    galleryControllers.set(key, {
      step: (delta) => renderSlide(activeSlide + delta),
      getCurrentSlide: () => getSlideData(activeSlide)
    });
  });

  function selectProject(targetKey) {
    if (!galleryControllers.has(targetKey)) return;
    activeProjectKey = targetKey;

    projectTabs.forEach((tab) => {
      const isActive = tab.getAttribute('data-project-target') === targetKey;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    projectPanels.forEach((panel) => {
      panel.hidden = panel.getAttribute('data-project') !== targetKey;
    });
  }

  projectTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetKey = tab.getAttribute('data-project-target');
      if (targetKey) selectProject(targetKey);
    });
  });

  // Support deep-link query param ?project=evcsms
  const urlParams = new URLSearchParams(window.location.search);
  const initialProject = urlParams.get('project');
  if (initialProject && galleryControllers.has(initialProject)) {
    selectProject(initialProject);
  }

  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      galleryControllers.get(activeProjectKey)?.step(-1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      galleryControllers.get(activeProjectKey)?.step(1);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') galleryControllers.get(activeProjectKey)?.step(-1);
    if (e.key === 'ArrowRight') galleryControllers.get(activeProjectKey)?.step(1);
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
