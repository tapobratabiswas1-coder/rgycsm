/**
 * RGYCSM Website — Interactive UI & Content Renderer (Vanilla JS ES Module)
 * Zero external runtime frameworks.
 */

import { SITE_DATA } from "./site-data.js";
import {
  buildWhatsAppEnquiry,
  calculateTilt3D,
  filterCourses,
  filterGalleryItems,
  getConfiguredSocialLinks,
  getCourseFilterOptions,
  hasActiveCourseFilters,
  isTanmoyPhotoItem,
  MONITOR_TYPING_PHRASES,
  normalizeAccent,
  normalizeTheme,
  readAppearancePrefs,
  saveAppearancePrefs,
  stepTypingState,
  validateEnquiryForm,
  wrapIndex
} from "./utils.js";

/** @type {Record<string, string>} */
const FEATURE_ICONS = {
  monitor: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  award: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>`,
  compass: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>`
};

/** @type {Record<string, string>} */
const SOCIAL_ICONS = {
  instagram: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
  facebook: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>`,
  x: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`
};

/** @type {Record<string, string>} */
const PLATE_SVGS = {
  classroom: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="14" width="60" height="38" rx="4"></rect><path d="M28 62h24M40 52v10M20 26h18M20 34h30M20 42h22"></path></svg>`,
  students: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="28" cy="28" r="8"></circle><circle cx="52" cy="28" r="8"></circle><path d="M14 58c0-8 6-14 14-14s14 6 14 14M38 58c0-8 6-14 14-14s14 6 14 14"></path></svg>`,
  activities: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="16" width="52" height="48" rx="4"></rect><path d="M24 30h32M24 40h22M24 50h28"></path></svg>`,
  events: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="20" width="52" height="44" rx="4"></rect><path d="M26 12v14M54 12v14M14 34h52M30 46h20"></path></svg>`,
  faculty: `<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="40" cy="28" r="11"></circle><path d="M20 62c0-11 9-18 20-18s20 7 20 18"></path></svg>`
};

/**
 * Escapes HTML special characters for safe template insertion.
 * @param {string} value
 * @returns {string}
 */
function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Application State
 */
const state = {
  theme: "light",
  accent: "emerald",
  courseFilters: {
    category: "All",
    duration: "All",
    level: "All"
  },
  testimonialIndex: 0,
  testimonialAutoplayPaused: false,
  galleryFilter: "All",
  lightboxIndex: 0
};

/* ==========================================================================
   1. Theme & Accent Palette Controller (Independent + localStorage)
   ========================================================================== */

function applyAppearance(theme, accent, persist = true) {
  state.theme = normalizeTheme(theme);
  state.accent = normalizeAccent(accent);

  const root = document.documentElement;
  root.setAttribute("data-theme", state.theme);
  root.setAttribute("data-accent", state.accent);

  if (persist) {
    saveAppearancePrefs(window.localStorage, {
      theme: state.theme,
      accent: state.accent
    });
  }

  // Sync desktop & mobile theme toggles
  const isDark = state.theme === "dark";
  const nextLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  const desktopToggle = document.getElementById("theme-toggle-desktop");
  if (desktopToggle) {
    desktopToggle.setAttribute("aria-pressed", String(isDark));
    desktopToggle.setAttribute("aria-label", nextLabel);
  }

  const mobileToggle = document.getElementById("theme-toggle-mobile");
  if (mobileToggle) {
    mobileToggle.setAttribute("aria-pressed", String(isDark));
    mobileToggle.setAttribute("aria-label", nextLabel);
    const labelSpan = mobileToggle.querySelector(".theme-label-text");
    if (labelSpan) {
      labelSpan.textContent = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
  }

  // Sync all accent colour swatch buttons (desktop + mobile)
  document.querySelectorAll("[data-accent-choice]").forEach((btn) => {
    const choice = btn.getAttribute("data-accent-choice");
    btn.setAttribute("aria-pressed", String(choice === state.accent));
  });
}

function initAppearanceControls() {
  const saved = readAppearancePrefs(window.localStorage);
  applyAppearance(saved.theme, saved.accent, false);

  const toggleTheme = () => {
    const nextTheme = state.theme === "dark" ? "light" : "dark";
    applyAppearance(nextTheme, state.accent, true);
  };

  document.getElementById("theme-toggle-desktop")?.addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle-mobile")?.addEventListener("click", toggleTheme);

  document.querySelectorAll("[data-accent-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-accent-choice");
      if (choice) {
        applyAppearance(state.theme, choice, true);
      }
    });
  });
}

