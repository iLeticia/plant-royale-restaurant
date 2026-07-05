'use strict';



/**
 * PRELOAD
 * 
 * loading will be end after document is loaded
 */

const preloader = document.querySelector("[data-preaload]");

window.addEventListener("load", function () {
  preloader.classList.add("loaded");
  document.body.classList.add("loaded");
});



/**
 * add event listener on multiple elements
 */

const addEventOnElements = function (elements, eventType, callback) {
  for (let i = 0, len = elements.length; i < len; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}



/**
 * NAVBAR
 */

const navbar = document.querySelector("[data-navbar]");
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const overlay = document.querySelector("[data-overlay]");

const toggleNavbar = function () {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("nav-active");
}

addEventOnElements(navTogglers, "click", toggleNavbar);



/**
 * HEADER & BACK TOP BTN
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

let lastScrollPos = 0;

const hideHeader = function () {
  const isScrollBottom = lastScrollPos < window.scrollY;
  if (isScrollBottom) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }

  lastScrollPos = window.scrollY;
}

window.addEventListener("scroll", function () {
  if (window.scrollY >= 50) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
    hideHeader();
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * HERO SLIDER
 */

const heroSlider = document.querySelector("[data-hero-slider]");
const heroSliderItems = document.querySelectorAll("[data-hero-slider-item]");
const heroSliderPrevBtn = document.querySelector("[data-prev-btn]");
const heroSliderNextBtn = document.querySelector("[data-next-btn]");

// só roda o slider nas páginas que realmente tem a seção #home (o hero)
if (heroSlider && heroSliderItems.length && heroSliderPrevBtn && heroSliderNextBtn) {

  let currentSlidePos = 0;
  let lastActiveSliderItem = heroSliderItems[0];

  const updateSliderPos = function () {
    lastActiveSliderItem.classList.remove("active");
    heroSliderItems[currentSlidePos].classList.add("active");
    lastActiveSliderItem = heroSliderItems[currentSlidePos];
  }

  const slideNext = function () {
    if (currentSlidePos >= heroSliderItems.length - 1) {
      currentSlidePos = 0;
    } else {
      currentSlidePos++;
    }

    updateSliderPos();
  }

  heroSliderNextBtn.addEventListener("click", slideNext);

  const slidePrev = function () {
    if (currentSlidePos <= 0) {
      currentSlidePos = heroSliderItems.length - 1;
    } else {
      currentSlidePos--;
    }

    updateSliderPos();
  }

  heroSliderPrevBtn.addEventListener("click", slidePrev);

  /**
   * auto slide
   */

  let autoSlideInterval;

  const autoSlide = function () {
    autoSlideInterval = setInterval(function () {
      slideNext();
    }, 7000);
  }

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseover", function () {
    clearInterval(autoSlideInterval);
  });

  addEventOnElements([heroSliderNextBtn, heroSliderPrevBtn], "mouseout", autoSlide);

  window.addEventListener("load", autoSlide);
}



/**
 * FORM VALIDATION - Reserva / Contato
 *
 * Valida os campos no lado do cliente (sem recarregar a página) antes
 * de "enviar" o formulário. Como o projeto não tem back-end, aqui
 * apenas simulamos o envio mostrando uma mensagem de sucesso.
 */

const reservationForm = document.querySelector("[data-reservation-form]");

