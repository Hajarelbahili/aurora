gsap.registerPlugin(ScrollTrigger);

/* =========================
   Animation d'entrée
========================= */
const tlTestimonials = gsap.timeline({
  scrollTrigger: {
    trigger: ".testimonials",
    start: "top 75%",
    toggleActions: "play none none none"
  }
});

tlTestimonials.from(".testimonial-card", {
  opacity: 0,
  y: 40,
  rotateX: 10,
  duration: 0.8,
  stagger: 0.15,
  ease: "power3.out"
});

tlTestimonials.from(
  ".testimonial-card__avatar",
  {
    scale: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "back.out(1.7)"
  },
  "-=0.3"
);

/* =========================
   Slider
========================= */
const track = document.querySelector(".testimonials__track");
const radios = document.querySelectorAll('input[name="slider"]');

let currentSlide = 0;
const totalSlides = radios.length;

/* Changement de slide */
function goToSlide(index) {
  currentSlide = index;

  gsap.to(track, {
    xPercent: -(currentSlide * 100),
    duration: 1,
    ease: "power2.inOut"
  });

  radios[currentSlide].checked = true;
}

/* Slide suivant */
function nextSlide() {
  currentSlide++;

  if (currentSlide >= totalSlides) {
    currentSlide = 0;
  }

  goToSlide(currentSlide);
}

/* Auto-play */
let sliderInterval = setInterval(nextSlide, 4000);

/* Contrôle via les radios */
radios.forEach((radio, index) => {
  radio.addEventListener("change", () => {
    clearInterval(sliderInterval);

    goToSlide(index);

    sliderInterval = setInterval(nextSlide, 4000);
  });
});
