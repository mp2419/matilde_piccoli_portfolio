/* Minimal portfolio JS: no Locomotive Scroll, no jQuery, no heavy grid plugin. */
(function () {
  const projects = window.PROJECTS || PROJECTS || [];

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function projectUrl(project) {
    return `project.html?id=${encodeURIComponent(project.id)}`;
  }

  function renderMedia(project, context) {
    const alt = escapeHTML(project.alt || project.title);
    const source =
      context === "thumb"
        ? project.thumb || project.src
        : project.src || project.thumb;

    if (project.mediaType === "video") {
      if (context === "thumb") {
        return `
          <video class="portfolio-card-media" muted loop playsinline preload="none" aria-label="${alt}">
            <source data-src="${escapeHTML(source)}" type="video/mp4" />
          </video>
        `;
      }

      return `
        <video class="project-main-media" autoplay muted loop playsinline preload="metadata">
          <source src="${escapeHTML(source)}" type="video/mp4" />
        </video>
      `;
    }

    return `
      <img
        class="${context === "thumb" ? "portfolio-card-media" : "project-main-media"}"
        src="${escapeHTML(source)}"
        alt="${alt}"
        loading="${context === "thumb" ? "lazy" : "eager"}"
        decoding="async"
      />
    `;
  }

  function renderPortfolioGrid() {
    const grid = document.getElementById("portfolioGrid");
    if (!grid) return;

    grid.innerHTML = projects
      .map(
        (project) => `
        <a class="portfolio-card" href="${projectUrl(project)}" data-category="${escapeHTML(project.category)}">
          <div class="portfolio-card-frame">
            ${renderMedia(project, "thumb")}
            <div class="portfolio-card-overlay">
              <span class="portfolio-card-title">${escapeHTML(project.title)}</span>
              <span class="portfolio-card-meta">${escapeHTML(project.short || project.type || project.category)}</span>
            </div>
          </div>
        </a>
      `
      )
      .join("");

    setupFilters();
    setupLazyVideos(grid);
  }

  function setupFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(".portfolio-card");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter");

        buttons.forEach((b) => b.classList.remove("active"));
        button.classList.add("active");

        cards.forEach((card) => {
          const match = filter === "all" || card.dataset.category === filter;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }

  function setupLazyVideos(root) {
    const videos = root.querySelectorAll("video");
    if (!videos.length) return;

    const loadVideo = (video) => {
      const source = video.querySelector("source[data-src]");
      if (!source) return;

      source.src = source.dataset.src;
      source.removeAttribute("data-src");
      video.load();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            loadVideo(video);
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "200px 0px", threshold: 0.08 }
    );

    videos.forEach((video) => observer.observe(video));
  }

  function renderProjectMedia(item) {
    const safeTitle = escapeHTML(item.alt || item.title || "");

    if (item.mediaType === "video") {
      return `
        <video autoplay muted loop playsinline preload="metadata" aria-label="${safeTitle}">
          <source src="${escapeHTML(item.src)}" type="video/mp4" />
        </video>
      `;
    }

    return `
      <img src="${escapeHTML(item.src)}" alt="${safeTitle}" loading="lazy" decoding="async" />
    `;
  }

  function renderProjectDetail() {
    const detail = document.getElementById("projectDetail");
    if (!detail) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const project = projects.find((item) => item.id === id) || projects[0];

    if (!project) {
      detail.innerHTML = `
        <main class="project-page-dark">
          <a class="back-link" href="visual_portfolio.html">← portfolio</a>
          <section class="project-text-flow">
            <h1>Project not found</h1>
            <p class="project-description">No project data is available yet.</p>
          </section>
        </main>
      `;
      return;
    }

    document.title = `${project.title} – Matilde Piccoli`;

    const galleryItems = [
      {
        mediaType: project.mediaType,
        src: project.src || project.thumb,
        title: project.title,
        alt: project.alt || project.title,
      },
      ...(project.gallery || []),
    ].filter((item) => item && item.src);

    const marqueeItems = galleryItems.length ? galleryItems : [
      {
        mediaType: project.mediaType,
        src: project.src || project.thumb,
        title: project.title,
      },
    ];

    detail.innerHTML = `
      <main class="project-page-dark">

        <a class="back-link" href="visual_portfolio.html">← portfolio</a>

        <section class="project-hero-strip">
          <div class="project-marquee">
            ${marqueeItems.map((item) => renderProjectMedia(item)).join("")}
            ${marqueeItems.map((item) => renderProjectMedia(item)).join("")}
          </div>
        </section>

        <section class="project-text-flow">
          <div class="project-meta-line">
            <span>${escapeHTML(project.date || "Add date")}</span>
            <span>${escapeHTML(project.type || "Add type of work")}</span>
            <span>${escapeHTML(project.collaboration || "Add collaboration / place")}</span>
          </div>

          <h1>${escapeHTML(project.title)}</h1>

          <p class="project-description">
            ${escapeHTML(
              project.description ||
                "Sample project description. Add the final text in projects-data.js. This space can describe the context, visual process, research background, collaboration, animation method, exhibition format, or publication use."
            )}
          </p>
        </section>

        <section class="project-gallery-still">
          ${
            galleryItems.length
              ? galleryItems.map((item) => renderProjectMedia(item)).join("")
              : `<div class="project-empty-placeholder">Add extra images or videos in the gallery array in projects-data.js.</div>`
          }
        </section>

      </main>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPortfolioGrid();
    renderProjectDetail();
  });
})();