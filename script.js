const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("appointmentForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("patientName").value.trim();
  const phone = document.getElementById("patientPhone").value.trim();
  const concern = document.getElementById("patientConcern").value;
  const time = document.getElementById("preferredTime").value.trim();
  const message = document.getElementById("patientMessage").value.trim();

  if (!name || !phone || !concern) {
    document.getElementById("formStatus").textContent = "Please fill in your name, phone number and concern.";
    return;
  }

  const text = [
    "Hello Drishti Homeopathic World, I would like to request an online consultation.",
    "",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Concern: ${concern}`,
    time ? `Preferred contact time: ${time}` : "",
    message ? `Message: ${message}` : "",
    "",
    "Please let me know the next steps. Thank you."
  ].filter(Boolean).join("\n");

  document.getElementById("formStatus").textContent = "Opening WhatsApp. Please review your message and press Send.";
  const whatsappUrl = `https://wa.me/919555715210?text=${encodeURIComponent(text)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
