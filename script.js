const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector("#navbarResponsive");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});

document.documentElement.classList.add("has-js");

const contactForm = document.querySelector("#contact-form");
const emailField = contactForm.elements.email;
const emailError = document.querySelector("#email-error");

function updateEmailError() {
  emailError.hidden = !emailField.validity.typeMismatch;
  if (emailError.hidden) {
    emailField.removeAttribute("aria-invalid");
    emailField.removeAttribute("aria-describedby");
  } else {
    emailField.setAttribute("aria-invalid", "true");
    emailField.setAttribute("aria-describedby", "email-error");
  }
}

emailField.addEventListener("invalid", updateEmailError);
emailField.addEventListener("blur", updateEmailError);
emailField.addEventListener("input", () => {
  if (!emailError.hidden) updateEmailError();
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(contactForm);
  const name = values.get("name").trim();
  const email = values.get("email");
  const message = values.get("message").trim();
  const subject = encodeURIComponent("Сообщение с портфолио");
  const body = encodeURIComponent(`Имя: ${name}\r\nEmail: ${email}\r\n\r\n${message}`);
  window.location.href = `${contactForm.getAttribute("action")}?subject=${subject}&body=${body}`;
});
