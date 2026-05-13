const themeToggle = document.getElementById("themeToggle");
const copyButtons = document.querySelectorAll(".copy-button");
const typingText = document.querySelector(".typing-text");
const revealElements = document.querySelectorAll(".reveal");
const heroNav = document.querySelector(".hero-nav");
const navLinks = document.querySelectorAll(".hero-nav a");
const sections = document.querySelectorAll("section[id]");
const toast = document.createElement("div");

toast.className = "toast";
toast.textContent = "Copied to clipboard";
document.body.appendChild(toast);

const heroSentences = [
  "Cybersecurity education and ethical hacking.",
  "Securing digital systems through knowledge.",
  "Founder of Zero Trace Cyber Legacy."
];

function setTheme(theme) {
  if (!themeToggle) return;
  document.body.classList.toggle("dark-theme", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("portfolioTheme", theme);
}

function initTheme() {
  if (!themeToggle) return;
  const stored = localStorage.getItem("portfolioTheme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(stored || (prefersDark ? "dark" : "light"));
}

function showToast() {
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 1800);
}

function copyText(value) {
  if (!navigator.clipboard) {
    return;
  }
  navigator.clipboard.writeText(value).then(() => {
    showToast();
  });
}

function handleCopyClick(event) {
  const button = event.currentTarget;
  const value = button.dataset.copy;
  copyText(value);
}

function animateTyping() {
  if (!typingText) return;
  let current = 0;
  let char = 0;
  let writing = true;

  const step = () => {
    const sentence = heroSentences[current];
    if (writing) {
      typingText.textContent = sentence.slice(0, char + 1);
      char += 1;
      if (char === sentence.length) {
        writing = false;
        window.setTimeout(step, 1400);
      } else {
        window.setTimeout(step, 80);
      }
    } else {
      typingText.textContent = sentence.slice(0, char - 1);
      char -= 1;
      if (char === 0) {
        writing = true;
        current = (current + 1) % heroSentences.length;
        window.setTimeout(step, 400);
      } else {
        window.setTimeout(step, 40);
      }
    }
  };

  step();
}

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      element.classList.add("is-visible");
    }
  });
}

function updateActiveNav() {
  const scrollPosition = window.scrollY + 120;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const link = document.querySelector(`.hero-nav a[href="#${section.id}"]`);
    if (!link) return;
    if (scrollPosition >= top && scrollPosition < top + height) {
      navLinks.forEach((navLink) => navLink.classList.remove("active-link"));
      link.classList.add("active-link");
    }
  });
}

function smoothScroll(event) {
  if (!event.target.matches(".hero-nav a")) return;
  event.preventDefault();
  const target = document.querySelector(event.target.getAttribute("href"));
  target?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function initNavScroll() {
  if (!heroNav) return;
  heroNav.addEventListener("click", smoothScroll);
  window.addEventListener("scroll", updateActiveNav);
}

function animateSkillBars() {
  document.querySelectorAll(".skill-fill").forEach((fill) => {
    const width = fill.style.getPropertyValue("--skill-width") || fill.style.getPropertyValue("--fill") || "0%";
    fill.style.width = width;
  });
}

function init() {
  initTheme();
  copyButtons.forEach((button) => button.addEventListener("click", handleCopyClick));
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
    });
  }
  initNavScroll();
  animateTyping();
  revealOnScroll();
  animateSkillBars();
  window.addEventListener("scroll", revealOnScroll);
}

document.addEventListener("DOMContentLoaded", init);
