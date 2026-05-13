document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".details-toggle");
  const revealElements = document.querySelectorAll(".reveal");

  toggles.forEach((button) => {
    button.addEventListener("click", () => {
      const details = button.closest(".project-card").querySelector(".project-details");
      const expanded = details.classList.toggle("visible");
      button.textContent = expanded ? "Hide details" : "View details";
    });
  });

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        element.classList.add("is-visible");
      }
    });
  }

  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);
});
