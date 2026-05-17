/** @format */

const heroSection = document.querySelector(".hero-slider");
const heroDots = document.querySelectorAll(".hero-dot");

const heroSlides = [
  {
    image: "images/Banner1.png",
    text: "In a world overwhelmed by noise, trends, and imitation, true beauty becomes something quieter — intentional, refined, intimate, and impossible to replace.",
    button: "Learn more",
  },
  {
    image: "images/Banner2.jpg",
    text: "Come and visit our physical store.",
    button: "Locate our store",
  },
];

const heroImages = heroSlides.map((slide) => slide.image);

let currentImage = 0;

function updateDots() {
  heroDots.forEach((dot) => dot.classList.remove("active"));
  heroDots[currentImage].classList.add("active");
}

function changeHeroBackground(index = null) {
  if (index !== null) {
    currentImage = index;
  } else {
    currentImage = (currentImage + 1) % heroImages.length;
  }

  heroSection.classList.remove("animate-slide");

  void heroSection.offsetWidth;

  heroSection.style.backgroundImage = `url('${heroImages[currentImage]}')`;

  const heroText = document.querySelector("#hero-2274 .cs-text");
  const heroButton = document.querySelector("#hero-2274 .cs-button-solid");
  const heroContent = document.querySelector("#hero-2274 .cs-content");

  heroText.textContent = heroSlides[currentImage].text;
  heroButton.innerHTML = heroSlides[currentImage].button + " ↗";

  if (currentImage === 1) {
    heroContent.style.marginLeft = "-1rem";
    heroContent.style.marginTop = "8rem";
  } else {
    heroContent.style.marginLeft = "-1rem";
    heroContent.style.marginTop = "8rem";
  }

  heroSection.classList.add("animate-slide");

  updateDots();
}

heroDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = Number(dot.dataset.index);
    changeHeroBackground(index);
  });
});

setInterval(() => {
  changeHeroBackground();
}, 10000);
