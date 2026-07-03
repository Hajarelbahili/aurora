gsap.registerPlugin(ScrollTrigger);

const counters = document.querySelectorAll(".stat-card__value");

counters.forEach((counter, index) => {
  const endValue = parseFloat(counter.textContent);

  const obj = { value: 0 };

  gsap.to(obj, {
    value: endValue,
    duration: 2,
    delay: index * 0.15,
    ease: "power2.out",

    scrollTrigger: {
      trigger: ".car-showcase__stats",
      start: "top 75%",
      once: true
    },

    onUpdate: () => {
      counter.textContent = Number.isInteger(endValue)
        ? Math.round(obj.value)
        : obj.value.toFixed(1);
    }
  });
});
/*gsap text*/
console.log(gsap);
// Découpe les textes en lettres

const logoSplit = new SplitType(".navbar-logo", {
  types: "chars"
});

const titleSplit = new SplitType(".hero-text", {
  types: "chars"
});

const descSplit = new SplitType(".hero-description", {
  types: "chars"
});

gsap.set([logoSplit.chars, titleSplit.chars, descSplit.chars], {
  opacity: 0
});

gsap.set(".neon-btn", {
  opacity: 0,
  y: 40
});

const tl = gsap.timeline();

tl.to(logoSplit.chars, {
  opacity: 1,
  stagger: 0.12
})

  .to(
    titleSplit.chars,
    {
      opacity: 1,
      stagger: 0.06
    },
    "+=0.2"
  )

  .to(
    descSplit.chars,
    {
      opacity: 1,
      stagger: 0.03
    },
    "+=0.3"
  )

  .to(
    ".neon-btn",
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "back.out(1.7)"
    },
    "+=0.2"
  );

/*choose your drive*/
gsap.from(".car-card", {
  scrollTrigger: {
    trigger: ".car-range",
    start: "top 70%"
  },
  scale: 0.8,
  opacity: 0,
  stagger: 0.1
});
/*configateur*/
gsap.to(".image--exterior", {
  y: -10,
  duration: 1.5,
  repeat: -1,
  yoyo: true
});