/* ==========================================================================
   2. Responsive Mobile Navigation Drawer & Scroll Active Links
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  let savedScrollY = 0;

  const syncDrawerTop = () => {
    if (!header) return;
    const height = Math.round(header.getBoundingClientRect().height);
    if (height > 0) {
      drawer.style.setProperty("--mobile-drawer-top", `${height}px`);
    }
  };

  const setOpen = (isOpen, restoreScroll = true) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");

    if (isOpen) {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      document.documentElement.classList.add("mobile-nav-open");
      document.body.style.top = `-${savedScrollY}px`;
      document.body.classList.add("mobile-nav-open");
      syncDrawerTop();
      drawer.hidden = false;
      drawer.scrollTop = 0;
    } else {
      const wasLocked = document.body.classList.contains("mobile-nav-open");
      drawer.hidden = true;
      document.documentElement.classList.remove("mobile-nav-open");
      document.body.classList.remove("mobile-nav-open");
      document.body.style.top = "";
      if (wasLocked && restoreScroll) {
        window.scrollTo({ top: savedScrollY, behavior: "instant" });
      }
    }
  };

  toggleBtn.addEventListener("click", () => {
    const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!expanded);
  });

  // Close drawer when any mobile link or CTA is activated (restores scrolling & navigates cleanly)
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#") && href.length > 1) {
        const target = document.getElementById(href.slice(1));
        if (target) {
          event.preventDefault();
          setOpen(false, true);
          target.scrollIntoView({ behavior: "smooth" });
          if (window.history && window.history.replaceState) {
            window.history.replaceState(null, "", href);
          }
          return;
        }
      }
      setOpen(false, true);
    });
  });

  // Close drawer on Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setOpen(false);
      toggleBtn.focus();
    }
  });

  // Close drawer cleanly when resizing up to desktop, or re-sync header offset on viewport change
  const handleViewportChange = () => {
    if (drawer.hidden) return;
    if (window.innerWidth > 1120) {
      setOpen(false);
    } else {
      syncDrawerTop();
    }
  };

  window.addEventListener("resize", handleViewportChange);
  window.visualViewport?.addEventListener("resize", handleViewportChange);

  // Lightweight IntersectionObserver to highlight active section in desktop nav
  const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });
  }
}

/* ==========================================================================
   3. Dynamic Content Rendering from js/site-data.js
   ========================================================================== */

