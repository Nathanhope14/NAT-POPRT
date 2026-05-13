document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal");
  const skillFills = document.querySelectorAll(".skill-fill");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        element.classList.add("is-visible");
      }
    });
  }

  function animateSkills() {
    skillFills.forEach((fill) => {
      const width = fill.style.getPropertyValue("--fill") || "0%";
      fill.style.width = width;
    });
  }

  revealOnScroll();
  animateSkills();
  window.addEventListener("scroll", revealOnScroll);
});
