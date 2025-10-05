const hamburger = document.querySelector('.hamburger');
const navIcons = document.querySelector('.nav-icons');

hamburger.addEventListener('click', () => {
  navIcons.classList.toggle('active');
});

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showNextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
}
const prevBtn = document.querySelector('.slider-btn.prev');
const nextBtn = document.querySelector('.slider-btn.next');

function showPrevSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

prevBtn.addEventListener('click', showPrevSlide);
nextBtn.addEventListener('click', showNextSlide);
// Rotate every 3 seconds
setInterval(showNextSlide, 3000);

const loginBtn = document.getElementById('loginBtn');
const loginDropdown = loginBtn?.closest('.login-dropdown');

document.addEventListener('click', function(e) {
  if (loginBtn && loginDropdown && loginBtn.contains(e.target)) {
    loginDropdown.classList.toggle('show');
  } else if (loginDropdown) {
    loginDropdown.classList.remove('show');
  }
});

// Dark/Light Mode Toggle
const themeToggleBtn = document.getElementById('themeToggle');
const currentTheme = localStorage.getItem('theme') || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

if (currentTheme === "dark") {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  document.documentElement.setAttribute('data-theme', 'light');
  themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
}

themeToggleBtn.addEventListener('click', () => {
  let theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'light');
    themeToggleBtn.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggleBtn.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', 'dark');
  }
});

// Heart button toggle
document.querySelectorAll('.heart-btn').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