function renderStatsAndAbout() {
  const statsContainer = document.getElementById("hero-stats");
  if (statsContainer) {
    statsContainer.innerHTML = SITE_DATA.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <p class="stat-value">${escapeHtml(stat.value)}</p>
          <p class="stat-label">${escapeHtml(stat.label)}</p>
          <p class="stat-detail">${escapeHtml(stat.detail)}</p>
        </div>`
      )
      .join("");
  }

  const aboutLead = document.getElementById("about-lead");
  if (aboutLead) {
    aboutLead.textContent = SITE_DATA.organisation.aboutLead;
  }

  const aboutPullQuote = document.getElementById("about-pull-quote");
  if (aboutPullQuote) {
    aboutPullQuote.textContent = `“${SITE_DATA.organisation.aboutPullQuote}”`;
  }

  const aboutParagraphs = document.getElementById("about-paragraphs");
  if (aboutParagraphs) {
    aboutParagraphs.innerHTML = SITE_DATA.organisation.aboutParagraphs
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join("");
  }
}

function renderWhyChooseUs() {
  const container = document.getElementById("why-grid");
  if (!container) return;

  container.innerHTML = SITE_DATA.whyChooseUs
    .map(
      (item) => `
      <article class="feature-card">
        <div class="feature-top">
          <span class="feature-icon">${FEATURE_ICONS[item.icon] || FEATURE_ICONS.monitor}</span>
          <span class="feature-index">${escapeHtml(item.index)}.</span>
        </div>
        <h3 class="feature-title">${escapeHtml(item.title)}</h3>
        <p class="feature-desc">${escapeHtml(item.description)}</p>
      </article>`
    )
    .join("");
}

function initCourseFilters() {
  const durationSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("course-duration-filter"));
  const levelSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("course-level-filter"));
  const resetBtn = document.getElementById("course-filter-reset");
  const options = getCourseFilterOptions(SITE_DATA.courses);

  if (durationSelect) {
    durationSelect.innerHTML =
      `<option value="All">All Durations</option>` +
      options.durations
        .map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`)
        .join("");

    durationSelect.addEventListener("change", () => {
      state.courseFilters.duration = durationSelect.value || "All";
      renderCourses();
    });
  }

  if (levelSelect) {
    levelSelect.innerHTML =
      `<option value="All">All Levels</option>` +
      options.levels
        .map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`)
        .join("");

    levelSelect.addEventListener("change", () => {
      state.courseFilters.level = levelSelect.value || "All";
      renderCourses();
    });
  }

  resetBtn?.addEventListener("click", resetCourseFilters);
}

function resetCourseFilters() {
  state.courseFilters = { category: "All", duration: "All", level: "All" };
  const durationSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("course-duration-filter"));
  const levelSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("course-level-filter"));
  if (durationSelect) durationSelect.value = "All";
  if (levelSelect) levelSelect.value = "All";
  renderCourses();
}

function renderCourses() {
  const filterContainer = document.getElementById("course-filters");
  const gridContainer = document.getElementById("courses-grid");
  const countEl = document.getElementById("course-results-count");
  const resetBtn = document.getElementById("course-filter-reset");
  if (!filterContainer || !gridContainer) return;

  const { categories } = getCourseFilterOptions(SITE_DATA.courses);
  const tabCategories = ["All", ...categories];

  filterContainer.innerHTML = tabCategories
    .map((category) => {
      const label = category === "All" ? "All Programs" : category;
      const isSelected = state.courseFilters.category === category;
      return `<button type="button" role="tab" class="filter-tab" data-course-filter="${escapeHtml(category)}" aria-selected="${isSelected}">${escapeHtml(label)}</button>`;
    })
    .join("");

  const visibleCourses = filterCourses(SITE_DATA.courses, state.courseFilters);
  const totalCount = SITE_DATA.courses.length;
  const isFiltered = hasActiveCourseFilters(state.courseFilters);

  if (countEl) {
    countEl.textContent = `Showing ${visibleCourses.length} of ${totalCount} programs`;
  }
  if (resetBtn) {
    resetBtn.hidden = !isFiltered;
  }

  if (visibleCourses.length === 0) {
    gridContainer.innerHTML = `
      <div class="courses-empty">
        <h3>No programs match these filters</h3>
        <p>Try resetting one of the filters, or message our centres directly to ask about flexible batch schedules and personalised guidance.</p>
        <div class="courses-empty-actions">
          <button type="button" class="btn btn-primary btn-sm" id="empty-reset-filters">Reset All Filters</button>
          <a href="#admission" class="btn btn-outline btn-sm">Send General Enquiry</a>
        </div>
      </div>`;

    document.getElementById("empty-reset-filters")?.addEventListener("click", resetCourseFilters);
  } else {
    gridContainer.innerHTML = visibleCourses
      .map(
        (course, idx) => `
        <article class="course-card" style="animation-delay: ${Math.min(idx * 35, 180)}ms">
          <div>
            <div class="course-meta">
              <span class="course-index">${escapeHtml(course.index)}</span>
              <span aria-hidden="true">/</span>
              <span>${escapeHtml(course.category)}</span>
            </div>
            <h3 class="course-title">${escapeHtml(course.title)}</h3>
            <p class="course-attributes">
              <span>${escapeHtml(course.duration)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(course.level)} Level</span>
            </p>
            <p class="course-summary">${escapeHtml(course.summary)}</p>
            <ul class="course-points">
              ${course.focusAreas.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
            </ul>
          </div>
          <div class="course-footer">
            <div class="course-enquiry-notes">
              <span>${escapeHtml(course.feeNote)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(course.durationNote)}</span>
            </div>
            <div>
              <button type="button" class="text-link-btn" data-enquire-course="${escapeHtml(course.category)}">
                Enquire About ${escapeHtml(course.title)} →
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  // Attach tab click handlers
  filterContainer.querySelectorAll("[data-course-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-course-filter") || "All";
      state.courseFilters.category = next;
      renderCourses();
    });
  });

  // Attach course -> Admission form handoff buttons
  gridContainer.querySelectorAll("[data-enquire-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const courseName = btn.getAttribute("data-enquire-course") || "";
      prefillAndScrollToEnquiry({ course: courseName });
    });
  });
}

/* ==========================================================================
   3.5. Student Testimonials Slider
   ========================================================================== */

