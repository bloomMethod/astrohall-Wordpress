import { initTestimonialsSlider } from "./components/testimonialsSlider.js";
import { initContactForm } from "./components/contactForm.js";
import { initBookingForm } from "./components/bookingForm.js";
import { initCart } from "./cart/main.js";
import { initNatalChart } from "./components/natalChart.js";

const menuToggle = document.querySelector(".header__menu-toggle");
const headerMenu = document.querySelector("#primary-navigation");

if (menuToggle && headerMenu) {
  const menuLinks = headerMenu.querySelectorAll("a");
  // Cerrar el menú
  function closeMenu() {
    headerMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-active");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }

  // Abrir o cerrar el menú
  function toggleMenu() {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    headerMenu.classList.toggle("is-open", !isOpen);
    menuToggle.classList.toggle("is-active", !isOpen);

    menuToggle.setAttribute("aria-expanded", String(!isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Abrir menú" : "Cerrar menú",
    );
  }

  // Evento del botón hamburguesa
  menuToggle.addEventListener("click", toggleMenu);

  // Cerrar el menú al seleccionar un enlace
  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cerrar el menú pulsando Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
  // Cerrar el menú al cambiar a escritorio
  window.addEventListener("resize", () => {
    if (window.innerWidth > 500) {
      closeMenu();
    }
  });
  // Cerrar el menú al hacer clic fuera
  document.addEventListener("click", (event) => {
    const isMenuOpen = headerMenu.classList.contains("is-open");

    const clickedInsideMenu = headerMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (isMenuOpen && !clickedInsideMenu && !clickedToggle) {
      closeMenu();
    }
  });
}

// ========================================
// CARRUSEL DE SERVICIOS
// ========================================

const servicesGrid = document.querySelector(".services__grid");
const serviceCards = document.querySelectorAll(".services__card");
const prevButton = document.querySelector(".services__arrow--prev");
const nextButton = document.querySelector(".services__arrow--next");
const indicators = document.querySelectorAll(".services__indicator");

if (
  servicesGrid &&
  serviceCards.length &&
  prevButton &&
  nextButton &&
  indicators.length
) {
  let currentIndex = 0;

  function updateCarousel() {
    const gridPosition = servicesGrid.getBoundingClientRect().left;

    serviceCards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - gridPosition,
      );

      if (index === 0 || distance < currentDistance) {
        currentDistance = distance;
        currentIndex = index;
      }
    });

    indicators.forEach((indicator, index) => {
      const isActive = index === currentIndex;

      indicator.classList.toggle("is-active", isActive);

      if (isActive) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
  }

  function goToCard(index) {
    const card = serviceCards[index];

    if (!card) return;

    servicesGrid.scrollTo({
      left: card.offsetLeft - serviceCards[0].offsetLeft,
      behavior: "smooth",
    });
  }

  prevButton.addEventListener("click", () => {
    goToCard(Math.max(0, currentIndex - 1));
  });

  nextButton.addEventListener("click", () => {
    goToCard(Math.min(serviceCards.length - 1, currentIndex + 1));
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      goToCard(index);
    });
  });

  let currentDistance = Infinity;

  servicesGrid.addEventListener("scroll", () => {
    currentDistance = Infinity;
    updateCarousel();
  });

  updateCarousel();
}

// ========================================
// CARRUSEL DE PRODUCTOS
// ========================================

const productsGrid = document.querySelector(".products__grid");
const productCards = document.querySelectorAll(".products__card");
const productsPrevButton = document.querySelector(".products__arrow--prev");
const productsNextButton = document.querySelector(".products__arrow--next");

