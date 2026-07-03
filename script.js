const navToggle = document.querySelector(".nav-toggle");
const navOverlay = document.querySelector(".nav-overlay");
const navLinks = document.querySelectorAll(".nav-links a");

function closeNavigation() {
  document.body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navOverlay.addEventListener("click", closeNavigation);
navLinks.forEach((link) => link.addEventListener("click", closeNavigation));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

/*// Infinite Auto-Scrolling Carousel*
const track = document.querySelector(".team-track");

track.innerHTML += track.innerHTML;

let position = 0;
const speed = 1;

function slide() {
  position += speed;

  if (position >= track.scrollWidth / 2) {
    position = 0;
  }

  track.style.transform = `translateX(-${position}px)`;

  requestAnimationFrame(slide);
}

slide();*/

/** Infinite Auto-Scrolling Carousel */
/*change img*/
const carImage = document.querySelector(".car-configurator__preview img");

const colorOptions = document.querySelectorAll(".config-option__item");

// Active le premier élément au chargement
if (colorOptions.length > 0) {
  colorOptions[0].classList.add("active");
}

colorOptions.forEach((option) => {
  option.addEventListener("click", () => {
    // Retire active de tous les éléments
    colorOptions.forEach((item) => {
      item.classList.remove("active");
    });

    // Active l'élément cliqué
    option.classList.add("active");

    // Change l'image
    const imagePath = option.dataset.image;
    const imageType = option.dataset.type;

    gsap.to(carImage, {
      y: 20,
      scale: 0.95,
      opacity: 0,
      duration: 0.25,
      ease: "power2.in",

      onComplete: () => {
        carImage.src = imagePath;

        carImage.classList.remove(
          "image--exterior",
          "image--interior",
          "image--wheel"
        );

        carImage.classList.add(`image--${imageType}`);

        gsap.fromTo(
          carImage,
          {
            y: -20,
            scale: 1.08,
            duration: 0.5,
            opacity: 0
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out"
          }
        );
      }
    });
  });
});
console.log("JS chargé !");
/*cars next previos*/ const carTrack =
  document.querySelector(".car-range__track");
const slider = document.querySelector(".car-range__slider");

const prevBtn = document.querySelector(".car-range__arrow--prev");
const nextBtn = document.querySelector(".car-range__arrow--next");

const visibleCards = 3;

// Cartes originales
const originalCards = [...document.querySelectorAll(".car-card")];
const totalCards = originalCards.length;

// Clone les 3 premières cartes
originalCards.slice(0, visibleCards).forEach((card) => {
  carTrack.appendChild(card.cloneNode(true));
});

const cards = document.querySelectorAll(".car-card");

let currentIndex = 0;
let autoSlide;

function updateSlider() {
  const gap = 10;
  const cardWidth = cards[0].offsetWidth + gap;

  carTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

// NEXT
nextBtn.addEventListener("click", () => {
  currentIndex++;
  updateSlider();
});

// PREV
prevBtn.addEventListener("click", () => {
  if (currentIndex === 0) {
    currentIndex = totalCards - 1;
  } else {
    currentIndex--;
  }

  updateSlider();
});

// Reset invisible après les clones
carTrack.addEventListener("transitionend", () => {
  if (currentIndex >= totalCards) {
    carTrack.style.transition = "none";

    currentIndex = 0;
    updateSlider();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        carTrack.style.transition = "transform 0.6s ease";
      });
    });
  }
});

// Autoplay
function startAutoSlide() {
  autoSlide = setInterval(() => {
    nextBtn.click();
  }, 2000);
}

function stopAutoSlide() {
  clearInterval(autoSlide);
}

// Pause au survol
slider.addEventListener("mouseenter", stopAutoSlide);
slider.addEventListener("mouseleave", startAutoSlide);

// Responsive
window.addEventListener("resize", updateSlider);

// Initialisation
updateSlider();
startAutoSlide();
/*reviexs*/
/* =========================
   Slider
========================= */

const testimonialsTrack = document.querySelector(".testimonials__track");
const radios = document.querySelectorAll('input[name="slider"]');

let currentSlide = 0;
const totalSlides = radios.length;
let sliderInterval;

/* Aller à un slide */
function goToSlide(index) {
  currentSlide = index;

  testimonialsTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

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

/* Démarrer autoplay */
function startSlider() {
  sliderInterval = setInterval(nextSlide, 4000);
}

/* Radios */
radios.forEach((radio, index) => {
  radio.addEventListener("change", () => {
    clearInterval(sliderInterval);

    goToSlide(index);

    startSlider();
  });
});

/* Initialisation */
goToSlide(0);
startSlider();

/* =========================
   Animation des cards
========================= */

const testimonials = document.querySelector(".testimonials");

const observer = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      testimonials.classList.add("show");

      observer.unobserve(testimonials);
    }
  },
  {
    threshold: 0.2
  }
);

observer.observe(testimonials);
/*feature*/
const cardsFeature = document.querySelectorAll(".feature-card");

const observerFeature = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2
  }
);

cardsFeature.forEach((card) => {
  observerFeature.observe(card);
});
