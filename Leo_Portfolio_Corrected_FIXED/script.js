(() => {
  const data = window.portfolioContent;
  const $ = (selector) => document.querySelector(selector);
  const welcome = $("#welcome");
  const header = $("#siteHeader");
  const main = $("#mainContent");
  const track = $("#categoryTrack");
  const modal = $("#projectModal");
  let activeCategory = 0;
  let activeProject = null;
  let activeImage = 0;

  $("#aboutText").textContent = data.about;

  function enterPortfolio() {
    document.body.classList.remove("welcome-state");
    document.body.classList.add("portfolio-state");
    welcome.classList.add("is-hidden");
    header.classList.add("is-visible");
    main.classList.add("is-visible");
    window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(observeReveals);
  }
  function returnHome() {
    closeProject();
    document.body.classList.remove("portfolio-state");
    document.body.classList.add("welcome-state");
    welcome.classList.remove("is-hidden");
    header.classList.remove("is-visible");
    main.classList.remove("is-visible");
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  $("#nextButton").addEventListener("click", () => {
    welcome.classList.add("leaving");
    window.setTimeout(enterPortfolio, 380);
  });
  $("[data-action='home']").addEventListener("click", (e) => {
    e.preventDefault();
    returnHome();
  });
  $("#backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.querySelectorAll("[data-scroll]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = document.getElementById(link.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      $("#worksDropdown").classList.remove("open");
      $("#worksMenuButton").setAttribute("aria-expanded", "false");
    });
  });

  function renderCategories() {
    track.innerHTML = "";
    data.categories.forEach((category, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `category-card reveal${index === activeCategory ? " active" : ""}`;
      card.setAttribute("aria-label", category.name);
      const image = document.createElement("img");
      image.src = category.cover;
      image.alt = "";
      const label = document.createElement("span");
      label.textContent = category.name;
      card.append(image, label);
      card.addEventListener("click", () => selectCategory(index, true));
      track.appendChild(card);
    });
  }

  function renderProjects() {
    const category = data.categories[activeCategory];
    $("#projectHeading").textContent = category.name;
    const grid = $("#projectGrid");
    grid.innerHTML = "";
    category.projects.forEach((project, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "project-card reveal";
      const imageWrap = document.createElement("span");
      imageWrap.className = "project-image";
      const image = document.createElement("img");
      image.src = project.images[0];
      image.alt = project.title || category.name;
      imageWrap.appendChild(image);
      const info = document.createElement("span");
      info.className = "project-info";
      if (project.title) {
        const title = document.createElement("span");
        title.className = "project-title";
        title.textContent = project.title;
        info.appendChild(title);
      }
      card.append(imageWrap, info);
      card.addEventListener("click", () => openProject(project, category));
      grid.appendChild(card);
    });
    observeReveals();
  }

  function selectCategory(index, scrollToProjects = false) {
    activeCategory = (index + data.categories.length) % data.categories.length;
    renderCategories();
    renderProjects();
    observeReveals();
    const selected = track.children[activeCategory];
    if (selected) selected.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    if (scrollToProjects) $("#projects").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("#categoryPrev").addEventListener("click", () => track.scrollBy({ left: -260, behavior: "smooth" }));
  $("#categoryNext").addEventListener("click", () => track.scrollBy({ left: 260, behavior: "smooth" }));
  track.addEventListener("wheel", e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      track.scrollBy({ left: e.deltaY, behavior: "smooth" });
    }
  }, { passive: false });

  const dropdown = $("#worksDropdown");
  data.categories.forEach((category, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.textContent = category.name;
    item.addEventListener("click", () => {
      selectCategory(index, true);
      dropdown.classList.remove("open");
      $("#worksMenuButton").setAttribute("aria-expanded", "false");
    });
    dropdown.appendChild(item);
  });
  $("#worksMenuButton").addEventListener("click", () => {
    const open = dropdown.classList.toggle("open");
    $("#worksMenuButton").setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".nav-dropdown")) {
      dropdown.classList.remove("open");
      $("#worksMenuButton").setAttribute("aria-expanded", "false");
    }
  });

  function showModalImage() {
    if (!activeProject) return;
    const images = activeProject.images;
    $("#modalImage").src = images[activeImage];
    $("#modalImage").alt = activeProject.title || "作品圖片";
    $("#modalCount").textContent = images.length > 1 ? `${activeImage + 1} / ${images.length}` : "";
    $("#modalPrev").hidden = images.length < 2;
    $("#modalNext").hidden = images.length < 2;
  }
  function openProject(project) {
    activeProject = project;
    activeImage = 0;
    $("#modalTitle").textContent = project.title || "";
    $("#modalDescription").textContent = project.description || "";
    showModalImage();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }
  function closeProject() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }
  $("#modalClose").addEventListener("click", closeProject);
  $("#modalPrev").addEventListener("click", () => {
    if (!activeProject) return;
    activeImage = (activeImage - 1 + activeProject.images.length) % activeProject.images.length;
    showModalImage();
  });
  $("#modalNext").addEventListener("click", () => {
    if (!activeProject) return;
    activeImage = (activeImage + 1) % activeProject.images.length;
    showModalImage();
  });
  modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeProject();
    if (!activeProject) return;
    if (e.key === "ArrowRight") $("#modalNext").click();
    if (e.key === "ArrowLeft") $("#modalPrev").click();
  });

  let observer;
  function observeReveals() {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal:not(.is-visible)").forEach(el => observer.observe(el));
  }
  renderCategories();
  renderProjects();
  observeReveals();
})();