if (reservationForm) {

  const showFieldError = function (fieldName, message) {
    const errorEl = reservationForm.querySelector(`[data-error-for="${fieldName}"]`);
    const fieldEl = reservationForm.querySelector(`[name="${fieldName}"]`);

    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("show");
    }
    if (fieldEl) {
      fieldEl.classList.add("is-invalid");
    }
  }

  const clearFieldError = function (fieldName) {
    const errorEl = reservationForm.querySelector(`[data-error-for="${fieldName}"]`);
    const fieldEl = reservationForm.querySelector(`[name="${fieldName}"]`);

    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("show");
    }
    if (fieldEl) {
      fieldEl.classList.remove("is-invalid");
    }
  }

  const phonePattern = /^[0-9\s()+-]{8,20}$/;

  const validateReservationForm = function () {
    let isValid = true;

    const name = reservationForm.querySelector('[name="name"]');
    const phone = reservationForm.querySelector('[name="phone"]');
    const person = reservationForm.querySelector('[name="person"]');
    const date = reservationForm.querySelector('[name="reservation-date"]');
    const time = reservationForm.querySelector('[name="time"]');

    // nome: obrigatório, mínimo 3 caracteres
    if (!name.value.trim()) {
      showFieldError("name", "Por favor, informe seu nome.");
      isValid = false;
    } else if (name.value.trim().length < 3) {
      showFieldError("name", "O nome deve ter pelo menos 3 caracteres.");
      isValid = false;
    } else {
      clearFieldError("name");
    }

    // telefone: obrigatório, formato válido
    if (!phone.value.trim()) {
      showFieldError("phone", "Por favor, informe um telefone.");
      isValid = false;
    } else if (!phonePattern.test(phone.value.trim())) {
      showFieldError("phone", "Informe um telefone válido (apenas números, espaços, ( ) + -).");
      isValid = false;
    } else {
      clearFieldError("phone");
    }

    // número de pessoas: obrigatório
    if (!person.value) {
      showFieldError("person", "Selecione o número de pessoas.");
      isValid = false;
    } else {
      clearFieldError("person");
    }

    // data: obrigatória e não pode ser no passado
    if (!date.value) {
      showFieldError("reservation-date", "Selecione uma data.");
      isValid = false;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selectedDate = new Date(date.value + "T00:00:00");

      if (selectedDate < today) {
        showFieldError("reservation-date", "A data não pode ser no passado.");
        isValid = false;
      } else {
        clearFieldError("reservation-date");
      }
    }

    // horário: obrigatório
    if (!time.value) {
      showFieldError("time", "Selecione um horário.");
      isValid = false;
    } else {
      clearFieldError("time");
    }

    return isValid;
  }

  reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const successMsg = reservationForm.querySelector("[data-form-success]");

    if (validateReservationForm()) {
      successMsg.classList.add("show");
      reservationForm.reset();

      window.setTimeout(function () {
        successMsg.classList.remove("show");
      }, 6000);
    } else if (successMsg) {
      successMsg.classList.remove("show");
    }
  });

  // remove o erro assim que a pessoa começa a corrigir o campo
  addEventOnElements(
    reservationForm.querySelectorAll(".input-field"),
    "input",
    function (event) {
      clearFieldError(event.target.name);
    }
  );
}



/**
 * FORM VALIDATION - Newsletter (rodapé)
 */

const newsletterForms = document.querySelectorAll("[data-newsletter-form]");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

addEventOnElements(newsletterForms, "submit", function (event) {
  event.preventDefault();

  const form = event.target;
  const emailField = form.querySelector('[name="email_address"]');
  const errorEl = form.parentElement.querySelector('[data-error-for="newsletter-email"]') || form.querySelector('[data-error-for="newsletter-email"]');

  const showError = function (message) {
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("show");
    }
    emailField.classList.add("is-invalid");
  }

  const clearError = function () {
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("show");
    }
    emailField.classList.remove("is-invalid");
  }

  if (!emailField.value.trim()) {
    showError("Informe seu email.");
    return;
  }

  if (!emailPattern.test(emailField.value.trim())) {
    showError("Informe um email válido.");
    return;
  }

  clearError();
  emailField.value = "";
  emailField.placeholder = "Inscrito com sucesso!";

  window.setTimeout(function () {
    emailField.placeholder = "Seu email";
  }, 4000);
});



/**
 * PARALLAX EFFECT
 */

const parallaxItems = document.querySelectorAll("[data-parallax-item]");

let x, y;

window.addEventListener("mousemove", function (event) {

  x = (event.clientX / window.innerWidth * 10) - 5;
  y = (event.clientY / window.innerHeight * 10) - 5;

  // reverse the number eg. 20 -> -20, -5 -> 5
  x = x - (x * 2);
  y = y - (y * 2);

  for (let i = 0, len = parallaxItems.length; i < len; i++) {
    x = x * Number(parallaxItems[i].dataset.parallaxSpeed);
    y = y * Number(parallaxItems[i].dataset.parallaxSpeed);
    parallaxItems[i].style.transform = `translate3d(${x}px, ${y}px, 0px)`;
  }

});