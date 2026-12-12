const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("appointmentForm");
const status = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const concern = form.elements.concern.value;
    const time = form.elements.time.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !phone || !concern) {
      if (status) status.textContent = "Please complete all required fields.";
      return;
    }

    // Keep the phone number as entered; clinic can confirm the correct format.
    const lines = [
      "Hello Drishti Homeopathic World,",
      "",
      "I would like to make an online consultation enquiry.",
      `Name: ${name}`,
      `Contact number: ${phone}`,
      `Concern: ${concern}`,
      time ? `Preferred contact time: ${time}` : "",
      message ? `Message: ${message}` : "",
      "",
      "Please share the consultation process and availability."
    ].filter(Boolean);

    const url = "https://wa.me/919555715210?text=" + encodeURIComponent(lines.join("\n"));
    if (status) status.textContent = "Opening WhatsApp. Please review your message and press Send there.";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}
