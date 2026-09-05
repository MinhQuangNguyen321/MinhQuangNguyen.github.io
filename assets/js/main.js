/**
 * Portfolio JavaScript • Nguyen Minh Quang (CS @ UIT)
 * Interactive logic inspired by 21oaks.org
 */

// Force scroll to top on reload/refresh
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});
if (window.location.hash) {
  history.replaceState(
    null,
    document.title,
    window.location.pathname + window.location.search,
  );
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", () => {
  // Ensure top on DOM ready
  window.scrollTo(0, 0);
  // Brand icons SVG templates (GitHub & LinkedIn - resilient fallback for Lucide)
  const GITHUB_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-icon lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`;

  const LINKEDIN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide-icon lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`;

  function renderBrandIcons() {
    document.querySelectorAll('[data-lucide="github"]').forEach((el) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = GITHUB_SVG.trim();
      el.replaceWith(wrapper.firstElementChild);
    });

    document.querySelectorAll('[data-lucide="linkedin"]').forEach((el) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = LINKEDIN_SVG.trim();
      el.replaceWith(wrapper.firstElementChild);
    });
  }

  function initIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
    renderBrandIcons();
  }

  // Initialize Lucide Icons & Brand Icons
  initIcons();

  /* --------------------------------------------------------------------------
     1. THEME TOGGLE (LIGHT / DARK) - Default: Light Theme
     -------------------------------------------------------------------------- */
  const html = document.documentElement;
  const body = document.body;
  const themeToggle = document.getElementById("themeToggle");

  // Check stored preference, default to 'light'
  const savedTheme = localStorage.getItem("mq_theme") || "light";
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = html.getAttribute("data-theme") || "light";
      const newTheme = currentTheme === "light" ? "dark" : "light";
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    html.setAttribute("data-theme", theme);
    if (theme === "dark") {
      body.classList.remove("is-light");
      body.classList.add("is-dark");
    } else {
      body.classList.remove("is-dark");
      body.classList.add("is-light");
    }
    localStorage.setItem("mq_theme", theme);
  }

  /* --------------------------------------------------------------------------
     1.1 LANGUAGE SWITCHER (VIETNAMESE & ENGLISH)
     -------------------------------------------------------------------------- */
  const langToggle = document.getElementById("langToggle");
  const mobileLangToggle = document.getElementById("mobileLangToggle");
  let currentLang = localStorage.getItem("mq_lang") || "vi";

  function setLanguage(lang) {
    currentLang = lang === "en" ? "en" : "vi";
    localStorage.setItem("mq_lang", currentLang);
    document.documentElement.setAttribute("lang", currentLang);

    // Update active class on all lang indicators
    document.querySelectorAll(".lang-code").forEach((el) => {
      if (el.getAttribute("data-lang") === currentLang) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });

    // Apply translations dictionary
    if (typeof translations !== "undefined" && translations[currentLang]) {
      const dict = translations[currentLang];

      // Pure text content
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      // HTML content (for scribbles, bold, links)
      document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (dict[key] !== undefined) {
          el.innerHTML = dict[key];
        }
      });

      // Titles / Tooltips
      document.querySelectorAll("[data-i18n-title]").forEach((el) => {
        const key = el.getAttribute("data-i18n-title");
        if (dict[key] !== undefined) {
          el.setAttribute("title", dict[key]);
        }
      });
    }

    // Refresh icons inside dynamically updated blocks
    initIcons();
  }

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const nextLang = currentLang === "vi" ? "en" : "vi";
      setLanguage(nextLang);
    });
  }

  if (mobileLangToggle) {
    mobileLangToggle.addEventListener("click", () => {
      const nextLang = currentLang === "vi" ? "en" : "vi";
      setLanguage(nextLang);
    });
  }

  // Initialize Language
  setLanguage(currentLang);

  /* --------------------------------------------------------------------------
     2. HEADER SCROLL & DYNAMIC STATE
     -------------------------------------------------------------------------- */
  const header = document.getElementById("header");

  function handleScroll() {
    if (window.scrollY > 35) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* --------------------------------------------------------------------------
     3. ACTIVE NAVIGATION LINK SPY
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function highlightNav() {
    const scrollY = window.pageYOffset + 140;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightNav, { passive: true });

  /* --------------------------------------------------------------------------
     4. MOBILE MENU DRAWER
     -------------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", isOpen);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
      });
    });

    document.addEventListener("click", (e) => {
      if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileNav.classList.remove("open");
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. INTERACTIVE HOTSPOTS (Mobile Click Support)
     -------------------------------------------------------------------------- */
  const hotspotPins = document.querySelectorAll(".hotspot-pin");

  hotspotPins.forEach((pin) => {
    pin.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = pin.classList.contains("is-active");
      hotspotPins.forEach((p) => p.classList.remove("is-active"));
      if (!isActive) {
        pin.classList.add("is-active");
      }
    });
  });

  document.addEventListener("click", () => {
    hotspotPins.forEach((p) => p.classList.remove("is-active"));
  });

  /* --------------------------------------------------------------------------
     6. COPY TO CLIPBOARD & TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  const copyButtons = document.querySelectorAll(".copy-btn");
  const toast = document.getElementById("toast");
  let toastTimeout;

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute("data-copy");
      if (!textToCopy) return;

      const prefix =
        currentLang === "en" ? "Copied to clipboard: " : "Đã sao chép: ";
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`${prefix}${textToCopy}`);
      } catch (err) {
        // Fallback
        const textarea = document.createElement("textarea");
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
        showToast(`${prefix}${textToCopy}`);
      }
    });
  });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2500);
  }

  /* --------------------------------------------------------------------------
     7. REALTIME CLOCK (HO CHI MINH CITY - GMT+7)
     -------------------------------------------------------------------------- */
  const clockElement = document.getElementById("localClock");

  function updateClock() {
    if (!clockElement) return;
    const now = new Date();
    // Format in Ho Chi Minh City timezone
    const options = {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    };
    const timeString = new Intl.DateTimeFormat("vi-VN", options).format(now);
    clockElement.textContent = `Ho Chi Minh City, VN (GMT+7) • ${timeString}`;
  }

  updateClock();
  setInterval(updateClock, 1000);

  /* --------------------------------------------------------------------------
     8. BACK TO TOP
     -------------------------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. SCROLL REVEAL OBSERVER (21OAKS VIEWPORT TRANSITIONS)
     -------------------------------------------------------------------------- */
  const revealSelectors = [
    ".hero-lead",
    ".hero-title",
    ".hero-subtitle",
    ".hero-cta-cluster",
    ".hero-portrait-card",
    ".hero-showcase-frame",
    ".about-statement-col",
    ".about-content-col .about-card",
    ".skills-section .section-label-wrapper",
    ".skills-section .section-heading",
    ".skills-section .section-sub-desc",
    ".skills-grid .skill-category-card",
    ".roadmap-section .section-label-wrapper",
    ".roadmap-section .section-heading",
    ".roadmap-section .section-sub-desc",
    ".roadmap-timeline .timeline-item",
    ".projects-section .section-label-wrapper",
    ".projects-section .section-heading",
    ".projects-disclaimer-pill",
    ".projects-grid .project-card",
    ".contact-banner",
    ".contact-cards-grid .contact-item-card",
    ".direct-action-box",
    ".footer-container",
    "[data-reveal]",
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(", "));

  revealElements.forEach((el) => {
    el.classList.add("reveal-on-scroll");
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");

            // If the element has or contains SVG scribbles, animate them
            const scribbles = entry.target.querySelectorAll(".scribble-svg");
            scribbles.forEach((svg) => {
              svg.style.animation = "none";
              void svg.offsetWidth;
              svg.style.animation =
                "scribble-draw 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards";
            });

            // Keep revealed once triggered
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((el) => {
      revealObserver.observe(el);
    });

    // Also observe standalone scribble SVG elements
    const scribbleElements = document.querySelectorAll(".scribble-svg");
    const scribbleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.animation = "none";
            void entry.target.offsetWidth;
            entry.target.style.animation =
              "scribble-draw 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards";
          }
        });
      },
      { threshold: 0.15 },
    );
    scribbleElements.forEach((el) => scribbleObserver.observe(el));
  } else {
    // Fallback: reveal all immediately if IntersectionObserver is not supported
    revealElements.forEach((el) => el.classList.add("is-revealed"));
  }
});
