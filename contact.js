document.addEventListener("DOMContentLoaded", () => {
  const copyButtons = document.querySelectorAll(".copy-button");
  const status = document.querySelector(".copy-status");
  const revealElements = document.querySelectorAll(".reveal");

  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach((element) => {
      const top = element.getBoundingClientRect().top;
      if (top < windowHeight - 80) {
        element.classList.add("is-visible");
      }
    });
  }

  copyButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const email = button.dataset.copy;
      navigator.clipboard.writeText(email).then(() => {
        status.textContent = "Email copied to clipboard.";
        setTimeout(() => {
          status.textContent = "";
        }, 1800);
      });
    });
  });

  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);
});
