export function initPageEffects() {
  const fadeElements = document.querySelectorAll(".fade-in");
  if (fadeElements.length) {
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            activeObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -60px 0px" });
      fadeElements.forEach((element) => observer.observe(element));
    } else {
      fadeElements.forEach((element) => element.classList.add("visible"));
    }
  }

  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.setAttribute("aria-label", "Back to top");
    const updateVisibility = () => {
      const visible = window.scrollY > 600;
      backToTop.classList.toggle("opacity-0", !visible);
      backToTop.classList.toggle("pointer-events-none", !visible);
      backToTop.classList.toggle("opacity-100", visible);
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}
