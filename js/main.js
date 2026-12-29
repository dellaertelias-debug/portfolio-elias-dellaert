/* Animaties (GSAP) en contactformulier */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);

  // Animaties bij het laden van de pagina.
  // De startpositie staat in de HTML, bv. data-enter='{"yPercent": 100}'
  document.querySelectorAll("[data-enter]").forEach((element) => {
    gsap.from(element, { duration: 0.6, ...JSON.parse(element.dataset.enter) });
  });

  // Animaties die starten zodra een element in beeld komt
  document.querySelectorAll("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      duration: 0.5,
      ease: "none",
      ...JSON.parse(element.dataset.reveal),
      scrollTrigger: { trigger: element.parentElement, start: "top 85%" },
    });
  });

  // Home: de foto zakt, krimpt en vervaagt terwijl je scrolt
  const heroPhoto = document.querySelector("[data-scroll-photo]");
  if (heroPhoto) {
    gsap.to(heroPhoto, {
      y: "53rem",
      scale: 0.5,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
    });
  }

  // Meditatie app: de titel draait weg terwijl je scrolt
  const spinningTitle = document.querySelector("[data-scroll-spin]");
  if (spinningTitle) {
    gsap.to(spinningTitle, {
      x: "-31rem",
      y: "23rem",
      rotation: 360,
      ease: "none",
      scrollTrigger: { trigger: ".project", start: "top 80px", end: "bottom top", scrub: 0.8 },
    });
  }
}

// Contactformulier: opent de mailapp van de bezoeker met het bericht ingevuld
const form = document.querySelector(".form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = `${data.get("voornaam")} ${data.get("familienaam")}`.trim();
    const subject = `Bericht via portfolio${name ? ` van ${name}` : ""}`;
    const body = `${data.get("bericht")}\n\n${name}\n${data.get("email")}`;

    window.location.href = `mailto:${form.dataset.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.querySelector(".form__status").textContent = "Je mailapp opent. Verstuur het bericht daar.";
  });
}
