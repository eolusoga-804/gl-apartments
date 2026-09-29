/* ==================================================
   MOBILE NAVIGATION
================================================== */

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navOverlay = document.querySelector(".nav-overlay");

if (menuToggle && navbar) {
  menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
    navOverlay.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navbar.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");

      document.body.style.overflow = "hidden";
    } else {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");

      document.body.style.overflow = "";
    }
  });
}

/* ==================================================
   CLOSE MENU ON OVERLAY CLICK
================================================== */

if (navOverlay) {
  navOverlay.addEventListener("click", () => {
    navbar.classList.remove("active");
    navOverlay.classList.remove("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");

    document.body.style.overflow = "";
  });
}

/* ==================================================
   CLOSE MENU WHEN LINK IS CLICKED
================================================== */

document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    navOverlay.classList.remove("active");

    const icon = menuToggle.querySelector("i");

    icon.classList.remove("fa-times");
    icon.classList.add("fa-bars");

    document.body.style.overflow = "";
  });
});

/* ==================================================
   STICKY HEADER
================================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* ==================================================
   SMOOTH SCROLLING
================================================== */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");

    if (targetId === "#") return;

    const target = document.querySelector(targetId);

    if (!target) return;

    e.preventDefault();

    const headerHeight = document.querySelector(".header").offsetHeight;

    const targetPosition = target.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  });
});

/* ==================================================
   FOOTER YEAR
================================================== */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* ==================================================
   BOOKING FORM → WHATSAPP
================================================== */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const fullname = document.getElementById("fullname").value;

    const phone = document.getElementById("phone").value;

    const checkin = document.getElementById("checkin").value;

    const checkout = document.getElementById("checkout").value;

    const guests = document.getElementById("guests").value;

    const purpose = document.getElementById("purpose").value;

    const request = document.getElementById("request").value;

    const message =
      `*GL APARTMENTS BOOKING REQUEST*%0A%0A` +
      `Full Name: ${fullname}%0A` +
      `Phone Number: ${phone}%0A` +
      `Check-In: ${checkin}%0A` +
      `Check-Out: ${checkout}%0A` +
      `Guests: ${guests}%0A` +
      `Purpose: ${purpose}%0A` +
      `Special Request: ${request}`;

    const whatsappURL = `https://wa.me/2348144146710?text=${message}`;

    window.open(whatsappURL, "_blank");

    bookingForm.reset();
  });
}

/* ==================================================
   DATE VALIDATION
================================================== */

const checkinInput = document.getElementById("checkin");

const checkoutInput = document.getElementById("checkout");

if (checkinInput) {
  const today = new Date().toISOString().split("T")[0];

  checkinInput.setAttribute("min", today);

  checkinInput.addEventListener("change", () => {
    checkoutInput.setAttribute("min", checkinInput.value);
  });
}

/* ==================================================
   SCROLL REVEAL
================================================== */

const revealElements = document.querySelectorAll(
  ".feature-card, .property-card, .pricing-card, .gallery-item, .testimonial-card, .contact-card",
);

function revealOnScroll() {
  revealElements.forEach((element) => {
    const windowHeight = window.innerHeight;

    const elementTop = element.getBoundingClientRect().top;

    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ==================================================
   ACTIVE NAV LINK
================================================== */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;

    const sectionHeight = section.offsetHeight;

    if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.classList.remove("active-link");

    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active-link");
    }
  });
});

/* ==================================================
   HERO FADE-IN
================================================== */

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

/* ==================================================
   PRELOAD ANIMATION
================================================== */

setTimeout(() => {
  document.body.classList.add("page-ready");
}, 300);
