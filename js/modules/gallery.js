export function initGallery() {
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  if (!galleryItems.length) return;

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-img");
  if (!lightbox || !lightboxImage) return;
  let previouslyFocused = null;

  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "lightbox-close";
  closeButton.setAttribute("aria-label", "Close image viewer");
  closeButton.textContent = "Close";
  lightbox.append(closeButton);

  const close = () => {
    if (lightbox.classList.contains("hidden")) return;
    lightbox.classList.add("hidden");
    lightbox.classList.remove("flex");
    document.body.style.overflow = "";
    previouslyFocused?.focus();
  };
  const open = (image) => {
    previouslyFocused = document.activeElement;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || "Spa gallery image";
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  };

  galleryItems.forEach((item) => {
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    const image = item.querySelector("img");
    if (!image) return;
    item.addEventListener("click", () => open(image));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(image);
      }
    });
  });

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  closeButton.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
    if (event.key === "Tab" && !lightbox.classList.contains("hidden")) {
      event.preventDefault();
      closeButton.focus();
    }
  });
}
