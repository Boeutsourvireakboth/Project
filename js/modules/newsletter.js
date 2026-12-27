const SPA_EMAIL = "spa@somadevi.com";

export function initNewsletterForms() {
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    const emailInput = form.querySelector('input[type="email"]');
    const note = form.nextElementSibling?.classList.contains("newsletter-note")
      ? form.nextElementSibling
      : null;
    if (!emailInput) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const subject = encodeURIComponent("Newsletter updates");
      const body = encodeURIComponent(`Please send me newsletter updates.\nEmail: ${emailInput.value.trim()}`);
      if (note) note.textContent = "Your email app should open with a draft. Review it and send it to contact the spa.";
      window.location.href = `mailto:${SPA_EMAIL}?subject=${subject}&body=${body}`;
    });
  });
}