function initTestimonialsSlider() {
  const slider = document.getElementById("testimonial-slider");
  const track = document.getElementById("testimonial-track");
  const dotsContainer = document.getElementById("testimonial-dots");
  const counterEl = document.getElementById("testimonial-counter");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");
  const autoplayBtn = document.getElementById("testimonial-autoplay-toggle");

  const items = SITE_DATA.testimonials || [];
  if (!slider || !track || !dotsContainer || items.length === 0) return;

  track.innerHTML = items
    .map(
      (item, index) => `
      <article
        class="testimonial-slide"
        role="tabpanel"
        aria-roledescription="slide"
        aria-label="Testimonial ${index + 1} of ${items.length}"
      >
        <div class="testimonial-quote-col">
          <div>
            <span class="testimonial-mark" aria-hidden="true">“</span>
            <blockquote class="testimonial-quote">${escapeHtml(item.quote)}</blockquote>
          </div>

          <div class="testimonial-author">
            <span class="testimonial-avatar" aria-hidden="true">${escapeHtml(item.initials)}</span>
            <div>
              <p class="testimonial-name">${escapeHtml(item.name)}</p>
              <p class="testimonial-meta">${escapeHtml(item.program)} · ${escapeHtml(item.centre)}</p>
            </div>
          </div>
        </div>

        <aside class="testimonial-journey-col" aria-label="Learning progress summary">
          <p class="journey-heading">Learning Journey</p>
          <div class="journey-block">
            <span class="journey-label">Starting Point</span>
            <p class="journey-text">${escapeHtml(item.startingPoint)}</p>
          </div>
          <div class="journey-block">
            <span class="journey-label">Practical Skill Outcome</span>
            <p class="journey-text">${escapeHtml(item.outcome)}</p>
          </div>
        </aside>
      </article>`
    )
    .join("");

  dotsContainer.innerHTML = items
    .map(
      (item, index) => `
      <button
        type="button"
        role="tab"
        class="testimonial-dot"
        data-slide-index="${index}"
        aria-selected="${index === 0}"
        aria-label="View testimonial ${index + 1} from ${escapeHtml(item.name)}"
      >
        ${String(index + 1).padStart(2, "0")}
      </button>`
    )
    .join("");

  const slides = Array.from(track.querySelectorAll(".testimonial-slide"));
  const dots = Array.from(dotsContainer.querySelectorAll(".testimonial-dot"));

  const updateSlide = (nextIdx) => {
    state.testimonialIndex = wrapIndex(nextIdx, 0, items.length);
    track.style.transform = `translateX(-${state.testimonialIndex * 100}%)`;

    slides.forEach((slide, idx) => {
      slide.setAttribute("aria-hidden", String(idx !== state.testimonialIndex));
    });

    dots.forEach((dot, idx) => {
      dot.setAttribute("aria-selected", String(idx === state.testimonialIndex));
    });

    if (counterEl) {
      const current = String(state.testimonialIndex + 1).padStart(2, "0");
      const total = String(items.length).padStart(2, "0");
      counterEl.textContent = `${current} / ${total}`;
    }
  };

  prevBtn?.addEventListener("click", () => updateSlide(state.testimonialIndex - 1));
  nextBtn?.addEventListener("click", () => updateSlide(state.testimonialIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const idx = Number(dot.getAttribute("data-slide-index") || "0");
      updateSlide(idx);
    });
  });

  // Keyboard Left/Right navigation within carousel
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      updateSlide(state.testimonialIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      updateSlide(state.testimonialIndex + 1);
    }
  });

  // Touch swipe support on mobile
  let touchStartX = 0;
  let touchDeltaX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0]?.clientX || 0;
      touchDeltaX = 0;
    },
    { passive: true }
  );
  track.addEventListener(
    "touchmove",
    (e) => {
      touchDeltaX = (e.touches[0]?.clientX || 0) - touchStartX;
    },
    { passive: true }
  );
  track.addEventListener(
    "touchend",
    () => {
      if (Math.abs(touchDeltaX) > 45) {
        updateSlide(state.testimonialIndex + (touchDeltaX < 0 ? 1 : -1));
      }
      touchStartX = 0;
      touchDeltaX = 0;
    },
    { passive: true }
  );

  // Respect prefers-reduced-motion & allow user Pause/Resume
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  state.testimonialAutoplayPaused = prefersReduced;
  let hoverOrFocusPaused = false;

  const syncAutoplayUi = () => {
    if (!autoplayBtn) return;
    autoplayBtn.setAttribute("aria-pressed", String(state.testimonialAutoplayPaused));
    autoplayBtn.setAttribute(
      "aria-label",
      state.testimonialAutoplayPaused
        ? "Resume testimonial auto-advance"
        : "Pause testimonial auto-advance"
    );
  };

  autoplayBtn?.addEventListener("click", () => {
    state.testimonialAutoplayPaused = !state.testimonialAutoplayPaused;
    syncAutoplayUi();
  });

  slider.addEventListener("mouseenter", () => {
    hoverOrFocusPaused = true;
  });
  slider.addEventListener("mouseleave", () => {
    hoverOrFocusPaused = false;
  });
  slider.addEventListener("focusin", () => {
    hoverOrFocusPaused = true;
  });
  slider.addEventListener("focusout", () => {
    hoverOrFocusPaused = false;
  });

  window.setInterval(() => {
    if (!state.testimonialAutoplayPaused && !hoverOrFocusPaused && !document.hidden) {
      updateSlide(state.testimonialIndex + 1);
    }
  }, 6500);

  syncAutoplayUi();
  updateSlide(0);
}

