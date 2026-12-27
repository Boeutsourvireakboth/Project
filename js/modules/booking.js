export function initBookingForm() {
  const form = document.getElementById("booking-form");
  const modal = document.getElementById("success-modal");
  if (!form) return;
  const closeButton = modal?.querySelector("#close-success");

  const dateInput = form.querySelector('input[type="date"]');
  const timeInput = form.querySelector('input[type="time"]');
  const submitButton = form.querySelector('button[type="submit"]');
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().slice(0, 10);
  if (dateInput) {
    dateInput.min = localToday;
  }
  dateInput?.addEventListener("change", () => timeInput?.setCustomValidity(""));
  timeInput?.addEventListener("input", () => timeInput.setCustomValidity(""));
  form.querySelector('input[type="tel"]')?.addEventListener("input", (event) => {
    event.currentTarget.setCustomValidity("");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (dateInput?.value === localToday && timeInput) {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      if (timeInput.value < currentTime) {
        timeInput.setCustomValidity("Choose a time later than the current time.");
        timeInput.reportValidity();
        return;
      }
    }

    const phone = form.querySelector('input[type="tel"]');
    const phoneDigits = phone?.value.replace(/\D/g, "") ?? "";
    if (phone && phoneDigits.length < 8) {
      phone.setCustomValidity("Enter a phone number with at least 8 digits.");
      phone.reportValidity();
      return;
    }

    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
      modal.querySelector("button, [href]")?.focus();
      if (submitButton) submitButton.disabled = true;
    }
  });

  const close = () => {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
    if (submitButton) submitButton.disabled = false;
    submitButton?.focus();
  };
  if (modal) {
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "booking-feedback-title");
    const title = modal.querySelector("h3");
    if (title) title.id = "booking-feedback-title";
  }
  closeButton?.addEventListener("click", close);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
    if (event.key === "Tab" && modal && !modal.classList.contains("hidden")) {
      event.preventDefault();
      closeButton?.focus();
    }
  });
}
