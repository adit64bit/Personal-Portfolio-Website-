// LOADER

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// TYPING EFFECT

const words = [
  "Student",
  "Web Developer",
  "Designer",
  "Freelancer"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type() {

  currentWord = words[i];

  if (isDeleting) {
    j--;
  } else {
    j++;
  }

  document.getElementById("typing").innerHTML =
    currentWord.substring(0, j);

  if (!isDeleting && j === currentWord.length) {
    isDeleting = true;

    setTimeout(type, 1000);
    return;
  }

  if (isDeleting && j === 0) {
    isDeleting = false;
    i++;

    if (i === words.length) {
      i = 0;
    }
  }

  setTimeout(type, isDeleting ? 50 : 120);
}

type();

// MOBILE MENU

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// THEME TOGGLE

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// SCROLL REVEAL

function reveal() {

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {

    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;

    if (revealTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);

// BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});

// CURSOR EFFECT

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// ACTIVE NAV

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((a) => {

    a.classList.remove("active");

    if (a.getAttribute("href").includes(current)) {
      a.classList.add("active");
    }
  });
});

// PROJECT FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const filter = button.dataset.filter;

    projects.forEach((project) => {

      if (
        filter === "all" ||
        project.dataset.category === filter
      ) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  });
});

// CONTACT FORM

const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (
    name === "" ||
    email === "" ||
    message === ""
  ) {
    alert("Please fill all fields.");
    return;
  }

  document.getElementById("popup").style.display = "block";

  setTimeout(() => {
    document.getElementById("popup").style.display = "none";
  }, 3000);

  form.reset();
});