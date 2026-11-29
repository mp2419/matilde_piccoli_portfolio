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
    if (project.mediaType === "red-placeholder") {
      const source = project.thumb || project.src || "assets/portfolio/home-tree.webp";
      return `<img class="portfolio-card-media" src="${escapeHTML(source)}" alt="${source === "assets/portfolio/home-tree.webp" ? "Tree illustration background" : alt}" loading="lazy" decoding="async" />`;
    }
    if (project.mediaType === "placeholder") {
      return `<div class="${context === "thumb" ? "portfolio-card-placeholder" : "project-empty-placeholder"}" role="img" aria-label="${alt}">${escapeHTML(project.title)}<span>Images coming soon</span></div>`;
    }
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
        (project) => project.mediaType === "red-placeholder" ? `
        <div class="portfolio-card portfolio-card--progress" data-category="${escapeHTML(Array.isArray(project.category) ? project.category.join(" ") : project.category)}">
          <div class="portfolio-card-frame">
            ${renderMedia(project, "thumb")}
            <div class="portfolio-card-overlay">
              <span class="portfolio-card-title">${escapeHTML(project.title)}</span>
              <span class="portfolio-card-meta">Project in progress - detail not available yet</span>
            </div>
          </div>
        </div>
      ` : `
        <a class="portfolio-card" href="${projectUrl(project)}" data-category="${escapeHTML(Array.isArray(project.category) ? project.category.join(" ") : project.category)}">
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
          const match = filter === "all" || card.dataset.category.split(" ").includes(filter);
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

    if (!item.src) return "";

    if (item.mediaType === "youtube") {
      return `<iframe src="${escapeHTML(item.src)}" title="${safeTitle}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    }

    if (item.mediaType === "video") {
      const sourceType = /\.mov(?:$|[?#])/i.test(item.src) ? "" : ' type="video/mp4"';
      const playback = item.controls ? 'controls playsinline preload="metadata"' : 'autoplay muted loop playsinline preload="metadata"';
      const poster = item.poster ? ` poster="${escapeHTML(item.poster)}"` : "";
      return `
        <video ${playback}${poster} aria-label="${safeTitle}">
          <source src="${escapeHTML(item.src)}"${sourceType} />
          ${item.controls ? `<a href="${escapeHTML(item.src)}">Open the animation</a>` : ""}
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
          <section class="project-text-flow">
            <h1>Project not found</h1>
            <p class="project-description">No project data is available yet.</p>
          </section>
        </main>
      `;
      return;
    }

    document.title = `${project.title} – Matilde Piccoli`;

    const coverItem = {
      mediaType: project.mediaType,
      src: project.src || project.thumb,
      title: project.title,
      alt: project.alt || project.title,
    };
    const hasSeparateCarousel = Object.prototype.hasOwnProperty.call(project, "carousel");
    const includeCoverInHero = project.includeThumbnailInHero ?? !hasSeparateCarousel;
    const includeCoverInGallery = project.includeThumbnailInGallery ?? !hasSeparateCarousel;
    const carouselItems = [
      ...(includeCoverInHero ? [coverItem] : []),
      ...(hasSeparateCarousel ? project.carousel : project.gallery || []),
    ].filter((item) => item && item.src);
    const galleryItems = [
      ...(includeCoverInGallery ? [coverItem] : []),
      ...(project.gallery || []),
    ].filter((item) => item && item.src);
    const displayMode = project.displayMode || "gallery-and-hero";
    const collaboration = String(project.collaboration || "").trim();
    const showMetadata = collaboration &&
      !/^not specified$/i.test(collaboration) &&
      !/\bunpublished\b/i.test(project.date || "");
    const metadata = showMetadata
      ? [project.date, project.type, collaboration]
          .map((value) => String(value || "").trim())
          .filter((value) => value && value.toLowerCase() !== project.title.trim().toLowerCase())
      : [];

    detail.innerHTML = `
      <main class="project-page-dark">
        ${displayMode !== "animation-only" ? `<section class="project-hero-strip">
          ${carouselItems.length
            ? `<div class="project-marquee">
                ${carouselItems.map((item) => renderProjectMedia(item)).join("")}
                ${carouselItems.map((item) => renderProjectMedia(item)).join("")}
              </div>`
            : `<div class="project-hero-placeholder${project.mediaType === "red-placeholder" ? "" : " project-hero-placeholder--empty"}">Images have not been provided yet.</div>`}
        </section>` : ""}

        <section class="project-text-flow">
          ${metadata.length
            ? `<div class="project-meta-line">${metadata.map((value) => `<span>${escapeHTML(value)}</span>`).join("")}</div>`
            : ""}

          <h1>${escapeHTML(project.title)}</h1>

          <p class="project-description">
            ${escapeHTML(
              project.description ||
                "Sample project description. Add the final text in projects-data.js. This space can describe the context, visual process, research background, collaboration, animation method, exhibition format, or publication use."
            )}
          </p>
          ${project.poem
            ? `<div class="project-poem"><h2>Poem</h2><p>${escapeHTML(project.poem)}</p></div>`
            : ""}
          ${(project.details || []).map((item) => `
            <div class="project-detail-note">
              <h2>${escapeHTML(item.title)}</h2>
              <p>${escapeHTML(item.text)}</p>
            </div>
          `).join("")}
          ${Object.prototype.hasOwnProperty.call(project, "projectLink")
            ? `<p class="project-link-note">Project link: ${project.projectLink
                ? `<a href="${escapeHTML(project.projectLink)}">${escapeHTML(project.projectLink)}</a>`
                : "Not available yet"}</p>`
            : ""}
        </section>

        ${displayMode === "animation-only" && coverItem.src
          ? `<section class="project-animation-only">${renderProjectMedia(coverItem)}</section>`
          : ""}

        ${displayMode === "gallery-and-hero" ? `<section class="project-gallery-still${project.gallery && project.gallery.length ? " project-gallery-still--documents" : ""}">
          ${
            galleryItems.length
              ? galleryItems.map((item) => renderProjectMedia(item)).join("")
              : `<div class="project-empty-placeholder">Images have not been provided yet.</div>`
          }
        </section>` : ""}

      </main>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderPortfolioGrid();
    renderProjectDetail();
  });
})();
