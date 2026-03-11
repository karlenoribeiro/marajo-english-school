/* banner-agradecimento.js */
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("#agradecimento");
  if (!section) return;

  // Ativa as animações quando a seção entra em viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("visible");
        } else {
          section.classList.remove("visible");
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(section);
});
