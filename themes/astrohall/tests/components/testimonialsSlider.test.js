import { initTestimonialsSlider } from "../../assets/js/components/testimonialsSlider.js";

describe("initTestimonialsSlider()", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <div class="testimonials__orbit">
        <div class="testimonial-card">Testimonio 1</div>
        <div class="testimonial-card">Testimonio 2</div>
        <div class="testimonial-card">Testimonio 3</div>
      </div>
    `;

    window.innerWidth = 1200;

    window.requestAnimationFrame = jest.fn(() => 1);
    window.cancelAnimationFrame = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("no hace nada cuando no existe la órbita", () => {
    document.body.innerHTML = "";

    const result = initTestimonialsSlider();

    expect(result).toBeUndefined();
    expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  });

  test("no hace nada cuando no existen tarjetas", () => {
    document.querySelector(".testimonials__orbit").remove();

    document.body.innerHTML = `
      <div class="testimonials__orbit"></div>
    `;

    const result = initTestimonialsSlider();

    expect(result).toBeUndefined();
    expect(window.requestAnimationFrame).not.toHaveBeenCalled();
  });

  test("inicia la animación cuando existen tarjetas", () => {
    initTestimonialsSlider();

    expect(window.requestAnimationFrame).toHaveBeenCalledTimes(1);
  });

  test("devuelve una función para detener la animación", () => {
    const stopAnimation = initTestimonialsSlider();

    expect(typeof stopAnimation).toBe("function");
  });
  test("posiciona las tarjetas utilizando el radio de escritorio", () => {
    window.innerWidth = 1200;

    initTestimonialsSlider();

    const cards = document.querySelectorAll(".testimonial-card");

    cards.forEach((card) => {
      expect(card.style.transform).toContain("translate3d(");
      expect(card.style.transform).toContain("rotateY(");
      expect(card.style.transform).toContain("scale(1)");
    });

    expect(cards[0].style.transform).toContain("translate3d(");
    expect(cards[0].style.transform).toContain("249.999");
  });
  test("utiliza el radio móvil cuando la pantalla tiene 768px o menos", () => {
    window.innerWidth = 768;

    initTestimonialsSlider();

    const cards = document.querySelectorAll(".testimonial-card");

    expect(cards[0].style.transform).toContain("translate3d(");
    expect(cards[0].style.transform).toContain("119.999");
  });
  test("controla la visibilidad de las tarjetas según su profundidad", () => {
    window.innerWidth = 1200;

    initTestimonialsSlider();

    const cards = document.querySelectorAll(".testimonial-card");

    expect(cards[0].style.opacity).toBe("1");
    expect(cards[1].style.opacity).toBe("0");
    expect(cards[2].style.opacity).toBe("0");
  });
  test("asigna un zIndex según la profundidad de cada tarjeta", () => {
    window.innerWidth = 1200;

    initTestimonialsSlider();

    const cards = document.querySelectorAll(".testimonial-card");

    const zIndexes = [...cards].map((card) => Number(card.style.zIndex));

    expect(zIndexes[0]).toBe(100);
    expect(zIndexes[1]).toBe(25);
    expect(zIndexes[2]).toBe(25);
  });
  test("activa o desactiva los eventos según la profundidad", () => {
    window.innerWidth = 1200;

    initTestimonialsSlider();

    const cards = document.querySelectorAll(".testimonial-card");

    expect(cards[0].style.pointerEvents).toBe("auto");
    expect(cards[1].style.pointerEvents).toBe("none");
    expect(cards[2].style.pointerEvents).toBe("none");
  });
  test("cancela la animación cuando se ejecuta la función de limpieza", () => {
    const stopAnimation = initTestimonialsSlider();

    stopAnimation();

    expect(window.cancelAnimationFrame).toHaveBeenCalledTimes(1);
    expect(window.cancelAnimationFrame).toHaveBeenCalledWith(1);
  });
});