function renderTeachers() {
  const container = document.getElementById("teachers-stack");
  if (!container) return;

  container.innerHTML = SITE_DATA.teachers
    .map((teacher) => {
      const reversedClass = teacher.layout === "photo-right" ? " is-reversed" : "";
      const bioHtml = teacher.bio.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
      const tiltAttrs = isTanmoyPhotoItem(teacher)
        ? ' data-tilt-3d="true" data-tilt-max="7.5"'
        : "";

      return `
      <article class="teacher-profile${reversedClass}">
        <figure class="teacher-media">
          <div class="teacher-photo-frame"${tiltAttrs}>
            <img
              src="${escapeHtml(teacher.photo)}"
              alt="${escapeHtml(teacher.photoAlt)}"
              class="teacher-photo"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            />
          </div>
        </figure>
        <div class="teacher-content">
          <p class="teacher-kicker">${escapeHtml(teacher.role)}</p>
          <h3 class="teacher-name">${escapeHtml(teacher.name)}</h3>
          <p class="teacher-highlight">${escapeHtml(teacher.experienceHighlight)}</p>
          <div class="teacher-bio">${bioHtml}</div>
          <p class="teacher-meta">${escapeHtml(teacher.centres)}</p>
        </div>
      </article>`;
    })
    .join("");

  // Graceful fallback if any teacher image fails to load
  container.querySelectorAll("img.teacher-photo").forEach((img) => {
    img.addEventListener("error", () => {
      const frame = img.parentElement;
      if (!frame) return;
      frame.innerHTML = `<div class="gallery-plate">${PLATE_SVGS.faculty}<span class="gallery-plate-tag">Faculty Portrait</span></div>`;
    });
  });

  attachTilt3D(container);
}

/* ==========================================================================
   4. Gallery & Lightweight Accessible Lightbox
   ========================================================================== */

