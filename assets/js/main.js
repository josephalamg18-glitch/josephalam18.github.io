(() => {
  "use strict";

  const profile = window.PORTFOLIO_PROFILE || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const setText = (selector, value) => {
    const element = $(selector);
    if (element && value) element.textContent = value;
  };
  const setLink = (selector, value) => {
    const element = $(selector);
    if (!element || !value) return;
    element.href = value;
    element.hidden = false;
  };
  const safeExternalLink = (url) => {
    try {
      const parsed = new URL(url, window.location.href);
      return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
    } catch {
      return "";
    }
  };

  // Basic profile fields
  const fullName = profile.name || "Joseph Alam";
  const initials = profile.initials || fullName.split(/\s+/).map(part => part[0]).slice(0, 2).join("").toUpperCase();
  document.title = `${fullName} — Developer Portfolio`;
  setText("#brand-name", fullName);
  setText("#footer-name", fullName);
  setText("#brand-initials", initials);
  setText("#footer-initials", initials);
  setText("#hero-eyebrow", profile.eyebrow);
  setText("#hero-intro", profile.intro);
  setText("#hero-status", profile.status);
  setText("#about-lead", profile.aboutLead);
  setText("#about-description", profile.aboutDescription);
  setText("#footer-year", String(new Date().getFullYear()));

  const linkedin = safeExternalLink(profile.linkedin);
  ["#nav-linkedin", "#about-linkedin", "#footer-linkedin"].forEach(selector => setLink(selector, linkedin));

  const github = safeExternalLink(profile.github);
  if (github) {
    setLink("#contact-github", github);
    setLink("#footer-github", github);
  } else {
    const githubButton = $("#contact-github");
    const githubFooter = $("#footer-github");
    if (githubButton) githubButton.hidden = true;
    if (githubFooter) githubFooter.hidden = true;
  }

  const email = typeof profile.email === "string" ? profile.email.trim() : "";
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const emailLink = $("#contact-email");
    emailLink.href = `mailto:${email}`;
    emailLink.innerHTML = 'Send me an email <span aria-hidden="true">↗</span>';
    emailLink.removeAttribute("target");
    emailLink.removeAttribute("rel");
  }

  const resume = safeExternalLink(profile.resume);
  if (resume) {
    const resumeLink = document.createElement("a");
    resumeLink.className = "button button-outline";
    resumeLink.href = resume;
    resumeLink.target = "_blank";
    resumeLink.rel = "noreferrer";
    resumeLink.innerHTML = 'View résumé <span aria-hidden="true">↗</span>';
    $(".hero-actions")?.append(resumeLink);
  }

  // Skills are only shown after actual skills have been entered in profile.js.
  const skills = Array.isArray(profile.skills) ? profile.skills.filter(item => item && item.name) : [];
  const skillSection = $("[data-skills-section]");
  if (skills.length) {
    const skillList = $("#skill-list");
    skills.forEach((skill, index) => {
      const chip = document.createElement("div");
      chip.className = "skill-chip";
      const name = document.createElement("span");
      name.textContent = skill.name;
      const category = document.createElement("small");
      category.textContent = skill.category || "SKILL";
      const number = document.createElement("i");
      number.textContent = String(index + 1).padStart(2, "0");
      chip.append(number, name, category);
      skillList.append(chip);
    });
  } else if (skillSection) {
    skillSection.hidden = true;
    $("[data-nav-skills]")?.remove();
  }

  // Projects
  const projects = Array.isArray(profile.projects) ? profile.projects.filter(project => project && project.title) : [];
  const projectGrid = $("#project-grid");
  if (projects.length && projectGrid) {
    projectGrid.replaceChildren();
    projects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = `project-card project-card-${(index % 3) + 1}`;
      const visual = document.createElement("div");
      visual.className = "project-visual";
      visual.innerHTML = `<span class="project-index">0${index + 1}</span><span class="project-arrow" aria-hidden="true">↗</span><div class="project-visual-mark">${String(index + 1).padStart(2, "0")}</div>`;
      const info = document.createElement("div");
      info.className = "project-info";
      const meta = document.createElement("div");
      meta.className = "project-meta";
      const category = document.createElement("span");
      category.textContent = project.category || "PROJECT";
      const year = document.createElement("span");
      year.textContent = project.year || "";
      meta.append(category, year);
      const title = document.createElement("h3");
      title.textContent = project.title;
      const description = document.createElement("p");
      description.textContent = project.description || "Add a short explanation of this project and the problem it solves.";
      const stack = document.createElement("div");
      stack.className = "project-stack";
      (Array.isArray(project.stack) ? project.stack : []).forEach(item => {
        const tag = document.createElement("span");
        tag.textContent = item;
        stack.append(tag);
      });
      info.append(meta, title, description, stack);
      const links = document.createElement("div");
      links.className = "project-links";
      const live = safeExternalLink(project.link);
      const code = safeExternalLink(project.code);
      if (live) links.append(makeProjectLink("Live project", live));
      if (code) links.append(makeProjectLink("Source code", code));
      info.append(links);
      card.append(visual, info);
      projectGrid.append(card);
    });
    $(".projects-footnote").hidden = true;
  }

  function makeProjectLink(label, url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = `${label} ↗`;
    return link;
  }

  // Experience timeline
  const experience = Array.isArray(profile.experience) ? profile.experience.filter(item => item && (item.role || item.organization)) : [];
  const experienceSection = $("[data-experience-section]");
  if (experience.length) {
    const timeline = $("#experience-list");
    experience.forEach(item => {
      const entry = document.createElement("article");
      entry.className = "timeline-entry";
      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = item.period || "";
      const title = document.createElement("h3");
      title.textContent = item.role || "";
      const organization = document.createElement("p");
      organization.className = "timeline-organization";
      organization.textContent = item.organization || "";
      const description = document.createElement("p");
      description.className = "timeline-description";
      description.textContent = item.description || "";
      entry.append(period, title, organization, description);
      timeline.append(entry);
    });
  } else if (experienceSection) {
    experienceSection.hidden = true;
  }

  // Mobile navigation
  const menuToggle = $(".menu-toggle");
  const navigation = $(".navigation");
  const closeMenu = () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    navigation?.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };
  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation?.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });

  // Subtle reveal on scroll, with a graceful fallback for reduced motion.
  const revealTargets = document.querySelectorAll(".principle-card, .project-card, .project-placeholder, .timeline-entry, .skill-chip");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealTargets.forEach(element => element.classList.add("reveal-ready"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(element => observer.observe(element));
  }
})();
