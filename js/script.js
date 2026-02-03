// ================= js/script.js =================

// -------- Scroll Reveal Animation --------
const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealElements.forEach((el) => {
    if (el.classList.contains("active")) return;

    const elementTop = el.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 120;

    if (elementTop < triggerPoint) {
      el.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// -------- Active Navigation Link --------
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

const setActiveNav = () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", setActiveNav);

// -------- Navbar Scroll Effect --------
const navbar = document.querySelector(".navbar");

const handleNavbarScroll = () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
};

window.addEventListener("scroll", handleNavbarScroll);

// -------- About "Know More" Toggle --------
const knowMoreBtn = document.querySelector(".know-more-btn");
const aboutMore = document.querySelector(".about-more");

if (knowMoreBtn && aboutMore) {
  knowMoreBtn.addEventListener("click", () => {
    aboutMore.classList.toggle("active");
    knowMoreBtn.classList.toggle("active");

    knowMoreBtn.innerHTML = aboutMore.classList.contains("active")
      ? 'Know less <i class="fa-solid fa-chevron-up"></i>'
      : 'Know more <i class="fa-solid fa-chevron-down"></i>';
  });
}
