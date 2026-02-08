/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

// فتح وقفل المنيو
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});


/* =========================
   CLOSE MENU WHEN CLICK LINK
========================= */

const links = document.querySelectorAll(".nav-items a");

links.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});




const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


/* =========================
   SMOOTH SCROLL (اختياري احترافي)
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


/* =========================
   ACTIVE LINK HIGHLIGHT
========================= */

const sections = document.querySelectorAll("section, header");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});
