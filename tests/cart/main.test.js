jest.mock("../../assets/js/cart/ui.js", () => ({
  renderCart: jest.fn(),
}));

describe("initCart()", () => {
  let initCart;
  let renderCart;

  beforeEach(() => {
    jest.resetModules();

    window.astrohallApi = {
      cartApiNonce: "test-nonce",
      cartApiUrl: "/wp-json/wc/store/v1/cart",
    };

    global.fetch = jest.fn();

    document.body.innerHTML = "";

    ({ renderCart } = require("../../assets/js/cart/ui.js"));
    ({ initCart } = require("../../assets/js/cart/main.js"));
    jest.spyOn(console, "error").mockImplementation((...args) => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    delete window.astrohallApi;
  });

  test("no falla si faltan los elementos principales del carrito", () => {
    expect(() => initCart()).not.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });

  test("consulta WooCommerce al inicializar el carrito", async () => {
    document.body.innerHTML = `
      <button id="cart-toggle"></button>
      <aside id="cart-drawer"></aside>
      <div id="cart-overlay"></div>
      <button id="cart-close"></button>
      <div id="cart-items"></div>
    `;

    fetch.mockResolvedValue({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("updated-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledWith(
      "/wp-json/wc/store/v1/cart",
      expect.objectContaining({
        method: "GET",
        credentials: "same-origin",
      }),
    );

    expect(renderCart).toHaveBeenCalled();
  });

  test("abre el carrito al pulsar el botón", async () => {
    document.body.innerHTML = `
      <button id="cart-toggle" aria-expanded="false"></button>
      <aside id="cart-drawer" aria-hidden="true" hidden>
        <button id="cart-close"></button>
      </aside>
      <div id="cart-overlay" hidden></div>
      <button id="cart-continue"></button>
      <div id="cart-items"></div>
    `;

    fetch.mockResolvedValue({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(
      document.getElementById("cart-drawer").classList.contains("is-open"),
    ).toBe(true);

    expect(
      document.getElementById("cart-toggle").getAttribute("aria-expanded"),
    ).toBe("true");

    expect(document.getElementById("cart-drawer").hidden).toBe(false);

    expect(document.getElementById("cart-overlay").hidden).toBe(false);

    expect(document.body.classList.contains("cart-is-open")).toBe(true);
  });

  test("cierra el carrito al pulsar el botón de cerrar", async () => {
    document.body.innerHTML = `
      <button id="cart-toggle" aria-expanded="false"></button>
      <aside id="cart-drawer" aria-hidden="true" hidden>
        <button id="cart-close"></button>
      </aside>
      <div id="cart-overlay" hidden></div>
      <button id="cart-continue"></button>
      <div id="cart-items"></div>
    `;

    fetch.mockResolvedValue({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.getElementById("cart-close").click();

    expect(
      document.getElementById("cart-drawer").classList.contains("is-open"),
    ).toBe(false);

    expect(
      document.getElementById("cart-toggle").getAttribute("aria-expanded"),
    ).toBe("false");

    expect(document.body.classList.contains("cart-is-open")).toBe(false);
  });

  test("añade un producto a WooCommerce mediante POST", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>

    <button
      class="products__add"
      data-product-id="123"
    >
      Añadir al carrito
    </button>
  `;

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          items: [
            {
              key: "product-123",
              id: 123,
              name: "Carta natal",
              quantity: 1,
            },
          ],
          items_count: 1,
          totals: {},
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          items: [
            {
              key: "product-123",
              id: 123,
              name: "Carta natal",
              quantity: 1,
            },
          ],
          items_count: 1,
          totals: {},
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          items: [
            {
              key: "product-123",
              id: 123,
              name: "Carta natal",
              quantity: 1,
            },
          ],
          items_count: 1,
          totals: {},
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".products__add").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledWith(
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          id: 123,
          quantity: 1,
        }),
      }),
    );

    expect(renderCart).toHaveBeenCalled();
  });

  test("aumenta la cantidad de un producto mediante POST", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>

    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(updatedCart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Simular el botón de aumentar cantidad.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="increase">+</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    item.querySelector('[data-action="increase"]').click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
          quantity: 2,
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("disminuye la cantidad de un producto mediante POST", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(updatedCart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Simular el botón de disminuir cantidad.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="decrease">−</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    item.querySelector('[data-action="decrease"]').click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
          quantity: 1,
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("elimina un producto mediante POST", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const updatedCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(updatedCart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Simular el botón de eliminar.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="remove">Eliminar</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    item.querySelector('[data-action="remove"]').click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("elimina un producto sin afectar a los demás", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
        {
          key: "product-456",
          id: 456,
          name: "Revolución solar",
          quantity: 1,
        },
      ],
      items_count: 2,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-456",
          id: 456,
          name: "Revolución solar",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(updatedCart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Simular los dos productos.
    const firstItem = document.createElement("article");
    firstItem.className = "cart-item";
    firstItem.dataset.productKey = "product-123";

    firstItem.innerHTML = `
    <button data-action="remove">Eliminar</button>
  `;

    const secondItem = document.createElement("article");
    secondItem.className = "cart-item";
    secondItem.dataset.productKey = "product-456";

    document.getElementById("cart-items").append(firstItem, secondItem);

    // Eliminar solamente el primer producto.
    firstItem.querySelector('[data-action="remove"]').click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);

    expect(updatedCart.items).toHaveLength(1);
    expect(updatedCart.items[0].key).toBe("product-456");
    expect(updatedCart.items[0].name).toBe("Revolución solar");
  });

  test("elimina el producto al disminuir su cantidad cuando solo queda una unidad", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const updatedCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(updatedCart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="decrease">−</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    item.querySelector('[data-action="decrease"]').click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("vacía el carrito mediante DELETE y vuelve a consultar WooCommerce", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button id="cart-clear">Vaciar carrito</button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const emptyCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.getElementById("cart-clear").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/items",
      expect.objectContaining({
        method: "DELETE",
        credentials: "same-origin",
      }),
    );

    expect(fetch).toHaveBeenNthCalledWith(
      3,
      "/wp-json/wc/store/v1/cart",
      expect.objectContaining({
        method: "GET",
        credentials: "same-origin",
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(emptyCart);

    expect(document.getElementById("cart-clear").disabled).toBe(false);
  });
  test("cierra el carrito al pulsar Escape", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>

    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>

    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button id="cart-clear"></button>
    <div id="cart-items"></div>
  `;

    fetch.mockResolvedValue({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      }),
    );

    expect(
      document.getElementById("cart-drawer").classList.contains("is-open"),
    ).toBe(false);

    expect(
      document.getElementById("cart-drawer").getAttribute("aria-hidden"),
    ).toBe("true");

    expect(
      document.getElementById("cart-toggle").getAttribute("aria-expanded"),
    ).toBe("false");
  });
  test("gestiona un error al consultar WooCommerce", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer"></aside>
    <div id="cart-overlay"></div>
  `;

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch.mockResolvedValue({
      ok: false,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        message: "Error de WooCommerce",
      }),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).toHaveBeenCalledWith(
      "Error al consultar el carrito:",
      expect.any(Error),
    );
  });
  test("gestiona la ausencia de configuración de la API", async () => {
    jest.resetModules();

    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer"></aside>
    <div id="cart-overlay"></div>
  `;

    window.astrohallApi = {
      cartApiNonce: "test-nonce",
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const { initCart } = require("../../assets/js/cart/main.js");

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).not.toHaveBeenCalled();

    expect(consoleError).toHaveBeenCalledWith(
      "Error al consultar el carrito:",
      expect.any(Error),
    );
  });
  test("gestiona un error HTTP 500 de WooCommerce", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer"></aside>
    <div id="cart-overlay"></div>
  `;

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch.mockResolvedValue({
      ok: false,
      status: 500,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        message: "Error interno del servidor",
      }),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).toHaveBeenCalledWith(
      "Error al consultar el carrito:",
      expect.objectContaining({
        message: "Error interno del servidor",
      }),
    );
  });
  test("gestiona un error de conexión con WooCommerce", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer"></aside>
    <div id="cart-overlay"></div>
  `;

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch.mockRejectedValue(new Error("Error de conexión"));

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(consoleError).toHaveBeenCalledWith(
      "Error al consultar el carrito:",
      expect.objectContaining({
        message: "Error de conexión",
      }),
    );
  });
  test("elimina un producto sin afectar a los demás", async () => {
    // Aquí necesitamos el mismo HTML y la estructura de
    // respuestas WooCommerce que utilizamos en los tests
    // de eliminación anteriores.
  });

  test("vacía todos los productos del carrito", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button id="cart-clear">Vaciar carrito</button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
        {
          key: "product-456",
          id: 456,
          name: "Revolución solar",
          quantity: 2,
        },
      ],
      items_count: 3,
      totals: {},
    };

    const emptyCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.getElementById("cart-clear").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/items",
      expect.objectContaining({
        method: "DELETE",
        credentials: "same-origin",
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(emptyCart);

    expect(emptyCart.items).toHaveLength(0);

    expect(document.getElementById("cart-clear").disabled).toBe(false);
  });

  test("evita vaciar el carrito mediante peticiones simultáneas", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer"></aside>
    <div id="cart-overlay"></div>
    <button id="cart-clear">Vaciar carrito</button>
    <div id="cart-items"></div>
  `;

    let resolveDelete;

    const deletePromise = new Promise((resolve) => {
      resolveDelete = resolve;
    });

    const emptyCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      })
      .mockImplementationOnce(() => deletePromise)
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(emptyCart),
      });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const clearButton = document.getElementById("cart-clear");

    clearButton.click();
    clearButton.click();

    expect(clearButton.disabled).toBe(true);

    expect(fetch).toHaveBeenCalledTimes(2);

    resolveDelete({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(emptyCart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);

    expect(clearButton.disabled).toBe(false);
  });

  test("evita aumentar simultáneamente la cantidad de un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    let resolveUpdate;

    const updatePromise = new Promise((resolve) => {
      resolveUpdate = resolve;
    });

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockImplementationOnce(() => updatePromise);

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de aumentar.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="increase">+</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    const increaseButton = item.querySelector('[data-action="increase"]');

    // Primer clic.
    increaseButton.click();

    // Segundo clic mientras la petición sigue pendiente.
    increaseButton.click();

    expect(increaseButton.disabled).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(3);

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
          quantity: 2,
        }),
      }),
    );

    // Resolver la petición.

    resolveUpdate({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);

    // Comprobar que el bloqueo global se ha liberado.
    const anotherIncreaseButton = document.createElement("button");
    anotherIncreaseButton.dataset.action = "increase";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-123";
    anotherItem.appendChild(anotherIncreaseButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    // Simular una nueva operación.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [
          {
            key: "product-123",
            id: 123,
            name: "Carta natal",
            quantity: 3,
          },
        ],
        items_count: 3,
        totals: {},
      }),
    });

    anotherIncreaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
          quantity: 3,
        }),
      }),
    );
  });

  test("evita disminuir simultáneamente la cantidad de un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 3,
        },
      ],
      items_count: 3,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    let resolveUpdate;

    const updatePromise = new Promise((resolve) => {
      resolveUpdate = resolve;
    });

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockImplementationOnce(() => updatePromise);

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de disminuir.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
    <button data-action="decrease">−</button>
  `;

    document.getElementById("cart-items").appendChild(item);

    const decreaseButton = item.querySelector('[data-action="decrease"]');

    // Primer clic.
    decreaseButton.click();

    // Segundo clic mientras la petición sigue pendiente.
    decreaseButton.click();

    expect(decreaseButton.disabled).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(3);

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
          quantity: 2,
        }),
      }),
    );

    // Resolver la petición.
    resolveUpdate({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);

    // Comprobar que el bloqueo global se ha liberado.
    const anotherDecreaseButton = document.createElement("button");
    anotherDecreaseButton.dataset.action = "decrease";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-123";
    anotherItem.appendChild(anotherDecreaseButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    // Simular una nueva operación.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [
          {
            key: "product-123",
            id: 123,
            name: "Carta natal",
            quantity: 1,
          },
        ],
        items_count: 1,
        totals: {},
      }),
    });

    anotherDecreaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
          quantity: 1,
        }),
      }),
    );
  });

  test("evita eliminar simultáneamente un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
        {
          key: "product-456",
          id: 456,
          name: "Revolución solar",
          quantity: 1,
        },
      ],
      items_count: 3,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-456",
          id: 456,
          name: "Revolución solar",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    let resolveRemove;

    const removePromise = new Promise((resolve) => {
      resolveRemove = resolve;
    });

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockImplementationOnce(() => removePromise);

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de eliminar.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
      <button data-action="remove">Eliminar</button>
    `;

    document.getElementById("cart-items").appendChild(item);

    const removeButton = item.querySelector('[data-action="remove"]');

    // Primer clic.
    removeButton.click();

    // Segundo clic mientras la petición sigue pendiente.
    removeButton.click();

    expect(removeButton.disabled).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(3);

    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
        body: JSON.stringify({
          key: "product-123",
        }),
      }),
    );

    // Resolver la petición.
    resolveRemove({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);

    // Comprobar que el bloqueo global se ha liberado.
    const anotherRemoveButton = document.createElement("button");
    anotherRemoveButton.dataset.action = "remove";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-456";
    anotherItem.appendChild(anotherRemoveButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    anotherRemoveButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-456",
        }),
      }),
    );
  });

  test("libera el bloqueo global cuando falla al aumentar la cantidad", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo actualizar el carrito.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de aumentar.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
      <button data-action="increase">+</button>
    `;

    document.getElementById("cart-items").appendChild(item);

    const increaseButton = item.querySelector('[data-action="increase"]');

    // Intentar aumentar la cantidad.
    increaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(consoleError).toHaveBeenCalledWith(
      "Error al modificar el carrito:",
      expect.any(Error),
    );

    // Simular una nueva operación después del error.
    const anotherIncreaseButton = document.createElement("button");
    anotherIncreaseButton.dataset.action = "increase";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-123";
    anotherItem.appendChild(anotherIncreaseButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    anotherIncreaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
          quantity: 2,
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("libera el bloqueo global cuando falla al eliminar un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    const updatedCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo eliminar el producto.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de eliminar.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
      <button data-action="remove">Eliminar</button>
    `;

    document.getElementById("cart-items").appendChild(item);

    const removeButton = item.querySelector('[data-action="remove"]');

    // Intentar eliminar el producto.
    removeButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(consoleError).toHaveBeenCalledWith(
      "Error al modificar el carrito:",
      expect.any(Error),
    );

    // Simular una nueva operación después del error.
    const anotherRemoveButton = document.createElement("button");
    anotherRemoveButton.dataset.action = "remove";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-123";
    anotherItem.appendChild(anotherRemoveButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    anotherRemoveButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/remove-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("libera el bloqueo global cuando falla al disminuir la cantidad", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 3,
        },
      ],
      items_count: 3,
      totals: {},
    };

    const updatedCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 2,
        },
      ],
      items_count: 2,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo actualizar el carrito.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Crear el producto y su botón de disminuir.
    const item = document.createElement("article");
    item.className = "cart-item";
    item.dataset.productKey = "product-123";

    item.innerHTML = `
      <button data-action="decrease">−</button>
    `;

    document.getElementById("cart-items").appendChild(item);

    const decreaseButton = item.querySelector('[data-action="decrease"]');

    // Intentar disminuir la cantidad.
    decreaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(consoleError).toHaveBeenCalledWith(
      "Error al modificar el carrito:",
      expect.any(Error),
    );

    // Simular una nueva operación después del error.
    const anotherDecreaseButton = document.createElement("button");
    anotherDecreaseButton.dataset.action = "decrease";

    const anotherItem = document.createElement("article");
    anotherItem.className = "cart-item";
    anotherItem.dataset.productKey = "product-123";
    anotherItem.appendChild(anotherDecreaseButton);

    document.getElementById("cart-items").appendChild(anotherItem);

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(updatedCart),
    });

    anotherDecreaseButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(fetch).toHaveBeenLastCalledWith(
      "/wp-json/wc/store/v1/cart/update-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          key: "product-123",
          quantity: 2,
        }),
      }),
    );

    expect(renderCart).toHaveBeenLastCalledWith(updatedCart);
  });

  test("reactiva el botón de vaciar el carrito cuando falla la operación", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" aria-hidden="true" hidden>
      <button id="cart-close"></button>
      <button id="cart-clear">Vaciar carrito</button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [
        {
          key: "product-123",
          id: 123,
          name: "Carta natal",
          quantity: 1,
        },
      ],
      items_count: 1,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: {
          get: jest.fn().mockReturnValue("test-nonce"),
        },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo vaciar el carrito.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const clearButton = document.getElementById("cart-clear");

    // Intentar vaciar el carrito.
    clearButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(clearButton.disabled).toBe(false);

    expect(consoleError).toHaveBeenCalledWith(
      "Error al vaciar el carrito:",
      expect.any(Error),
    );

    // Volver a intentarlo después del error.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    clearButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(5);

    expect(fetch).toHaveBeenNthCalledWith(
      4,
      "/wp-json/wc/store/v1/cart/items",
      expect.objectContaining({
        method: "DELETE",
      }),
    );

    expect(fetch).toHaveBeenNthCalledWith(
      5,
      "/wp-json/wc/store/v1/cart",
      expect.objectContaining({
        method: "GET",
      }),
    );

    expect(clearButton.disabled).toBe(false);
  });

  test("evita vaciar el carrito dos veces simultáneamente", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
      <button id="cart-clear">Vaciar carrito</button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const initialCart = {
      items: [{ key: "product-123", quantity: 1 }],
      items_count: 1,
      totals: {},
    };

    let resolveClearRequest;

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(initialCart),
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveClearRequest = resolve;
          }),
      );

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const clearButton = document.getElementById("cart-clear");

    // Primer clic: inicia la petición.
    clearButton.click();

    // Segundo clic mientras la petición sigue pendiente.
    clearButton.click();

    await Promise.resolve();

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(clearButton.disabled).toBe(true);

    // Preparar la respuesta del GET posterior al DELETE.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    // Resolver la primera petición.
    resolveClearRequest({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue({ items: [] }),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(clearButton.disabled).toBe(false);
  });

  test("evita añadir dos veces el mismo producto simultáneamente", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir al carrito
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [{ key: "product-123", id: 123, quantity: 1 }],
      items_count: 1,
      totals: {},
    };

    let resolveAddRequest;

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({ items: [], items_count: 0 }),
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveAddRequest = resolve;
          }),
      )
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    // Primer clic: inicia la petición.
    addButton.click();

    await Promise.resolve();

    expect(addButton.disabled).toBe(true);
    expect(fetch).toHaveBeenCalledTimes(2);

    // Segundo clic mientras la primera petición sigue pendiente.
    addButton.click();

    expect(fetch).toHaveBeenCalledTimes(2);

    // Resolver la petición inicial.
    resolveAddRequest({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(addButton.disabled).toBe(false);

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ id: 123, quantity: 1 }),
      }),
    );
  });

  test("reactiva el botón de añadir producto cuando falla la petición", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir al carrito
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo añadir el producto.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    // Primer intento: debe fallar.
    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(2);
    expect(addButton.disabled).toBe(false);

    expect(consoleError).toHaveBeenCalledWith(
      "Error al añadir el producto:",
      expect.any(Error),
    );

    // Segundo intento: debe poder ejecutarse.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);
    expect(addButton.disabled).toBe(false);
  });

  test("reactiva el botón de añadir producto después de una operación correcta", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir al carrito
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [{ key: "product-123", id: 123, quantity: 1 }],
      items_count: 1,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({
          items: [],
          items_count: 0,
          totals: {},
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(addButton.disabled).toBe(false);

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ id: 123, quantity: 1 }),
      }),
    );

    expect(renderCart).toHaveBeenCalledWith(cart);
  });

  test("envía el ID correcto del producto seleccionado", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>

    <button class="products__add" data-product-id="123">
      Producto A
    </button>

    <button class="products__add" data-product-id="456">
      Producto B
    </button>

    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const buttons = document.querySelectorAll(".products__add");

    buttons[1].click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          id: 456,
          quantity: 1,
        }),
      }),
    );

    expect(buttons[1].disabled).toBe(false);
    expect(buttons[0].disabled).toBe(false);
  });

  test("no añade productos cuando falta el ID del producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>

    <button class="products__add">
      Añadir al carrito
    </button>

    <div id="cart-items"></div>
  `;

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue({
        items: [],
        items_count: 0,
        totals: {},
      }),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Solo debe haberse realizado la petición inicial GET.
    expect(fetch).toHaveBeenCalledTimes(1);

    expect(fetch).toHaveBeenCalledWith(
      "/wp-json/wc/store/v1/cart",
      expect.objectContaining({
        method: "GET",
      }),
    );

    expect(addButton.disabled).toBe(false);
  });

  test("bloquea la adición de otro producto mientras hay una petición pendiente", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>

    <button class="products__add" data-product-id="123">
      Producto A
    </button>

    <button class="products__add" data-product-id="456">
      Producto B
    </button>

    <div id="cart-items"></div>
  `;

    let resolveAddRequest;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            resolveAddRequest = resolve;
          }),
      );

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const buttons = document.querySelectorAll(".products__add");

    // Iniciar la adición del primer producto.
    buttons[0].click();

    await Promise.resolve();

    expect(buttons[0].disabled).toBe(true);
    expect(buttons[1].disabled).toBe(false);
    expect(fetch).toHaveBeenCalledTimes(2);

    // Intentar añadir el segundo producto durante la primera petición.
    buttons[1].click();

    expect(fetch).toHaveBeenCalledTimes(2);

    // Resolver la primera petición.
    resolveAddRequest({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    // Responder a la actualización del carrito al abrirlo.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(3);
    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(false);
  });

  test("permite añadir otro producto después de un error al añadir", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>

    <button class="products__add" data-product-id="123">
      Producto A
    </button>

    <button class="products__add" data-product-id="456">
      Producto B
    </button>

    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    const consoleError = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: false,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({
          message: "No se pudo añadir el producto.",
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const buttons = document.querySelectorAll(".products__add");

    // La primera operación falla.
    buttons[0].click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(buttons[0].disabled).toBe(false);
    expect(buttons[1].disabled).toBe(false);

    expect(consoleError).toHaveBeenCalledWith(
      "Error al añadir el producto:",
      expect.any(Error),
    );

    // Ahora intentamos añadir el segundo producto.
    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    buttons[1].click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);

    expect(fetch).toHaveBeenNthCalledWith(
      3,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ id: 456, quantity: 1 }),
      }),
    );

    expect(buttons[1].disabled).toBe(false);
  });

  test("permite añadir productos después de vaciar el carrito", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
      <button id="cart-clear">Vaciar carrito</button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [{ key: "product-123", id: 123, quantity: 1 }],
      items_count: 1,
      totals: {},
    };

    const emptyCart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(emptyCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(emptyCart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({
          ...emptyCart,
          items: [{ key: "product-123", id: 123, quantity: 1 }],
          items_count: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue({
          ...emptyCart,
          items: [{ key: "product-123", id: 123, quantity: 1 }],
          items_count: 1,
        }),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Abrir el carrito.
    document.getElementById("cart-toggle").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    // Vaciarlo.
    document.getElementById("cart-clear").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(4);

    // Añadir nuevamente el producto.
    const addButton = document.querySelector(".products__add");
    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(6);

    expect(fetch).toHaveBeenNthCalledWith(
      5,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ id: 123, quantity: 1 }),
      }),
    );

    expect(addButton.disabled).toBe(false);
  });

  test("utiliza el nonce actualizado en las siguientes peticiones", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("updated-nonce"),
        },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("updated-nonce"),
        },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue("updated-nonce"),
        },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Nonce: "updated-nonce",
        }),
      }),
    );

    expect(addButton.disabled).toBe(false);
  });

  test("conserva el nonce anterior cuando el servidor no devuelve uno nuevo", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue(null),
        },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue(null),
        },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: {
          get: jest.fn().mockReturnValue(null),
        },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const addButton = document.querySelector(".products__add");

    addButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          Nonce: "test-nonce",
        }),
      }),
    );

    expect(addButton.disabled).toBe(false);
  });

  test("utiliza credenciales same-origin al añadir un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      // 1. GET inicial del carrito
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 2. POST para añadir el producto
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 3. GET del carrito al abrir el drawer
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".products__add").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        method: "POST",
        credentials: "same-origin",
      }),
    );
  });

  test("incluye Content-Type application/json al añadir un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="123">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      // 1. GET inicial
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 2. POST añadir producto
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 3. GET al abrir el drawer
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".products__add").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenNthCalledWith(
      2,
      "/wp-json/wc/store/v1/cart/add-item",
      expect.objectContaining({
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
  });

  test("envía el cuerpo JSON correcto al añadir un producto", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <button class="products__add" data-product-id="789">
      Añadir producto
    </button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      // 1. GET inicial
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 2. POST añadir producto
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      // 3. GET al abrir el drawer
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".products__add").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const requestOptions = fetch.mock.calls[1][1];

    expect(JSON.parse(requestOptions.body)).toEqual({
      id: 789,
      quantity: 1,
    });

    expect(requestOptions.method).toBe("POST");
  });

  test("consulta el carrito utilizando el método GET", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(cart),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(1);

    expect(fetch).toHaveBeenCalledWith(
      "/wp-json/wc/store/v1/cart",
      expect.objectContaining({
        method: "GET",
        credentials: "same-origin",
      }),
    );

    expect(renderCart).toHaveBeenCalledWith(cart);
  });

  test("no inicializa el carrito si faltan elementos esenciales del DOM", () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <div id="cart-overlay"></div>
  `;

    initCart();

    expect(fetch).not.toHaveBeenCalled();
    expect(renderCart).not.toHaveBeenCalled();
  });

  test("no inicializa el carrito si falta el botón de apertura", () => {
    document.body.innerHTML = `
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay"></div>
  `;

    initCart();

    expect(fetch).not.toHaveBeenCalled();
    expect(renderCart).not.toHaveBeenCalled();
  });

  test("no inicializa el carrito si falta la capa de fondo", () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden>
      <button id="cart-close"></button>
    </aside>
  `;

    initCart();

    expect(fetch).not.toHaveBeenCalled();
    expect(renderCart).not.toHaveBeenCalled();
  });

  test("inicializa el carrito aunque falte el botón de cerrar", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle"></button>
    <aside id="cart-drawer" hidden></aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: {
        get: jest.fn().mockReturnValue("test-nonce"),
      },
      json: jest.fn().mockResolvedValue(cart),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(renderCart).toHaveBeenCalledWith(cart);
  });

  test("permite abrir el carrito aunque falte el botón de continuar", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const drawer = document.getElementById("cart-drawer");

    toggle.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(2);
    expect(drawer.classList.contains("is-open")).toBe(true);
    expect(drawer.getAttribute("aria-hidden")).toBe("false");
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
  });

  test("cierra el carrito al hacer clic en el overlay", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");

    // Abrir el carrito.
    toggle.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(drawer.classList.contains("is-open")).toBe(true);

    // Cerrar mediante el overlay.
    overlay.click();

    expect(drawer.classList.contains("is-open")).toBe(false);
    expect(drawer.getAttribute("aria-hidden")).toBe("true");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("cart-is-open")).toBe(false);
  });

  test("cierra el carrito al pulsar Escape", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const drawer = document.getElementById("cart-drawer");

    toggle.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(drawer.classList.contains("is-open")).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      }),
    );

    expect(drawer.classList.contains("is-open")).toBe(false);
    expect(drawer.getAttribute("aria-hidden")).toBe("true");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("cart-is-open")).toBe(false);
  });

  test("cierra el carrito al pulsar Escape", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const drawer = document.getElementById("cart-drawer");

    toggle.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(drawer.classList.contains("is-open")).toBe(true);

    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      }),
    );

    expect(drawer.classList.contains("is-open")).toBe(false);
    expect(drawer.getAttribute("aria-hidden")).toBe("true");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("cart-is-open")).toBe(false);
  });

  test("devuelve el foco al botón de apertura al cerrar el carrito", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      })
      .mockResolvedValueOnce({
        ok: true,
        headers: { get: jest.fn().mockReturnValue("test-nonce") },
        json: jest.fn().mockResolvedValue(cart),
      });

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const overlay = document.getElementById("cart-overlay");

    toggle.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    jest.useFakeTimers();

    overlay.click();

    jest.advanceTimersByTime(400);

    expect(document.activeElement).toBe(toggle);

    jest.useRealTimers();
  });

  test("no modifica el estado del carrito al pulsar Escape cuando está cerrado", async () => {
    document.body.innerHTML = `
    <button id="cart-toggle" aria-expanded="false"></button>
    <aside id="cart-drawer" hidden aria-hidden="true">
      <button id="cart-close"></button>
    </aside>
    <div id="cart-overlay" hidden></div>
    <button id="cart-continue"></button>
    <div id="cart-items"></div>
  `;

    const cart = {
      items: [],
      items_count: 0,
      totals: {},
    };

    fetch.mockResolvedValueOnce({
      ok: true,
      headers: { get: jest.fn().mockReturnValue("test-nonce") },
      json: jest.fn().mockResolvedValue(cart),
    });

    initCart();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const toggle = document.getElementById("cart-toggle");
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");

    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      }),
    );

    expect(drawer.hidden).toBe(true);
    expect(overlay.hidden).toBe(true);
    expect(drawer.classList.contains("is-open")).toBe(false);
    expect(drawer.getAttribute("aria-hidden")).toBe("true");
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.body.classList.contains("cart-is-open")).toBe(false);
  });
});
