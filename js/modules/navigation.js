export function initNavigation() {
  const navbar = document.getElementById("navbar");
  const menuButton = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  const updateNavbar = () => {
    navbar?.classList.toggle("shadow-md", window.scrollY > 80);
    navbar?.classList.toggle("bg-white/95", window.scrollY > 80);
  };
  updateNavbar();
  window.addEventListener("scroll", updateNavbar, { passive: true });

  if (menuButton && mobileMenu) {
    menuButton.setAttribute("aria-controls", "mobile-menu");
    menuButton.setAttribute("aria-label", "Toggle navigation menu");
    const closeMenu = () => {
      mobileMenu.classList.remove("open");
      mobileMenu.style.maxHeight = "0";
      mobileMenu.inert = true;
      mobileMenu.setAttribute("aria-hidden", "true");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
    };

    menuButton.setAttribute("aria-expanded", "false");
    mobileMenu.inert = true;
    mobileMenu.setAttribute("aria-hidden", "true");
    menuButton.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("open");
      mobileMenu.style.maxHeight = isOpen ? `${mobileMenu.scrollHeight}px` : "0";
      mobileMenu.inert = !isOpen;
      mobileMenu.setAttribute("aria-hidden", String(!isOpen));
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.innerHTML = isOpen
        ? '<i class="fas fa-times" aria-hidden="true"></i>'
        : '<i class="fas fa-bars" aria-hidden="true"></i>';
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
    window.addEventListener("resize", () => {
      if (mobileMenu.classList.contains("open")) {
        mobileMenu.style.maxHeight = `${mobileMenu.scrollHeight}px`;
      }
    });
  }

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link[href]").forEach((link) => {
    const linkPage = link.getAttribute("href").split("/").pop();
    const isCurrentPage = linkPage === currentPage;
    link.classList.toggle("active", isCurrentPage);
    if (isCurrentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}
