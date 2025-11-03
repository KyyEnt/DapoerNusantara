let index = 0;
const slides = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;

function moveSlide(step) {
  index += step;
  if (index < 0) index = totalSlides - 1;
  if (index >= totalSlides) index = 0;

  slides.style.transform = `translateX(-${index * 100}%)`;
}

function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const sliders = document.querySelectorAll('.slider');
const dotsContainer = document.querySelector('.dots-container');
const nextBtn = document.querySelector('.nav.next');
const prevBtn = document.querySelector('.nav.prev');

let currentIndex = 0;
let slideInterval;
const intervalTime = 3000;

function showSlider(index) {
  sliders.forEach((slider, i) => {
    slider.classList.remove('active');
    if (dotsContainer.children[i]) {
      dotsContainer.children[i].classList.remove('active');
    }
  });

  sliders[index].classList.add('active');
  if (dotsContainer.children[index]) {
    dotsContainer.children[index].classList.add('active');
  }
}

function nextSlider() {
  currentIndex = (currentIndex + 1) % sliders.length;
  showSlider(currentIndex);
}

function prevSlider() {
  currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
  showSlider(currentIndex);
}

nextBtn.addEventListener('click', () => {
  nextSlider();
  resetAutoPlay();
});

prevBtn.addEventListener('click', () => {
  prevSlider();
  resetAutoPlay();
});

function startAutoPlay() {
  slideInterval = setInterval(nextSlider, intervalTime);
}

function resetAutoPlay() {
  clearInterval(slideInterval);
  startAutoPlay();
}

function createDots() {
  sliders.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');

    dot.addEventListener('click', () => {
      currentIndex = i;
      showSlider(currentIndex);
      resetAutoPlay();
    });

    dotsContainer.appendChild(dot);
  });

  showSlider(currentIndex);
}

createDots();
startAutoPlay();
