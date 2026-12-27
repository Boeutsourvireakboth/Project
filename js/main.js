import { initNavigation } from "./modules/navigation.js";
import { initTheme } from "./modules/theme.js";
import { initSliders } from "./modules/sliders.js";
import { initGallery } from "./modules/gallery.js";
import { initBookingForm } from "./modules/booking.js";
import { initChat } from "./modules/chat.js";
import { initPageEffects } from "./modules/page-effects.js";
import { initNewsletterForms } from "./modules/newsletter.js";

function startApplication() {
  initNavigation();
  initTheme();
  initSliders();
  initGallery();
  initBookingForm();
  initChat();
  initPageEffects();
  initNewsletterForms();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startApplication, { once: true });
} else {
  startApplication();
}
