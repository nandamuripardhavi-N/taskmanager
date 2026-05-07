// =========================
// COUNTER ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter, 20);

    } else {

      counter.innerText = target + "+";
    }
  };

  updateCounter();
});


// =========================
// HERO FADE-IN EFFECT
// =========================

window.addEventListener("load", () => {

  const heroTitle = document.getElementById("hero-title");

  heroTitle.style.opacity = "0";
  heroTitle.style.transform = "translateY(30px)";

  setTimeout(() => {

    heroTitle.style.transition = "all 1s ease";

    heroTitle.style.opacity = "1";
    heroTitle.style.transform = "translateY(0)";

  }, 300);

});


// =========================
// SMOOTH BUTTON EFFECT
// =========================

const buttons = document.querySelectorAll("a");

buttons.forEach(button => {

  button.addEventListener("mouseenter", () => {

    button.style.transition = "0.3s ease";
  });

});

// FAQ TOGGLE

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

  question.addEventListener("click", () => {

    const answer = question.nextElementSibling;

    answer.classList.toggle("show");

  });

});