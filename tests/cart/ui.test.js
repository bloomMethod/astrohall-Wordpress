import { renderCart } from "../../assets/js/cart/ui.js";

describe("renderCart()", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <span id="cart-count"></span>
      <button id="cart-toggle"></button>

      <p id="cart-empty"></p>
      <div id="cart-items"></div>
      <div id="cart-footer"></div>
      <span id="cart-subtotal"></span>
    `;
  });

  test("muestra el estado vacío cuando no hay productos", () => {
    const cart = {
      items_count: 0,
      items: [],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
      },
    };

    renderCart(cart);

    expect(document.getElementById("cart-empty").hidden).toBe(false);
    expect(document.getElementById("cart-items").hidden).toBe(true);
    expect(document.getElementById("cart-footer").hidden).toBe(true);
    expect(document.getElementById("cart-count").hidden).toBe(true);
  });

  test("muestra los productos y el subtotal del carrito", () => {
    const cart = {
      items_count: 2,
      items: [
        {
          key: "product-123",
          name: "Carta natal",
          quantity: 2,
          prices: {
            price: "8000",
          },
          images: [],
        },
      ],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
        total_items: "16000",
      },
    };

    renderCart(cart);

    expect(document.getElementById("cart-count").textContent).toBe("2");
    expect(document.getElementById("cart-items").hidden).toBe(false);
    expect(document.querySelector(".cart-item__name").textContent).toBe(
      "Carta natal",
    );
    expect(
      document.querySelector(".cart-item__quantity span").textContent,
    ).toBe("2");
    expect(document.getElementById("cart-subtotal").textContent).toContain(
      "160,00",
    );
  });

  test("actualiza el contador y el aria-label del carrito", () => {
    renderCart({
      items_count: 3,
      items: [],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
      },
    });

    const count = document.getElementById("cart-count");
    const toggle = document.getElementById("cart-toggle");

    expect(count.textContent).toBe("3");
    expect(count.hidden).toBe(false);
    expect(toggle.getAttribute("aria-label")).toBe(
      "Abrir carrito, 3 artículos",
    );
  });

  test("formatea correctamente el precio del producto", () => {
    renderCart({
      items_count: 1,
      items: [
        {
          key: "product-456",
          name: "Revolución solar",
          quantity: 1,
          prices: { price: "10000" },
          images: [],
        },
      ],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
        total_items: "10000",
      },
    });

    const price = document.querySelector(".cart-item__price");

    expect(price.textContent).toContain("100,00");
  });

  test("muestra la imagen cuando el producto tiene una", () => {
    renderCart({
      items_count: 1,
      items: [
        {
          key: "product-789",
          name: "Carta natal",
          quantity: 1,
          prices: { price: "8000" },
          images: [
            {
              thumbnail: "https://example.com/carta.jpg",
              alt: "Carta natal",
            },
          ],
        },
      ],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
        total_items: "8000",
      },
    });

    const image = document.querySelector(".cart-item__image img");

    expect(image).not.toBeNull();
    expect(image.src).toBe("https://example.com/carta.jpg");
    expect(image.alt).toBe("Carta natal");
    expect(image.loading).toBe("lazy");
  });

  test("no genera una imagen si el producto no tiene ninguna", () => {
    renderCart({
      items_count: 1,
      items: [
        {
          key: "product-999",
          name: "Formación",
          quantity: 1,
          prices: { price: "5000" },
          images: [],
        },
      ],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
        total_items: "5000",
      },
    });

    expect(document.querySelector(".cart-item__image img")).toBeNull();

    expect(document.querySelector(".cart-item__name").textContent).toBe(
      "Formación",
    );
  });

  test("no falla si faltan elementos del DOM", () => {
    document.body.innerHTML = "";

    expect(() =>
      renderCart({
        items_count: 0,
        items: [],
        totals: {},
      }),
    ).not.toThrow();
  });

  test("utiliza el nombre del producto como texto alternativo", () => {
    renderCart({
      items_count: 1,
      items: [
        {
          key: "product-100",
          name: "Astrología avanzada",
          quantity: 1,
          prices: { price: "5000" },
          images: [
            {
              thumbnail: "https://example.com/curso.jpg",
              alt: "",
            },
          ],
        },
      ],
      totals: {
        currency_code: "EUR",
        currency_minor_unit: 2,
        total_items: "5000",
      },
    });

    expect(document.querySelector(".cart-item__image img").alt).toBe(
      "Astrología avanzada",
    );
  });

  test("formatea correctamente una moneda sin decimales", () => {
    renderCart({
      items_count: 1,
      items: [
        {
          key: "product-200",
          name: "Producto de prueba",
          quantity: 1,
          prices: { price: "1500" },
          images: [],
        },
      ],
      totals: {
        currency_code: "JPY",
        currency_minor_unit: 0,
        total_items: "1500",
      },
    });

    expect(document.querySelector(".cart-item__price").textContent).toContain(
      "1500",
    );
  });
  
});
