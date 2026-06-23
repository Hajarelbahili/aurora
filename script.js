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
    carImage.src = imagePath;

    // Gestion du type d'image
    const imageType = option.dataset.type;

    carImage.classList.remove(
      "image--exterior",
      "image--interior",
      "image--wheel"
    );

    carImage.classList.add(`image--${imageType}`);
  });
});
console.log("JS chargé !");
