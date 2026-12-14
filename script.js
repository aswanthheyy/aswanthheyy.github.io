/**
 * Aswanth P — Cybersecurity & Technical Portfolio
 * Lightweight vanilla JS for navigation, skill/tool matrix filtering, and email copy.
 */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer & Active Section Tracking
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    primaryNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });
  }

  // Highlight active nav link based on scroll position
  const sections = navLinks
    .map(function (link) {
      const targetId = link.getAttribute('href');
      return targetId && targetId.startsWith('#') ? document.querySelector(targetId) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + id;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.01
      }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Filterable Skill / Tool Matrix
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const skillPanels = Array.from(document.querySelectorAll('.skill-panel'));
  const skillSearch = document.getElementById('skill-search');
  const skillsCountEl = document.getElementById('skills-count');
  const skillsEmptyEl = document.getElementById('skills-empty');
  const resetSkillsBtn = document.getElementById('reset-skills-btn');

  let activeCategory = 'all';
  let searchQuery = '';

  function applySkillsFilter() {
    const query = searchQuery.trim().toLowerCase();
    let visibleItems = 0;

    skillPanels.forEach(function (panel) {
      const panelCategory = panel.getAttribute('data-category');
      const categoryMatches = activeCategory === 'all' || panelCategory === activeCategory;
      const chips = Array.from(panel.querySelectorAll('.skill-chip'));
      let panelVisibleCount = 0;

      chips.forEach(function (chip) {
        const chipName = (chip.getAttribute('data-name') || chip.textContent || '').toLowerCase();
        const textMatches = query === '' || chipName.includes(query);
        const shouldShow = categoryMatches && textMatches;

        chip.hidden = !shouldShow;
        if (shouldShow) {
          panelVisibleCount += 1;
          visibleItems += 1;
        }
      });

      panel.hidden = panelVisibleCount === 0;
    });

    if (skillsCountEl) {
      skillsCountEl.textContent = String(visibleItems);
    }

    if (skillsEmptyEl) {
      skillsEmptyEl.hidden = visibleItems > 0;
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      activeCategory = button.getAttribute('data-filter') || 'all';

      filterButtons.forEach(function (btn) {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });

      applySkillsFilter();
    });
  });

  if (skillSearch) {
    skillSearch.addEventListener('input', function (event) {
      searchQuery = event.target.value || '';
      applySkillsFilter();
    });
  }

  if (resetSkillsBtn) {
    resetSkillsBtn.addEventListener('click', function () {
      activeCategory = 'all';
      searchQuery = '';
      if (skillSearch) skillSearch.value = '';

      filterButtons.forEach(function (btn) {
        const isAll = btn.getAttribute('data-filter') === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-selected', String(isAll));
      });

      applySkillsFilter();
    });
  }

  /* ------------------------------------------------------------------------
     3. One-Click "Copy Email" Button
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  function showCopiedState() {
    if (!copyBtn || !copyLabel) return;
    copyBtn.classList.add('is-copied');
    copyLabel.textContent = 'Copied';
    if (copyFeedback) {
      copyFeedback.textContent = 'Email copied to clipboard.';
    }

    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(function () {
      copyBtn.classList.remove('is-copied');
      copyLabel.textContent = 'Copy Email';
      if (copyFeedback) {
        copyFeedback.textContent = '';
      }
    }, 2400);
  }

  function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      const success = document.execCommand('copy');
      if (success) showCopiedState();
    } catch (err) {
      if (copyFeedback) {
        copyFeedback.textContent = 'Press Ctrl+C to copy: ' + text;
      }
    } finally {
      document.body.removeChild(textarea);
    }
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      const email = copyBtn.getAttribute('data-email') || 'aswanthp9645@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(showCopiedState)
          .catch(function () {
            fallbackCopy(email);
          });
      } else {
        fallbackCopy(email);
      }
    });
  }
})();
