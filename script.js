// JavaScript for Scroll Animations & Number Counter

document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Scroll Reveal Animation for Cards & Sections
  const revealElements = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    revealElements.forEach((el) => {
      const revealTop = el.getBoundingClientRect().top;
      if (revealTop < windowHeight - revealPoint) {
        el.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Run once on load

  // 2. Animated Number Counter for Stats Section
  const counters = document.querySelectorAll(".counter");
  let speed = 200; 

  const startCounters = () => {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      const count = +counter.innerText;
      const inc = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + inc);
        setTimeout(startCounters, 20);
      } else {
        counter.innerText = target + "+";
      }
    });
  };

  // Trigger counters when stats card is visible
  let countTriggered = false;
  window.addEventListener("scroll", () => {
    const statsSection = document.querySelector(".stats-card");
    if (statsSection) {
      const position = statsSection.getBoundingClientRect().top;
      if (position < window.innerHeight && !countTriggered) {
        startCounters();
        countTriggered = true;
      }
    }
  });

  // 3. Simple Form Submission Alert
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you! Your inquiry has been submitted successfully to Sahil Group.");
      form.reset();
    });
  }
});