function getGalleryPlateHtml(item) {
  if (item.image) {
    return `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
  }
  const svg = PLATE_SVGS[item.plateVariant] || PLATE_SVGS.classroom;
  return `<div class="gallery-plate">${svg}<span class="gallery-plate-tag">${escapeHtml(item.category)} · ${escapeHtml(item.location)}</span></div>`;
}

function renderGallery() {
  const filterContainer = document.getElementById("gallery-filters");
  const gridContainer = document.getElementById("gallery-grid");
  if (!filterContainer || !gridContainer) return;

  const categories = ["All", "Classroom", "Students", "Teachers", "Activities", "Events"];

  filterContainer.innerHTML = categories
    .map((category) => {
      const isSelected = state.galleryFilter === category;
      return `<button type="button" role="tab" class="filter-tab" data-gallery-filter="${escapeHtml(category)}" aria-selected="${isSelected}">${escapeHtml(category)}</button>`;
    })
    .join("");

  const visibleItems = filterGalleryItems(SITE_DATA.gallery, state.galleryFilter);

  gridContainer.innerHTML = visibleItems
    .map((item, index) => {
      const tiltAttrs = isTanmoyPhotoItem(item)
        ? ' data-tilt-3d="true" data-tilt-max="6.5"'
        : "";
      return `
      <button
        type="button"
        class="gallery-card"
        data-gallery-index="${index}"${tiltAttrs}
        aria-label="Preview ${escapeHtml(item.title)}"
      >
        <div class="gallery-thumb">
          ${getGalleryPlateHtml(item)}
        </div>
        <div class="gallery-body">
          <span class="gallery-meta">${escapeHtml(item.category)} · ${escapeHtml(item.location)}</span>
          <h3 class="gallery-title">${escapeHtml(item.title)}</h3>
          <p class="gallery-caption">${escapeHtml(item.caption)}</p>
        </div>
      </button>`;
    })
    .join("");

  filterContainer.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.galleryFilter = btn.getAttribute("data-gallery-filter") || "All";
      renderGallery();
    });
  });

  gridContainer.querySelectorAll("[data-gallery-index]").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number(card.getAttribute("data-gallery-index") || "0");
      openLightbox(idx);
    });
  });

  attachTilt3D(gridContainer);
}

function renderLightboxItem() {
  const visibleItems = filterGalleryItems(SITE_DATA.gallery, state.galleryFilter);
  if (visibleItems.length === 0) return;

  const current = visibleItems[state.lightboxIndex] || visibleItems[0];
  const counterEl = document.getElementById("lightbox-counter");
  const mediaEl = document.getElementById("lightbox-media");
  const catEl = document.getElementById("lightbox-category");
  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-desc");

  if (counterEl) counterEl.textContent = `${state.lightboxIndex + 1} / ${visibleItems.length}`;
  if (catEl) catEl.textContent = `${current.category} · ${current.location}`;
  if (titleEl) titleEl.textContent = current.title;
  if (descEl) descEl.textContent = current.caption;
  if (mediaEl) {
    mediaEl.innerHTML = getGalleryPlateHtml(current);
  }
}

function openLightbox(index) {
  const dialog = /** @type {HTMLDialogElement | null} */ (document.getElementById("gallery-lightbox"));
  if (!dialog) return;
  const visibleItems = filterGalleryItems(SITE_DATA.gallery, state.galleryFilter);
  if (visibleItems.length === 0) return;

  state.lightboxIndex = wrapIndex(index, 0, visibleItems.length);
  renderLightboxItem();
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function initLightbox() {
  const dialog = /** @type {HTMLDialogElement | null} */ (document.getElementById("gallery-lightbox"));
  if (!dialog) return;

  const closeDialog = () => {
    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  };

  const step = (delta) => {
    const visibleItems = filterGalleryItems(SITE_DATA.gallery, state.galleryFilter);
    if (visibleItems.length === 0) return;
    state.lightboxIndex = wrapIndex(state.lightboxIndex, delta, visibleItems.length);
    renderLightboxItem();
  };

  document.getElementById("lightbox-close")?.addEventListener("click", closeDialog);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => step(-1));
  document.getElementById("lightbox-next")?.addEventListener("click", () => step(1));

  // Backdrop click closes dialog
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeDialog();
    }
  });

  // Left/Right arrow navigation while open
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    }
  });
}

/* ==========================================================================
   5. Admission Enquiry Form Validation & WhatsApp Composer
   ========================================================================== */

/**
 * Pre-selects course or centre and scrolls smoothly to the Admission Enquiry form.
 * @param {{ course?: string, centre?: string }} preset
 */
function prefillAndScrollToEnquiry(preset) {
  const courseSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("course-interest"));
  const centreSelect = /** @type {HTMLSelectElement | null} */ (document.getElementById("preferred-centre"));
  const admissionSection = document.getElementById("admission");

  if (preset.course && courseSelect) {
    courseSelect.value = preset.course;
    courseSelect.removeAttribute("aria-invalid");
    const err = document.getElementById("error-course-interest");
    if (err) err.textContent = "";
  }
  if (preset.centre && centreSelect) {
    centreSelect.value = preset.centre;
    centreSelect.removeAttribute("aria-invalid");
    const err = document.getElementById("error-preferred-centre");
    if (err) err.textContent = "";
  }

  admissionSection?.scrollIntoView({ behavior: "smooth" });
  document.getElementById("student-name")?.focus({ preventScroll: true });
}

function initAdmissionForm() {
  const form = /** @type {HTMLFormElement | null} */ (document.getElementById("admission-form"));
  if (!form) return;

  // Wire "Enquire for Karkaria / Gopalpur" buttons in Centres section
  document.querySelectorAll("[data-select-centre]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const centre = btn.getAttribute("data-select-centre") || "";
      prefillAndScrollToEnquiry({ centre });
    });
  });

  const fieldMap = {
    studentName: {
      input: /** @type {HTMLInputElement | null} */ (document.getElementById("student-name")),
      error: document.getElementById("error-student-name")
    },
    phone: {
      input: /** @type {HTMLInputElement | null} */ (document.getElementById("student-phone")),
      error: document.getElementById("error-student-phone")
    },
    course: {
      input: /** @type {HTMLSelectElement | null} */ (document.getElementById("course-interest")),
      error: document.getElementById("error-course-interest")
    },
    centre: {
      input: /** @type {HTMLSelectElement | null} */ (document.getElementById("preferred-centre")),
      error: document.getElementById("error-preferred-centre")
    },
    message: {
      input: /** @type {HTMLTextAreaElement | null} */ (document.getElementById("additional-message")),
      error: document.getElementById("error-additional-message")
    }
  };

  const previewBox = document.getElementById("whatsapp-preview");
  const messagePre = document.getElementById("whatsapp-message-text");
  const directLink = /** @type {HTMLAnchorElement | null} */ (document.getElementById("whatsapp-direct-link"));
  const copyBtn = document.getElementById("copy-whatsapp-msg");
  const resetPreviewBtn = document.getElementById("reset-preview-btn");

  let lastMessageText = "";

  // Clear field errors on user edit
  Object.values(fieldMap).forEach(({ input, error }) => {
    if (!input) return;
    const clearErr = () => {
      input.removeAttribute("aria-invalid");
      if (error) error.textContent = "";
    };
    input.addEventListener("input", clearErr);
    input.addEventListener("change", clearErr);
  });

  resetPreviewBtn?.addEventListener("click", () => {
    if (previewBox) previewBox.hidden = true;
    fieldMap.studentName.input?.focus();
  });

  copyBtn?.addEventListener("click", async () => {
    if (!lastMessageText) return;
    try {
      await navigator.clipboard.writeText(lastMessageText);
      copyBtn.textContent = "Message Copied";
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Message Text";
      }, 2000);
    } catch {
      copyBtn.textContent = "Copy Unavailable — Use WhatsApp Link";
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const payload = {
      studentName: fieldMap.studentName.input?.value || "",
      phone: fieldMap.phone.input?.value || "",
      course: fieldMap.course.input?.value || "",
      centre: fieldMap.centre.input?.value || "",
      message: fieldMap.message.input?.value || ""
    };

    const result = validateEnquiryForm(payload);

    // Clear all errors first
    Object.values(fieldMap).forEach(({ input, error }) => {
      input?.removeAttribute("aria-invalid");
      if (error) error.textContent = "";
    });

    if (!result.valid) {
      if (previewBox) previewBox.hidden = true;
      let firstInvalid = null;
      for (const [key, msg] of Object.entries(result.errors)) {
        const entry = fieldMap[/** @type {keyof typeof fieldMap} */ (key)];
        if (entry?.input) {
          entry.input.setAttribute("aria-invalid", "true");
          if (!firstInvalid) firstInvalid = entry.input;
        }
        if (entry?.error) {
          entry.error.textContent = msg;
        }
      }
      firstInvalid?.focus();
      return;
    }

    const enquiry = buildWhatsAppEnquiry(result.cleaned, SITE_DATA.contact.whatsappNumber);
    lastMessageText = enquiry.text;

    if (messagePre) messagePre.textContent = enquiry.text;
    if (directLink) directLink.href = enquiry.url;
    if (previewBox) previewBox.hidden = false;

    // Open WhatsApp via native anchor element in a new tab when allowed by browser;
    // the visible confirmation box also provides a direct clickable link if blocked.
    try {
      const tempAnchor = document.createElement("a");
      tempAnchor.href = enquiry.url;
      tempAnchor.target = "_blank";
      tempAnchor.rel = "noopener noreferrer";
      tempAnchor.style.display = "none";
      document.body.appendChild(tempAnchor);
      tempAnchor.click();
      tempAnchor.remove();
    } catch {
      // Fallback link remains immediately clickable in previewBox
    }
  });
}

/* ==========================================================================
   6. Footer Social Links (Hidden When Unconfigured) & Auto Copyright Year
   ========================================================================== */

function renderFooterExtras() {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const socialContainer = document.getElementById("footer-socials");
  if (!socialContainer) return;

  const configured = getConfiguredSocialLinks(SITE_DATA.socialLinks);
  if (configured.length === 0) {
    socialContainer.innerHTML = "";
    return;
  }

  socialContainer.innerHTML = configured
    .map(
      (item) => `
      <a
        href="${escapeHtml(item.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="social-link"
        aria-label="${escapeHtml(item.name)}"
        title="${escapeHtml(item.name)}"
      >
        ${SOCIAL_ICONS[item.id] || ""}
      </a>`
    )
    .join("");
}

/* ==========================================================================
   7. Hero Monitor Typing Workspace Animation
   ========================================================================== */

function initHeroMonitorAnimation() {
  const typingEl = /** @type {SVGTextElement | null} */ (
    document.getElementById("hero-monitor-typing")
  );
  const cursorEl = document.getElementById("hero-monitor-cursor");
  const container = document.getElementById("hero-workstation");
  if (!typingEl || !cursorEl) return;

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  const updateCursorPosition = (text) => {
    let textWidth = 0;
    try {
      if (typeof typingEl.getComputedTextLength === "function") {
        textWidth = typingEl.getComputedTextLength();
      }
    } catch {
      textWidth = 0;
    }
    if (!textWidth && text.length > 0) {
      textWidth = text.length * 4.7;
    }
    const cursorX = Math.min(198, 53 + textWidth + 1.8);
    cursorEl.setAttribute("x", cursorX.toFixed(1));
  };

  if (reducedMotionQuery?.matches) {
    typingEl.textContent = MONITOR_TYPING_PHRASES[0];
    updateCursorPosition(MONITOR_TYPING_PHRASES[0]);
    return;
  }

  let typingState = {
    phraseIndex: 0,
    charCount: 0,
    phase: /** @type {"typing" | "holding" | "deleting"} */ ("typing"),
    holdTicks: 0,
    text: ""
  };
  let isVisible = true;
  let timerId = 0;

  if ("IntersectionObserver" in window && container) {
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);
  }

  const scheduleNext = () => {
    const delay =
      typingState.phase === "deleting"
        ? 44
        : typingState.phase === "holding"
          ? 120
          : 78;

    timerId = window.setTimeout(() => {
      if (reducedMotionQuery?.matches) {
        typingEl.textContent = MONITOR_TYPING_PHRASES[0];
        updateCursorPosition(MONITOR_TYPING_PHRASES[0]);
        return;
      }

      if (!document.hidden && isVisible) {
        typingState = stepTypingState(typingState, MONITOR_TYPING_PHRASES, 18);
        typingEl.textContent = typingState.text;
        updateCursorPosition(typingState.text);
      }

      scheduleNext();
    }, delay);
  };

  typingEl.textContent = "";
  updateCursorPosition("");
  scheduleNext();

  reducedMotionQuery?.addEventListener?.("change", (event) => {
    if (event.matches) {
      window.clearTimeout(timerId);
      typingEl.textContent = MONITOR_TYPING_PHRASES[0];
      updateCursorPosition(MONITOR_TYPING_PHRASES[0]);
    }
  });
}

/* ==========================================================================
   8. 3D Mouse-Tracking Perspective Tilt (Tanmoy Mondal Photo Containers Only)
   ========================================================================== */

/**
 * Attaches smooth rAF-interpolated 3D mouse-tracking tilt to [data-tilt-3d="true"]
 * elements inside the given root. Automatically disabled on touch devices and
 * whenever prefers-reduced-motion is enabled.
 * @param {ParentNode} [root=document]
 */
function attachTilt3D(root = document) {
  const canHoverFine =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

  if (!canHoverFine || reducedMotionQuery?.matches) {
    return;
  }

  const targets = root.querySelectorAll('[data-tilt-3d="true"]');
  targets.forEach((node) => {
    const el = /** @type {HTMLElement} */ (node);
    if (el.dataset.tiltBound === "1") return;
    el.dataset.tiltBound = "1";

    const maxTilt = Number(el.dataset.tiltMax || "7.5");
    let rafId = 0;
    let active = false;
    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let targetShadowX = 8;
    let targetShadowY = 12;
    let currentShadowX = 8;
    let currentShadowY = 12;

    const applyFrame = () => {
      rafId = 0;
      const ease = active ? 0.16 : 0.14;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentShadowX += (targetShadowX - currentShadowX) * ease;
      currentShadowY += (targetShadowY - currentShadowY) * ease;

      const scale = active ? 1.018 : 1;
      el.style.transform = `perspective(900px) rotateX(${currentRx.toFixed(3)}deg) rotateY(${currentRy.toFixed(3)}deg) scale3d(${scale}, ${scale}, 1)`;
      el.style.setProperty("--tilt-shadow-x", `${currentShadowX.toFixed(2)}px`);
      el.style.setProperty("--tilt-shadow-y", `${currentShadowY.toFixed(2)}px`);

      const settled =
        Math.abs(targetRx - currentRx) < 0.03 &&
        Math.abs(targetRy - currentRy) < 0.03 &&
        Math.abs(targetShadowX - currentShadowX) < 0.08 &&
        Math.abs(targetShadowY - currentShadowY) < 0.08;

      if (!settled) {
        rafId = window.requestAnimationFrame(applyFrame);
      } else if (!active) {
        el.style.transform = "";
        el.style.removeProperty("--tilt-shadow-x");
        el.style.removeProperty("--tilt-shadow-y");
      }
    };

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyFrame);
      }
    };

    const updateTargetFromPointer = (event) => {
      if (event.pointerType === "touch" || reducedMotionQuery?.matches) return;
      const rect = el.getBoundingClientRect();
      const tilt = calculateTilt3D({
        clientX: event.clientX,
        clientY: event.clientY,
        rect,
        maxTilt,
        maxShadowShift: 10
      });
      targetRx = tilt.rotateX;
      targetRy = tilt.rotateY;
      targetShadowX = tilt.shadowX;
      targetShadowY = tilt.shadowY;
      el.style.setProperty("--tilt-glare-x", `${tilt.glareX}%`);
      el.style.setProperty("--tilt-glare-y", `${tilt.glareY}%`);
      scheduleFrame();
    };

    const resetTilt = () => {
      active = false;
      el.classList.remove("is-tilting");
      targetRx = 0;
      targetRy = 0;
      targetShadowX = 8;
      targetShadowY = 12;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      currentRx = 0;
      currentRy = 0;
      currentShadowX = 8;
      currentShadowY = 12;
      el.style.transform = "";
      el.style.removeProperty("--tilt-shadow-x");
      el.style.removeProperty("--tilt-shadow-y");
    };

    el.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch" || reducedMotionQuery?.matches) return;
      active = true;
      el.classList.add("is-tilting");
      updateTargetFromPointer(event);
    });

    el.addEventListener("pointermove", (event) => {
      if (!active) return;
      updateTargetFromPointer(event);
    });

    el.addEventListener("pointerleave", resetTilt);
    el.addEventListener("pointercancel", resetTilt);
  });
}

/* ==========================================================================
   Bootstrap
   ========================================================================== */

function init() {
  initAppearanceControls();
  initNavigation();
  renderStatsAndAbout();
  renderWhyChooseUs();
  initCourseFilters();
  renderCourses();
  renderTeachers();
  initTestimonialsSlider();
  renderGallery();
  initLightbox();
  initAdmissionForm();
  renderFooterExtras();
  initHeroMonitorAnimation();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
