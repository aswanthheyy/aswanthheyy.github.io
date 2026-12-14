/**
 * Aswanth P — Cybersecurity Portfolio
 * Scroll choreography, terminal replay, skill tabs, project drawer,
 * email copy, and validated contact form.
 */

(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State & Mobile Drawer
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const allNavLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));

  function updateHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  }

  function setMobileMenu(isOpen) {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !isOpen;
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!open);
    });

    allNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Active Section Highlighting
     ------------------------------------------------------------------------ */
  const trackedIds = ['about', 'skills', 'projects', 'certifications', 'education', 'contact'];
  const trackedSections = trackedIds
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        const visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          });

        if (visible.length === 0) return;
        const activeId = visible[0].target.id;

        allNavLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
        });
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5]
      }
    );

    trackedSections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     3. Desktop Hero Scroll Choreography
        Start centered ("MEET" + "ASWANTH P" behind portrait)
        -> Scroll glides portrait to right side & reveals Hero copy on left
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById('hero-stage');
  const depthLayer = document.getElementById('depth-layer');
  const depthName = document.getElementById('depth-name');
  const heroCopy = document.getElementById('hero-copy');
  const portraitStage = document.getElementById('portrait-stage');
  const portraitScale = document.getElementById('portrait-scale');
  const startCue = document.getElementById('start-cue');

  function easeInOutQuad(x) {
    return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  }

  function applyHeroChoreography(scrollT) {
    if (!heroStage || !portraitStage || !heroCopy) return;

    const eased = prefersReducedMotion ? 1 : easeInOutQuad(scrollT);
    const portraitLeftPct = 50 + eased * 50;
    const scale = 1 - eased * 0.04;
    const portraitY = -8 + eased * 8;
    const startOpacity = prefersReducedMotion ? 0 : Math.max(0, 1 - scrollT * 2.8);
    const startY = scrollT * 24;
    const behindScale = 1 + scrollT * 0.08;
    const heroReveal = prefersReducedMotion ? 1 : Math.max(0, Math.min(1, (scrollT - 0.22) / 0.5));
    const heroY = (1 - heroReveal) * 28;

    portraitStage.style.left = portraitLeftPct.toFixed(2) + '%';
    portraitStage.style.transform =
      'translate3d(-' + portraitLeftPct.toFixed(2) + '%, ' + portraitY.toFixed(1) + 'px, 0)';

    if (portraitScale) {
      portraitScale.style.transform = 'scale(' + scale.toFixed(4) + ')';
    }

    if (depthLayer) {
      depthLayer.style.opacity = String(startOpacity);
      depthLayer.style.transform = 'translate3d(0, ' + startY.toFixed(1) + 'px, 0)';
    }

    if (depthName) {
      depthName.style.transform = 'translateY(8px) scale(' + behindScale.toFixed(4) + ')';
    }

    if (startCue) {
      startCue.style.opacity = String(startOpacity);
      startCue.style.transform = 'translate3d(0, ' + startY.toFixed(1) + 'px, 0)';
      startCue.style.pointerEvents = startOpacity < 0.1 ? 'none' : 'auto';
    }

    heroCopy.style.opacity = String(heroReveal);
    heroCopy.style.transform = 'translate3d(0, ' + heroY.toFixed(1) + 'px, 0)';
    heroCopy.style.pointerEvents = heroReveal < 0.15 ? 'none' : 'auto';
  }

  if (heroStage) {
    if (prefersReducedMotion) {
      applyHeroChoreography(1);
    } else {
      let rafId = null;

      function measureHero() {
        rafId = null;
        const rect = heroStage.getBoundingClientRect();
        const navbarOffset = 72;
        const scrollable = Math.max(1, heroStage.offsetHeight - window.innerHeight + navbarOffset);
        const raw = (navbarOffset - rect.top) / scrollable;
        const clamped = Math.max(0, Math.min(1, raw));
        applyHeroChoreography(clamped);
      }

      function onHeroScroll() {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(measureHero);
        }
      }

      measureHero();
      window.addEventListener('scroll', onHeroScroll, { passive: true });
      window.addEventListener('resize', onHeroScroll, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealNodes = Array.from(document.querySelectorAll('.reveal'));
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );

    revealNodes.forEach(function (node) {
      revealObserver.observe(node);
    });
  }

  /* ------------------------------------------------------------------------
     5. Terminal Line Reveal + Replay
     ------------------------------------------------------------------------ */
  const termLines = Array.from(document.querySelectorAll('[data-term-line]'));
  const replayBtn = document.getElementById('terminal-replay');
  let termTimer = null;

  function playTerminal() {
    window.clearInterval(termTimer);

    if (prefersReducedMotion) {
      termLines.forEach(function (line) {
        line.classList.remove('is-hidden');
      });
      return;
    }

    termLines.forEach(function (line) {
      line.classList.add('is-hidden');
    });

    let index = 0;
    termTimer = window.setInterval(function () {
      if (index < termLines.length) {
        termLines[index].classList.remove('is-hidden');
        index += 1;
      } else {
        window.clearInterval(termTimer);
      }
    }, 150);
  }

  if (termLines.length > 0) {
    playTerminal();
    if (replayBtn) {
      replayBtn.addEventListener('click', playTerminal);
    }
  }

  /* ------------------------------------------------------------------------
     6. Skills Category Filter Tabs
     ------------------------------------------------------------------------ */
  const skillTabs = Array.from(document.querySelectorAll('[data-skill-filter]'));
  const skillCards = Array.from(document.querySelectorAll('.skill-card'));
  const skillsGrid = document.getElementById('skills-grid');

  skillTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const selected = tab.getAttribute('data-skill-filter') || 'all';

      skillTabs.forEach(function (btn) {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      let visibleCount = 0;
      skillCards.forEach(function (card) {
        const match = selected === 'all' || card.getAttribute('data-category') === selected;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      if (skillsGrid) {
        skillsGrid.classList.toggle('is-single', visibleCount === 1);
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Slide-Over Project Details Drawer
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    'portswigger-web-labs': {
      platform: 'PortSwigger Web Security Academy',
      title: 'Web Application Security Labs',
      tools: ['Burp Suite', 'Proxy', 'Repeater', 'Intruder'],
      highlights: [
        'SQL Injection',
        'Cross-Site Scripting (XSS)',
        'Cross-Site Request Forgery (CSRF)',
        'Authentication vulnerabilities',
        'HTTP request and response analysis',
        'Security controls and remediation concepts'
      ],
      overview:
        'Completed structured hands-on web security labs on PortSwigger Web Security Academy using Burp Suite to intercept traffic, test edge cases in Repeater and Intruder, inspect HTTP request/response anomalies, and understand remediation controls.',
      takeaways: [
        'Analyzed raw HTTP headers, parameters, cookies, and response behaviors to locate logic and validation weaknesses.',
        'Practiced reproducing SQL Injection, XSS, CSRF, and authentication flaws in controlled lab environments.',
        'Reviewed secure coding patterns and defensive controls that mitigate each vulnerability class.'
      ],
      placeholders: {
        screenshots: 'Space reserved for annotated Burp Suite Proxy and Repeater lab screenshots.',
        documentation: 'Space reserved for structured lab notes covering testing steps and remediation.',
        github: 'Repository link will be added once public lab writeups are published.'
      }
    },
    'lifi-audio-project': {
      platform: 'CKG Memorial Govt. College, Perambra (University of Calicut)',
      title: 'Wireless Audio Data Communication Using Visible Light (Li-Fi)',
      tools: ['LED Transmitter', 'Solar Panel Photodetector', '14-Parameter Trade-off Analysis'],
      highlights: [
        'High-speed light intensity modulation',
        'Line-of-sight communication',
        'Security considerations',
        'Li-Fi versus Wi-Fi comparative analysis',
        '14-parameter comparative trade-off analysis',
        'Hypothesis-driven troubleshooting'
      ],
      overview:
        'Worked as part of a five-member undergraduate team under Assistant Professor Jincy Thomas to build and test a visible-light wireless audio link, applying hypothesis-driven troubleshooting and quantitative comparison against RF-based Wi-Fi.',
      takeaways: [
        'Demonstrated wireless audio transmission using modulated visible light and a solar panel photodetector.',
        'Evaluated physical line-of-sight security properties and practical constraints of optical communication.',
        'Compiled a 14-parameter comparative trade-off analysis (Li-Fi vs. Wi-Fi) using quantitative reasoning.'
      ],
      placeholders: {
        screenshots: 'Space reserved for prototype circuit photos, hardware setup, and signal visuals.',
        documentation: 'Space reserved for the B.Sc. Physics report and 14-parameter Li-Fi vs. Wi-Fi matrix.',
        github: 'Documentation link will be added when project files are uploaded.'
      }
    }
  };

  const drawer = document.getElementById('project-drawer');
  const drawerPanel = document.getElementById('drawer-panel');
  const drawerPlatform = document.getElementById('drawer-platform');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerClose = document.getElementById('drawer-close');
  const drawerTabs = Array.from(document.querySelectorAll('[data-drawer-tab]'));
  const drawerBody = document.getElementById('drawer-body');
  const drawerTriggers = Array.from(document.querySelectorAll('[data-project-id]'));

  let activeProject = null;
  let activeDrawerTab = 'overview';

  function createCheckSvg() {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'check-icon');
    svg.innerHTML =
      '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>';
    return svg;
  }

  function renderDrawerBody() {
    if (!drawerBody || !activeProject) return;
    drawerBody.innerHTML = '';

    if (activeDrawerTab === 'overview') {
      const overviewBlock = document.createElement('div');
      overviewBlock.className = 'dark-card drawer-block';
      overviewBlock.innerHTML =
        '<h4>Approach &amp; Summary</h4><p></p>';
      overviewBlock.querySelector('p').textContent = activeProject.overview;
      drawerBody.appendChild(overviewBlock);

      const toolsBlock = document.createElement('div');
      toolsBlock.className = 'dark-card drawer-block';
      toolsBlock.innerHTML = '<h4>Tools &amp; Components</h4><div class="drawer-tags"></div>';
      const tagsContainer = toolsBlock.querySelector('.drawer-tags');
      activeProject.tools.forEach(function (tool) {
        const span = document.createElement('span');
        span.className = 'tool-tag';
        span.textContent = tool;
        tagsContainer.appendChild(span);
      });
      drawerBody.appendChild(toolsBlock);

      const topicsBlock = document.createElement('div');
      topicsBlock.className = 'dark-card drawer-block';
      topicsBlock.innerHTML = '<h4>Topics Covered</h4><ul class="drawer-topics"></ul>';
      const list = topicsBlock.querySelector('.drawer-topics');
      activeProject.highlights.forEach(function (topic) {
        const li = document.createElement('li');
        li.appendChild(createCheckSvg());
        const span = document.createElement('span');
        span.textContent = topic;
        li.appendChild(span);
        list.appendChild(li);
      });
      drawerBody.appendChild(topicsBlock);
    } else if (activeDrawerTab === 'takeaways') {
      activeProject.takeaways.forEach(function (item) {
        const card = document.createElement('div');
        card.className = 'dark-card drawer-takeaway';
        card.textContent = item;
        drawerBody.appendChild(card);
      });
    } else if (activeDrawerTab === 'artifacts') {
      const screens = document.createElement('div');
      screens.className = 'drawer-placeholder';
      screens.innerHTML =
        '<div class="drawer-placeholder-head"><svg class="icon-sm icon-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg><span>Screenshots</span></div><p></p>';
      screens.querySelector('p').textContent = activeProject.placeholders.screenshots;
      drawerBody.appendChild(screens);

      const docs = document.createElement('div');
      docs.className = 'drawer-placeholder';
      docs.innerHTML =
        '<div class="drawer-placeholder-head"><svg class="icon-sm icon-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg><span>Technical Documentation</span></div><p></p>';
      docs.querySelector('p').textContent = activeProject.placeholders.documentation;
      drawerBody.appendChild(docs);

      const repo = document.createElement('div');
      repo.className = 'dark-card drawer-repo-box';
      repo.innerHTML =
        '<div class="drawer-repo-left"><svg class="icon-sm icon-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg><span></span></div><span class="drawer-status-pill">Upcoming</span>';
      repo.querySelector('.drawer-repo-left span').textContent = activeProject.placeholders.github;
      drawerBody.appendChild(repo);
    }
  }

  function setDrawerTab(tabId) {
    activeDrawerTab = tabId;
    drawerTabs.forEach(function (tab) {
      const selected = tab.getAttribute('data-drawer-tab') === tabId;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
    });
    renderDrawerBody();
  }

  function openDrawer(projectId) {
    const project = PROJECT_DETAILS[projectId];
    if (!project || !drawer) return;

    activeProject = project;
    if (drawerPlatform) drawerPlatform.textContent = project.platform;
    if (drawerTitle) drawerTitle.textContent = project.title;
    setDrawerTab('overview');

    drawer.hidden = false;
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.hidden = true;
    activeProject = null;
    document.body.style.overflow = '';
  }

  drawerTriggers.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDrawer(btn.getAttribute('data-project-id'));
    });
  });

  drawerTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setDrawerTab(tab.getAttribute('data-drawer-tab') || 'overview');
    });
  });

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  if (drawer && drawerPanel) {
    drawer.addEventListener('click', closeDrawer);
    drawerPanel.addEventListener('click', function (event) {
      event.stopPropagation();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     8. One-Click Email Copy
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  let copyTimeout = null;

  function markCopied() {
    if (!copyEmailBtn || !copyEmailLabel) return;
    copyEmailBtn.classList.add('is-copied');
    copyEmailLabel.textContent = 'Copied';
    window.clearTimeout(copyTimeout);
    copyTimeout = window.setTimeout(function () {
      copyEmailBtn.classList.remove('is-copied');
      copyEmailLabel.textContent = 'Copy';
    }, 1800);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email') || 'aswanthp9645@gmail.com';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(markCopied).catch(function () {});
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Validated Contact Form (opens pre-filled mailto draft)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const successName = document.getElementById('success-name');
  const mailtoLaunch = document.getElementById('mailto-launch');
  const resetFormBtn = document.getElementById('reset-form-btn');

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectSelect = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');

  const nameError = document.getElementById('contact-name-error');
  const emailError = document.getElementById('contact-email-error');
  const messageError = document.getElementById('contact-message-error');

  function setFieldError(input, errorEl, msg) {
    if (!input || !errorEl) return;
    if (msg) {
      input.classList.add('has-error');
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = msg;
      errorEl.hidden = false;
    } else {
      input.classList.remove('has-error');
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.hidden = true;
    }
  }

  if (nameInput) {
    nameInput.addEventListener('input', function () {
      setFieldError(nameInput, nameError, '');
    });
  }
  if (emailInput) {
    emailInput.addEventListener('input', function () {
      setFieldError(emailInput, emailError, '');
    });
  }
  if (messageInput) {
    messageInput.addEventListener('input', function () {
      setFieldError(messageInput, messageError, '');
    });
  }

  if (contactForm && formSuccess) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nameVal = (nameInput ? nameInput.value : '').trim();
      const emailVal = (emailInput ? emailInput.value : '').trim();
      const subjectVal = subjectSelect
        ? subjectSelect.value
        : 'Entry-Level Cybersecurity / SOC Opportunity';
      const messageVal = (messageInput ? messageInput.value : '').trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, nameError, 'Please enter your name (at least 2 characters).');
        valid = false;
      } else {
        setFieldError(nameInput, nameError, '');
      }

      if (!emailVal) {
        setFieldError(emailInput, emailError, 'Please enter your email address.');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(emailInput, emailError, 'Please enter a valid email address.');
        valid = false;
      } else {
        setFieldError(emailInput, emailError, '');
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, messageError, 'Please enter a message (at least 10 characters).');
        valid = false;
      } else {
        setFieldError(messageInput, messageError, '');
      }

      if (!valid) return;

      if (successName) successName.textContent = nameVal;
      if (mailtoLaunch) {
        const subject = encodeURIComponent(subjectVal || 'Portfolio Inquiry');
        const body = encodeURIComponent(
          'Hi Aswanth,\n\n' + messageVal + '\n\nBest regards,\n' + nameVal + '\n(' + emailVal + ')'
        );
        mailtoLaunch.setAttribute(
          'href',
          'mailto:aswanthp9645@gmail.com?subject=' + subject + '&body=' + body
        );
      }

      contactForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn && contactForm && formSuccess) {
    resetFormBtn.addEventListener('click', function () {
      contactForm.reset();
      setFieldError(nameInput, nameError, '');
      setFieldError(emailInput, emailError, '');
      setFieldError(messageInput, messageError, '');
      formSuccess.hidden = true;
      contactForm.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
     10. Footer Year
     ------------------------------------------------------------------------ */
  const footerYear = document.getElementById('footer-year');
  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
})();
