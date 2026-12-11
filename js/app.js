import { PORTFOLIO_DATA } from "./data.js";

const SKILL_ICONS = {
  code: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
  layers: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
  cloud: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
  terminal: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>`
};

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function initTheme() {
  const saved = localStorage.getItem("portfolio_theme");
  const preferred =
    saved ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark");
  document.documentElement.setAttribute("data-theme", preferred);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("portfolio_theme", next);
    });
  }
}

function initMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (!menuBtn || !mobileNav) return;

  menuBtn.addEventListener("click", () => {
    const isHidden = mobileNav.hasAttribute("hidden");
    if (isHidden) {
      mobileNav.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileNav.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function renderProfile() {
  const { profile } = PORTFOLIO_DATA;
  document.getElementById("hero-name").textContent = profile.name;
  document.getElementById("hero-role").textContent = profile.role;
  document.getElementById("hero-tagline").textContent = profile.tagline;
  document.getElementById("availability-text").textContent = profile.availability;

  const statsEl = document.getElementById("hero-stats");
  statsEl.innerHTML = profile.stats
    .map(
      (item) => `
      <div class="stat-box">
        <strong>${escapeHtml(item.value)}</strong>
        <span>${escapeHtml(item.label)}</span>
      </div>`
    )
    .join("");

  const introEl = document.getElementById("intro-paragraphs");
  introEl.innerHTML = profile.introParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join("");
}

function renderEducation() {
  const container = document.getElementById("education-list");
  container.innerHTML = PORTFOLIO_DATA.education
    .map(
      (edu) => `
      <article class="edu-card">
        <div class="edu-top">
          <div>
            <h3>${escapeHtml(edu.degree)}</h3>
            <p class="edu-inst">${escapeHtml(edu.institution)}</p>
          </div>
          <span class="badge">${escapeHtml(edu.status)}</span>
        </div>
        <div class="edu-period">${escapeHtml(edu.period)}</div>
        <ul class="edu-highlights">
          ${edu.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="chip-row">
          ${edu.coursework.map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

function renderSkills() {
  const container = document.getElementById("skills-grid");
  container.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (group) => `
      <article class="skill-card">
        <div class="skill-card-head">
          <div class="skill-icon" aria-hidden="true">${SKILL_ICONS[group.icon] || SKILL_ICONS.code}</div>
          <h3>${escapeHtml(group.category)}</h3>
        </div>
        <div class="skill-items">
          ${group.items
            .map(
              (skill) => `
            <div class="skill-pill">
              <strong>${escapeHtml(skill.name)}</strong>
              <span>${escapeHtml(skill.level)}</span>
            </div>`
            )
            .join("")}
        </div>
      </article>`
    )
    .join("");
}

function renderProjects(filter = "all") {
  const container = document.getElementById("projects-grid");
  const filtered =
    filter === "all"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === filter);

  container.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card ${project.featured ? "featured" : ""}">
        <div>
          <div class="project-top">
            <span class="badge">${escapeHtml(project.categoryLabel)}</span>
            <span class="project-tag">${escapeHtml(project.codeTag)}</span>
          </div>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <ul class="project-highlights">
            ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
          </ul>
        </div>
        <div class="project-footer">
          <div class="chip-row">
            ${project.tech.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-links">
            ${
              project.githubUrl
                ? `<a class="repo-link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">
                    View Source on GitHub
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M7 17L17 7M7 7h10v10"></path>
                    </svg>
                  </a>`
                : `<span class="local-badge">Web App Workspace Build</span>`
            }
          </div>
        </div>
      </article>`
    )
    .join("");
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });
}

function renderResumePreview() {
  const { profile, education, skills, resumeHighlights } = PORTFOLIO_DATA;
  const primaryEdu = education[0];
  const container = document.getElementById("resume-preview");

  container.innerHTML = `
    <div class="resume-doc-head">
      <div>
        <h3>${escapeHtml(profile.name)}</h3>
        <p>${escapeHtml(profile.role)} &middot; ${escapeHtml(profile.location)}</p>
      </div>
      <div class="resume-meta-links">
        <span>${escapeHtml(profile.email)}</span>
        <span>&middot;</span>
        <span>github.com/${escapeHtml(profile.githubHandle)}</span>
        <span>&middot;</span>
        <span>ID: ${escapeHtml(profile.studentId)}</span>
      </div>
    </div>

    <div class="resume-columns">
      <div>
        <div class="resume-block">
          <h4>Professional Summary</h4>
          <p>${escapeHtml(resumeHighlights.summary)}</p>
        </div>
        <div class="resume-block">
          <h4>Project &amp; Engineering Experience</h4>
          ${resumeHighlights.experience
            .map(
              (exp) => `
            <strong>${escapeHtml(exp.title)}</strong>
            <div class="edu-period">${escapeHtml(exp.period)}</div>
            <ul>
              ${exp.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>`
            )
            .join("")}
        </div>
      </div>

      <div>
        <div class="resume-block">
          <h4>Education</h4>
          <strong>${escapeHtml(primaryEdu.degree)}</strong>
          <p>${escapeHtml(primaryEdu.institution)} (${escapeHtml(primaryEdu.period)})</p>
        </div>
        <div class="resume-block">
          <h4>Technical Proficiencies</h4>
          ${skills
            .map(
              (group) => `
            <p>
              <strong>${escapeHtml(group.category)}:</strong>
              ${escapeHtml(group.items.map((i) => i.name).join(", "))}
            </p>`
            )
            .join("")}
        </div>
      </div>
    </div>
  `;
}

function initContactActions() {
  const copyBtn = document.getElementById("copy-email-btn");
  const email = PORTFOLIO_DATA.profile.email;
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const senderEmail = document.getElementById("sender-email").value.trim();
    const subject = document.getElementById("message-subject").value.trim();
    const message = document.getElementById("message-body").value.trim();

    if (!name || !senderEmail || !subject || !message) {
      statusEl.textContent = "Please complete all fields before sending.";
      statusEl.classList.add("error");
      return;
    }

    statusEl.classList.remove("error");
    const body = `Hi Jay,\n\n${message}\n\nFrom: ${name} (${senderEmail})`;
    const mailto = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    statusEl.textContent = "Opening your email client with the prefilled message...";
    window.location.href = mailto;
  });
}

function init() {
  initTheme();
  initMobileMenu();
  renderProfile();
  renderEducation();
  renderSkills();
  renderProjects("all");
  initProjectFilters();
  renderResumePreview();
  initContactActions();

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

init();