if (
  productsGrid &&
  productCards.length &&
  productsPrevButton &&
  productsNextButton
) {
  let currentIndex = 0;

  function updateProductsCarousel() {
    const gridPosition = productsGrid.getBoundingClientRect().left;

    let closestDistance = Infinity;

    productCards.forEach((card, index) => {
      const distance = Math.abs(
        card.getBoundingClientRect().left - gridPosition,
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        currentIndex = index;
      }
    });
  }

  function goToProduct(index) {
    // Si no hay desplazamiento horizontal, no hacemos nada.
    if (productsGrid.scrollWidth <= productsGrid.clientWidth) {
      return;
    }

    const card = productCards[index];

    if (!card) return;

    const targetPosition =
      card.getBoundingClientRect().left -
      productsGrid.getBoundingClientRect().left +
      productsGrid.scrollLeft;

    productsGrid.scrollTo({
      left: targetPosition,
      behavior: "smooth",
    });
  }

  productsPrevButton.addEventListener("click", () => {
    goToProduct(Math.max(0, currentIndex - 1));
  });

  productsNextButton.addEventListener("click", () => {
    goToProduct(Math.min(productCards.length - 1, currentIndex + 1));
  });

  productsGrid.addEventListener("scroll", updateProductsCarousel);

  updateProductsCarousel();
}

// ========================================
// SLIDER DE TESTIMONIOS
// ========================================

initTestimonialsSlider();

// MENU STICKY - CENTER - SERVICES

const servicesEyebrow = document.querySelector(".services__eyebrow");
const servicesSentinel = document.querySelector(".services__sentinel");

if (servicesEyebrow && servicesSentinel) {
  const stickyObserver = new IntersectionObserver(
    ([entry]) => {
      servicesEyebrow.classList.toggle("is-stuck", !entry.isIntersecting);
    },
    {
      threshold: 0,
    },
  );

  stickyObserver.observe(servicesSentinel);
}

// MENU STICKY - CENTER - NATAL

const natalEyebrow = document.querySelector(".natal__eyebrow");
const natalSentinel = document.querySelector(".natal__sentinel");

if (natalEyebrow && natalSentinel) {
  const natalObserver = new IntersectionObserver(
    ([entry]) => {
      natalEyebrow.classList.toggle("is-stuck", !entry.isIntersecting);
    },
    {
      threshold: 0,
    },
  );

  natalObserver.observe(natalSentinel);
}

// MENU STICKY - CENTER - PRODUCTS

const productsEyebrow = document.querySelector(".products__eyebrow");
const productsSentinel = document.querySelector(".products__sentinel");

if (productsEyebrow && productsSentinel) {
  const productsObserver = new IntersectionObserver(
    ([entry]) => {
      productsEyebrow.classList.toggle("is-stuck", !entry.isIntersecting);
    },
    {
      threshold: 0,
    },
  );

  productsObserver.observe(productsSentinel);
}

// MENU STICKY - CENTER - CONTACT

const contactEyebrow = document.querySelector(".contact__eyebrow");
const contactSentinel = document.querySelector(".contact__sentinel");

if (contactEyebrow && contactSentinel) {
  const contactObserver = new IntersectionObserver(
    ([entry]) => {
      contactEyebrow.classList.toggle("is-stuck", !entry.isIntersecting);
    },
    {
      threshold: 0,
    },
  );

  contactObserver.observe(contactSentinel);
}

// ========================================
// FORMULARIO DE CONTACTO
// ========================================

initContactForm();

// ========================================
// FORMULARIO DE RESERVAS - CONTACTO
// ========================================

initBookingForm();

//Cart init

initCart();

// ========================================
// FORMULARIO DE CARTA NATAL
// ========================================

initNatalChart();

// ========================================
// WHATSAPP - MENSAJE ANIMADO REPETITIVO
// ========================================

function initWhatsappMessage() {
  const whatsappMessage = document.querySelector(".whatsapp-widget__message");

  if (!whatsappMessage) return;

  const message = whatsappMessage.dataset.message;

  function showMessage() {
    let index = 0;

    whatsappMessage.textContent = "";
    whatsappMessage.classList.add("is-visible");

    function typeMessage() {
      if (index < message.length) {
        whatsappMessage.textContent += message.charAt(index);
        index++;

        setTimeout(typeMessage, 55);
      } else {
        // Esperar 6 segundos y ocultar
        setTimeout(() => {
          whatsappMessage.classList.remove("is-visible");

          // Volver a mostrar después de 15 segundos
          setTimeout(showMessage, 15000);
        }, 6000);
      }
    }

    typeMessage();
  }

  // Primera aparición después de 3 segundos
  setTimeout(showMessage, 3000);
}

initWhatsappMessage();
