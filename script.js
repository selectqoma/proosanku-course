const mobileCta = document.querySelector("[data-mobile-cta]");

if (mobileCta) {
  const updateMobileCta = () => {
    mobileCta.classList.toggle("is-visible", window.scrollY > 420);
  };

  updateMobileCta();
  window.addEventListener("scroll", updateMobileCta, { passive: true });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
