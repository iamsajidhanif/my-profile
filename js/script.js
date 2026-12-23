/**
 * Muhammad Sajid — Portfolio Interactive Script
 * All content comes from window.PORTFOLIO_DATA in js/data.js.
 */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA || {
    roles: [],
    skills: [],
    projects: [],
    certifications: []
  };

  /* ------------------------------------------------------------------------
     Helpers
  ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* ------------------------------------------------------------------------
     Dynamic Current Year
  ------------------------------------------------------------------------ */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Theme Toggle (Light / Dark)
  ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const syncThemeAria = () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    };
    syncThemeAria();

    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("ms-portfolio-theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing contexts
      }
      syncThemeAria();
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
  ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        closeMobileNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Progress Bar, Sticky Header State & Active Nav Highlight
  ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 12);
    }
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      scrollProgress.style.width = percent.toFixed(1) + "%";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
  ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Hero Role Rotator
  ------------------------------------------------------------------------ */
  const roleEl = document.getElementById("roleRotator");
  if (roleEl && DATA.roles.length > 1 && !prefersReducedMotion()) {
    let roleIdx = 0;
    let charIdx = DATA.roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = DATA.roles[roleIdx];
      if (!deleting) {
        if (charIdx < current.length) {
          charIdx += 1;
          roleEl.textContent = current.slice(0, charIdx);
          setTimeout(tick, 42);
        } else {
          deleting = true;
          setTimeout(tick, 2200);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          roleEl.textContent = current.slice(0, charIdx);
          setTimeout(tick, 24);
        } else {
          deleting = false;
          roleIdx = (roleIdx + 1) % DATA.roles.length;
          setTimeout(tick, 320);
        }
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     Print CV Button
  ------------------------------------------------------------------------ */
  const printBtn = document.getElementById("printResumeBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      // Expand all experience items before printing so full history prints cleanly
      document.querySelectorAll(".timeline-item").forEach((item) => {
        item.classList.add("is-open");
        const btn = item.querySelector(".timeline-toggle");
        if (btn) btn.setAttribute("aria-expanded", "true");
      });
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Filter Helper
  ------------------------------------------------------------------------ */
  function bindFilterBar(containerId, onFilter) {
    const bar = document.getElementById(containerId);
    if (!bar) return;
    const chips = Array.from(bar.querySelectorAll(".filter-chip"));
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => {
          const active = c === chip;
          c.classList.toggle("active", active);
          c.setAttribute("aria-selected", String(active));
        });
        onFilter(chip.getAttribute("data-filter") || "all");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Skills Grid
  ------------------------------------------------------------------------ */
  const skillsGrid = document.getElementById("skillsGrid");
  function renderSkills(filter) {
    if (!skillsGrid) return;
    const items =
      filter === "all"
        ? DATA.skills
        : DATA.skills.filter((s) => s.category === filter);

    skillsGrid.innerHTML = items
      .map((skill) => {
        const badge = skill.learning
          ? '<span class="skill-badge">Studying</span>'
          : "";
        const note = skill.note
          ? `<p class="skill-note">${escapeHtml(skill.note)}</p>`
          : `<p class="skill-group-label">${escapeHtml(skill.group || "")}</p>`;
        return `
          <article class="skill-card" data-cat="${escapeHtml(skill.category)}">
            <div class="skill-card-top">
              <div class="skill-name-row">
                <span class="skill-dot" aria-hidden="true"></span>
                <span class="skill-name">${escapeHtml(skill.name)}</span>
              </div>
              ${badge}
            </div>
            ${note}
          </article>
        `;
      })
      .join("");
  }
  renderSkills("all");
  bindFilterBar("skillFilters", renderSkills);

  /* ------------------------------------------------------------------------
     Experience Accordion
  ------------------------------------------------------------------------ */
  document.querySelectorAll(".timeline-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".timeline-item");
      if (!item) return;
      const isOpen = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     Project Card Abstract UI Preview Builder
  ------------------------------------------------------------------------ */
  function buildMockInner(project) {
    if (project.pattern === "board") {
      return `
        <div class="mock-cols">
          <div class="mock-col"><div class="mock-line accent"></div><div class="mock-line"></div><div class="mock-line short"></div></div>
          <div class="mock-col"><div class="mock-line tall"></div><div class="mock-line short"></div></div>
          <div class="mock-col"><div class="mock-line"></div><div class="mock-line accent short"></div></div>
        </div>`;
    }
    if (project.pattern === "cluster" || project.pattern === "metrics") {
      return `
        <div class="mock-bars">
          <div class="mock-bar" style="height:42%"></div>
          <div class="mock-bar" style="height:70%"></div>
          <div class="mock-bar" style="height:55%"></div>
          <div class="mock-bar" style="height:88%"></div>
          <div class="mock-bar" style="height:64%"></div>
          <div class="mock-bar" style="height:78%"></div>
        </div>`;
    }
    if (project.pattern === "graph" || project.pattern === "nodes") {
      return `
        <div class="mock-graph">
          <span class="mock-node"></span>
          <span class="mock-node center"></span>
          <span class="mock-node"></span>
        </div>`;
    }
    return `
      <div class="mock-grid-2">
        <div class="mock-tile"><div class="mock-tile-box"></div><div class="mock-line short"></div></div>
        <div class="mock-tile"><div class="mock-tile-box"></div><div class="mock-line"></div></div>
      </div>`;
  }

  function buildProjectMock(project) {
    const accent = project.accent || "#4F46E5";
    const bgStyle = `background: linear-gradient(135deg, ${accent} 0%, #0f172a 145%); --card-accent: ${accent};`;
    return `
      <div class="project-thumb" style="${bgStyle}">
        <span class="project-thumb-pill">Placeholder</span>
        <span class="project-thumb-year">${escapeHtml(project.year)}</span>
        <div class="mock-ui" aria-hidden="true">
          <div class="mock-dots"><i></i><i></i><i></i></div>
          ${buildMockInner(project)}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Render Projects Grid & Modal
  ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projectsGrid");

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const items =
      filter === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = items
      .map((project) => {
        const tags = project.tags
          .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
          .join("");
        return `
          <article class="project-card">
            ${buildProjectMock(project)}
            <div class="project-body">
              <span class="project-cat">${escapeHtml(project.categoryLabel)}</span>
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.shortDesc)}</p>
              <div class="tag-list">${tags}</div>
            </div>
            <div class="project-footer">
              <button type="button" class="link-btn" data-project-id="${escapeHtml(project.id)}">
                View Details &rarr;
              </button>
              <div class="project-ext-links">
                <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Code</a>
                <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer">Demo</a>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-project-id");
        const found = DATA.projects.find((p) => p.id === id);
        if (found) openProjectModal(found);
      });
    });
  }

  renderProjects("all");
  bindFilterBar("projectFilters", renderProjects);

  // Modal controls
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  let lastFocusedEl = null;

  function openProjectModal(project) {
    if (!modal) return;
    lastFocusedEl = document.activeElement;

    const visual = document.getElementById("modalVisual");
    const cat = document.getElementById("modalCategory");
    const year = document.getElementById("modalYear");
    const title = document.getElementById("modalTitle");
    const desc = document.getElementById("modalDesc");
    const highlights = document.getElementById("modalHighlights");
    const tags = document.getElementById("modalTags");
    const live = document.getElementById("modalLive");
    const repo = document.getElementById("modalRepo");

    if (visual) {
      visual.style.background = `linear-gradient(135deg, ${project.accent || "#4F46E5"} 0%, #0f172a 145%)`;
      visual.style.setProperty("--card-accent", project.accent || "#4F46E5");
      visual.innerHTML = `<div class="mock-ui" style="width:72%;height:72%;transform:none" aria-hidden="true"><div class="mock-dots"><i></i><i></i><i></i></div>${buildMockInner(project)}</div>`;
    }
    if (cat) cat.textContent = project.categoryLabel;
    if (year) year.textContent = project.year;
    if (title) title.textContent = project.title;
    if (desc) desc.textContent = project.fullDesc;
    if (highlights) {
      highlights.innerHTML = project.highlights
        .map((h) => `<li>${escapeHtml(h)}</li>`)
        .join("");
    }
    if (tags) {
      tags.innerHTML = project.tags
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join("");
    }
    if (live) live.href = project.liveUrl;
    if (repo) repo.href = project.repoUrl;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modal && modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Render Certifications Grid
  ------------------------------------------------------------------------ */
  const certsGrid = document.getElementById("certsGrid");
  function renderCerts(filter) {
    if (!certsGrid) return;
    const items =
      filter === "all"
        ? DATA.certifications
        : DATA.certifications.filter((c) => c.category === filter);

    certsGrid.innerHTML = items
      .map((cert) => {
        const statusCls = cert.inProgress ? "cert-duration in-progress" : "cert-duration";
        return `
          <article class="cert-card">
            <div class="cert-top">
              <span class="cert-date">${escapeHtml(cert.date)}</span>
              <span class="${statusCls}">${escapeHtml(cert.duration)}</span>
            </div>
            <h4 class="cert-title">${escapeHtml(cert.title)}</h4>
            <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
          </article>
        `;
      })
      .join("");
  }
  renderCerts("all");
  bindFilterBar("certFilters", renderCerts);

  /* ------------------------------------------------------------------------
     Copy Buttons (Email / Phone)
  ------------------------------------------------------------------------ */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-copy-label") || "Value";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const temp = document.createElement("textarea");
          temp.value = value;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast(`${label} copied: ${value}`);
      } catch (e) {
        showToast(`Could not copy automatically. ${label}: ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Contact Form Validation + Mailto Composer
  ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const subjectInput = document.getElementById("messageSubject");
    const messageInput = document.getElementById("messageBody");
    const statusBox = document.getElementById("formStatus");

    const setFieldError = (input, errorId, message) => {
      const errEl = document.getElementById(errorId);
      if (input) input.classList.toggle("is-invalid", Boolean(message));
      if (errEl) errEl.textContent = message || "";
    };

    const validateForm = () => {
      let valid = true;
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      if (name.length < 2) {
        setFieldError(nameInput, "nameError", "Please enter your name.");
        valid = false;
      } else {
        setFieldError(nameInput, "nameError", "");
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError(emailInput, "emailError", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError(emailInput, "emailError", "");
      }

      if (subject.length < 3) {
        setFieldError(subjectInput, "subjectError", "Please add a brief subject.");
        valid = false;
      } else {
        setFieldError(subjectInput, "subjectError", "");
      }

      if (message.length < 10) {
        setFieldError(messageInput, "messageError", "Please write at least 10 characters.");
        valid = false;
      } else {
        setFieldError(messageInput, "messageError", "");
      }

      return { valid, name, email, subject, message };
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validateForm();
      if (!result.valid) {
        if (statusBox) statusBox.hidden = true;
        return;
      }

      const body =
        `Hello Muhammad Sajid,\n\n` +
        `${result.message}\n\n` +
        `—\n${result.name}\n${result.email}`;

      const mailto =
        `mailto:iamsajidhanif@gmail.com` +
        `?subject=${encodeURIComponent(result.subject)}` +
        `&body=${encodeURIComponent(body)}`;

      if (statusBox) {
        statusBox.textContent =
          "Message ready! Opening your email client. You can also email iamsajidhanif@gmail.com directly.";
        statusBox.hidden = false;
      }
      showToast("Opening email composer...");
      window.location.href = mailto;
    });
  }
})();
