/* Smooth scroll helper */
function scrollToSection(sectionClass) {
  const section = document.querySelector(sectionClass);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

/* NAVBAR BUTTONS */
document.addEventListener("DOMContentLoaded", () => {
  const planTripBtn = document.querySelector(".primary");
  const exploreBtn = document.querySelector(".secondary");

  const navHome = document.querySelector("li:nth-child(1)");
  const navPlan = document.querySelector("li:nth-child(2)");
  const navExplore = document.querySelector("li:nth-child(3)");
  const navVolunteer = document.querySelector("li:nth-child(4)");

  if (planTripBtn) {
    planTripBtn.addEventListener("click", () => {
      scrollToSection(".services");
    });
  }

  if (exploreBtn) {
    exploreBtn.addEventListener("click", () => {
      alert("Explore Destinations feature coming soon 🚀");
    });
  }

  if (navHome) {
    navHome.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (navPlan) {
    navPlan.addEventListener("click", () => {
      scrollToSection(".services");
    });
  }

  if (navExplore) {
    navExplore.addEventListener("click", () => {
      alert("Explore page coming soon 🌍");
    });
  }

  if (navVolunteer) {
    navVolunteer.addEventListener("click", () => {
      alert("Volunteer registration coming soon 🤝");
    });
  }
});

/* FLOATING IMAGE PARALLAX EFFECT */
window.addEventListener("scroll", () => {
  const images = document.querySelectorAll(".floating-images img");
  let scrollValue = window.scrollY;

  images.forEach((img, index) => {
    img.style.transform = `translateY(${scrollValue * 0.05}px) rotate(${index % 2 === 0 ? 3 : -3}deg)`;
  });
});

/* SIMPLE FADE-IN ON SCROLL */
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".service-card, .hero-content").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(40px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});

/* SIGN IN BUTTON */
const signInBtn = document.querySelector(".btn");
if (signInBtn) {
  signInBtn.addEventListener("click", () => {
    alert("Sign In feature will be connected with backend 🔐");
  });
}
