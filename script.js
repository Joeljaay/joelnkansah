"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

const closeNavigation = () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  navigation.classList.remove("is-open");
};

document.querySelectorAll(".site-header a").forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) closeNavigation();
});

window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
  if (event.matches) closeNavigation();
});

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const formSubmit = contactForm.querySelector(".form-submit");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  if (!window.emailjs) {
    formNote.textContent = "The email service couldn't load. Please try again later.";
    return;
  }

  const formData = new FormData(contactForm);
  formSubmit.disabled = true;
  formNote.textContent = "Sending your message...";

  try {
    await window.emailjs.send(
      "service_8m09iye",
      "template_rmrs6b6",
      {
        from_name: formData.get("name"),
        from_email: formData.get("email"),
        reply_to: formData.get("email"),
        subject: `${formData.get("subject")} — ${formData.get("name")}`,
        message: formData.get("message")
      },
      { publicKey: "HZgEW30Q-VJEqD-UW" }
    );
    contactForm.reset();
    formNote.textContent = "Sent";
  } catch (error) {
    console.error("EmailJS message sending failed:", error);
    formNote.textContent = "Your message couldn't be sent. Please try again.";
  } finally {
    formSubmit.disabled = false;
  }
});
