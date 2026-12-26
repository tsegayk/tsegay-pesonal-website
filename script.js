// Shared JavaScript for Tsegay's personal website
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const nav = document.querySelector("header nav");

  // Add a working light/dark mode button to every page.
  const themeButton = document.createElement("button");
  themeButton.type = "button";
  themeButton.className = "theme-toggle";
  themeButton.setAttribute("aria-label", "Toggle dark mode");
  if (nav) nav.appendChild(themeButton);

  const savedTheme = localStorage.getItem("tsegay-theme");
  if (savedTheme === "dark") body.classList.add("dark-mode");

  const updateThemeButton = () => {
    const dark = body.classList.contains("dark-mode");
    themeButton.textContent = dark ? "☀ Light mode" : "☾ Dark mode";
    themeButton.setAttribute("aria-pressed", String(dark));
  };
  updateThemeButton();

  themeButton.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    localStorage.setItem(
      "tsegay-theme",
      body.classList.contains("dark-mode") ? "dark" : "light"
    );
    updateThemeButton();
  });

  // Add live project filtering on the Projects page.
  const projectsSection = document.querySelector("main .card");
  const projectGrid = document.querySelector(".grid");
  if (location.pathname.toLowerCase().endsWith("projects.html") && projectGrid) {
    const searchLabel = document.createElement("label");
    searchLabel.className = "project-search-label";
    searchLabel.htmlFor = "project-search";
    searchLabel.textContent = "Search my projects";

    const searchInput = document.createElement("input");
    searchInput.type = "search";
    searchInput.id = "project-search";
    searchInput.className = "project-search";
    searchInput.placeholder = "Type a project name or keyword...";
    searchInput.setAttribute("aria-label", "Search projects");

    const resultMessage = document.createElement("p");
    resultMessage.className = "search-status";
    resultMessage.setAttribute("aria-live", "polite");

    if (projectsSection) {
      projectsSection.insertBefore(resultMessage, projectGrid);
      projectsSection.insertBefore(searchInput, resultMessage);
      projectsSection.insertBefore(searchLabel, searchInput);
    }

    const projectCards = Array.from(projectGrid.children);
    const filterProjects = () => {
      const term = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;
      projectCards.forEach((card) => {
        const matches = card.textContent.toLowerCase().includes(term);
        card.hidden = !matches;
        if (matches) visibleCount++;
      });
      resultMessage.textContent =
        visibleCount === 0 ? "No projects match your search." :
        `Showing ${visibleCount} project${visibleCount === 1 ? "" : "s"}.`;
    };
    searchInput.addEventListener("input", filterProjects);
    filterProjects();
  }

  // Validate the contact form and prepare an email in the visitor's email app.
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();

      const subject = encodeURIComponent(`Website message from ${name}`);
      const bodyText = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href =
        `mailto:tsegaykidane2121@gmail.com?subject=${subject}&body=${bodyText}`;
    });
  }

  // Keep the copyright year current wherever a .current-year span is used.
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
});
