// ===== 1. Mobile Navigation Menu =====
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after the user picks a link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ===== 2. Dark Mode Toggle (remembers the choice) =====
const themeBtn = document.getElementById("theme-btn");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  localStorage.setItem("theme", isDark ? "dark" : "light");
}

applyTheme(localStorage.getItem("theme") === "dark");

themeBtn.addEventListener("click", () => {
  applyTheme(!document.body.classList.contains("dark"));
});

// ===== 3. Typing Animation in the Hero =====
const roles = ["Web Developer", "Front-End Developer", "Problem Solver"];
const typedEl = document.getElementById("typed");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];
  typedEl.textContent = currentRole.substring(0, charIndex);

  if (!deleting && charIndex < currentRole.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (deleting && charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    deleting = !deleting;
    if (!deleting) {
      roleIndex = (roleIndex + 1) % roles.length;
    }
    setTimeout(typeEffect, 1000);
  }
}

typeEffect();

// ===== 4. Highlight the Active Nav Link While Scrolling =====
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navAnchors.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});

// ===== 5. Contact Form Validation =====
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");
const formStatus = document.getElementById("form-status");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Clear old error highlights
  [nameInput, emailInput, messageInput].forEach(el => el.classList.remove("error"));

  let valid = true;
  if (!name) { nameInput.classList.add("error"); valid = false; }
  if (!emailPattern.test(email)) { emailInput.classList.add("error"); valid = false; }
  if (message.length < 10) { messageInput.classList.add("error"); valid = false; }

  if (!valid) {
    formStatus.style.color = "#dc2626";
    formStatus.textContent = "Please check the highlighted fields.";
    return;
  }

  // A real site would send this data to a server or a service such as Formspree.
  formStatus.style.color = "#16a34a";
  formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
  form.reset();
});