function initTestimonialSlider() {
  const slider = document.getElementById("testimonial-slider");
  const previous = document.getElementById("prev-testimonial");
  const next = document.getElementById("next-testimonial");
  const count = slider?.children.length ?? 0;
  if (!slider || count < 2) return;

  let index = 0;
  let timer;
  const show = (nextIndex) => {
    index = (nextIndex + count) % count;
    slider.style.transform = `translateX(-${index * 100}%)`;
  };
  const restart = () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(index + 1), 5000);
  };
  previous?.addEventListener("click", () => { show(index - 1); restart(); });
  next?.addEventListener("click", () => { show(index + 1); restart(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearInterval(timer);
    else restart();
  });
  restart();
}

function initHeroSlider() {
  const slides = [...document.querySelectorAll(".slide")];
  if (!slides.length) return;

  const hero = document.getElementById("home");
  const previous = document.getElementById("prevSlide");
  const next = document.getElementById("nextSlide");
  const currentCount = document.getElementById("currentSlideNum");
  const totalCount = document.getElementById("totalSlidesNum");
  let index = 0;
  let timer;
  const loadedImages = new Set();
  const pendingImages = new Set();

  const loadSlideImage = (slideIndex) => {
    const slide = slides[slideIndex];
    const source = slide?.dataset.backgroundImage;
    if (!source || loadedImages.has(slideIndex) || pendingImages.has(slideIndex)) return;

    pendingImages.add(slideIndex);
    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      slide.style.backgroundImage = `url("${source}")`;
      loadedImages.add(slideIndex);
      pendingImages.delete(slideIndex);
      if (slides.length > 1) loadSlideImage((slideIndex + 1) % slides.length);
    };
    image.onerror = () => pendingImages.delete(slideIndex);
    image.src = source;
  };

  const show = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    loadSlideImage(index);
    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === index;
      slide.classList.toggle("active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
    if (currentCount) currentCount.textContent = String(index + 1);
  };
  const restart = () => {
    window.clearInterval(timer);
    if (slides.length > 1 && !document.hidden) {
      timer = window.setInterval(() => show(index + 1), 4500);
    }
  };
  const move = (direction) => { show(index + direction); restart(); };

  if (totalCount) totalCount.textContent = String(slides.length);
  previous?.addEventListener("click", () => move(-1));
  next?.addEventListener("click", () => move(1));
  document.addEventListener("keydown", (event) => {
    if (!hero || !hero.contains(document.activeElement)) return;
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
  if (hero) {
    let touchStartX = null;
    hero.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0]?.screenX ?? null;
    }, { passive: true });
    hero.addEventListener("touchend", (event) => {
      const endX = event.changedTouches[0]?.screenX;
      if (touchStartX === null || endX === undefined) return;
      const delta = touchStartX - endX;
      if (Math.abs(delta) > 50) move(delta > 0 ? 1 : -1);
      touchStartX = null;
    }, { passive: true });
    hero.addEventListener("mouseenter", () => window.clearInterval(timer));
    hero.addEventListener("mouseleave", restart);
    hero.addEventListener("focusin", () => window.clearInterval(timer));
    hero.addEventListener("focusout", restart);
  }
  document.addEventListener("visibilitychange", restart);
  show(0);
  restart();
}

export function initSliders() {
  initTestimonialSlider();
  initHeroSlider();
}
