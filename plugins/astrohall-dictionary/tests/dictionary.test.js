describe("AstroHall Dictionary - Inicialización", () => {
  beforeEach(() => {
    jest.resetModules();

    if (window.dictionaryInitHandler) {
      document.removeEventListener(
        "DOMContentLoaded",
        window.dictionaryInitHandler,
      );
    }

    const originalAddEventListener = document.addEventListener.bind(document);

    jest
      .spyOn(document, "addEventListener")
      .mockImplementation((type, listener, options) => {
        if (type === "DOMContentLoaded") {
          window.dictionaryInitHandler = listener;
        }

        return originalAddEventListener(type, listener, options);
      });

    document.body.innerHTML = `
      <section
        class="ah-dictionary"
        data-api-url="/wp-json/astrohall-dictionary/v1/"
      >
        <input id="ah-dictionary-search" />
        <select id="ah-dictionary-category"></select>
        <select id="ah-dictionary-level"></select>
        <div class="ah-dictionary__book"></div>
        <div class="ah-dictionary__results"></div>
        <div class="ah-dictionary__pagination"></div>
        <div class="ah-dictionary__detail" hidden></div>
      </section>
    `;

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("carga categorías y conceptos y los muestra correctamente", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [
          {
            id: 1,
            name: "Astrología tradicional",
          },
        ],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "El lugar de regencia de un planeta.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
          total_pages: 1,
          current_page: 1,
          per_page: 200,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(2);

    expect(global.fetch).toHaveBeenNthCalledWith(
      1,
      "/wp-json/astrohall-dictionary/v1/categories",
    );

    expect(global.fetch.mock.calls[1][0]).toContain(
      "/wp-json/astrohall-dictionary/v1/concepts?",
    );

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Domicilio");

    expect(
      document.querySelector(".ah-dictionary__concept-level").textContent,
    ).toBe("Principiante");

    expect(
      document.querySelector(".ah-dictionary__concept-definition").textContent,
    ).toBe("El lugar de regencia de un planeta.");
  });

  test("continúa cargando conceptos cuando falla la carga de categorías", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    global.fetch = jest
      .fn()
      .mockRejectedValueOnce(new Error("Error de categorías"))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(2);

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Domicilio");

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  test("muestra un mensaje cuando falla la carga de conceptos", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: false,
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(
      document.querySelector(".ah-dictionary__results").textContent,
    ).toContain("No se pudieron cargar los conceptos.");

    expect(consoleSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  test("realiza una búsqueda cuando el usuario escribe un término", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "El lugar de regencia de un planeta.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 2,
              title: "Exaltación",
              slug: "exaltacion",
              short_definition: "Una posición de dignidad planetaria.",
              category_name: "Astrología tradicional",
              level: "intermediate",
            },
          ],
          total: 1,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const searchInput = document.querySelector("#ah-dictionary-search");

    searchInput.value = "exaltación";
    searchInput.dispatchEvent(new Event("input"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(3);

    const searchRequest = global.fetch.mock.calls[2][0];

    expect(searchRequest).toContain("search=exaltaci%C3%B3n");

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Exaltación");
  });

  test("filtra conceptos por categoría", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [{ id: 1, name: "Astrología tradicional" }],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 2,
              title: "Exaltación",
              slug: "exaltacion",
              short_definition: "Dignidad planetaria.",
              category_name: "Astrología tradicional",
              level: "intermediate",
            },
          ],
          total: 1,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const categorySelect = document.querySelector("#ah-dictionary-category");

    categorySelect.value = "1";
    categorySelect.dispatchEvent(new Event("change"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(3);

    const categoryRequest = global.fetch.mock.calls[2][0];

    expect(categoryRequest).toContain("category_id=1");

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Exaltación");
  });

  test("filtra conceptos por nivel de conocimiento", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 2,
              title: "Almuten",
              slug: "almuten",
              short_definition: "Planeta con mayor dignidad.",
              category_name: "Astrología tradicional",
              level: "advanced",
            },
          ],
          total: 1,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const levelSelect = document.querySelector("#ah-dictionary-level");

    levelSelect.innerHTML = `
      <option value="">Todos los niveles</option>
      <option value="beginner">Principiante</option>
      <option value="intermediate">Intermedio</option>
      <option value="advanced">Avanzado</option>
      <option value="expert">Experto</option>
    `;

    levelSelect.value = "advanced";
    levelSelect.dispatchEvent(new Event("change"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(3);

    const levelRequest = global.fetch.mock.calls[2][0];

    expect(levelRequest).toContain("level=advanced");

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Almuten");

    expect(
      document.querySelector(".ah-dictionary__concept-level").textContent,
    ).toBe("Avanzado");
  });

  test("abre un concepto y permite volver a la biblioteca", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Domicilio",
          slug: "domicilio",
          definition:
            "Un planeta está en domicilio cuando ocupa su propio signo.",
          content:
            "Es una de las dignidades esenciales de la astrología tradicional.",
          category_name: "Astrología tradicional",
          level: "beginner",
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const readButton = document.querySelector(".ah-dictionary__read-button");

    readButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const detailContainer = document.querySelector(".ah-dictionary__detail");

    expect(global.fetch).toHaveBeenCalledTimes(3);

    expect(global.fetch.mock.calls[2][0]).toContain("/concepts/domicilio");

    expect(detailContainer.hidden).toBe(false);

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-title").textContent,
    ).toBe("Domicilio");

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-definition")
        .textContent,
    ).toContain("su propio signo");

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-content")
        .textContent,
    ).toContain("dignidades esenciales");

    expect(document.querySelector(".ah-dictionary__results").hidden).toBe(true);

    const backButton = detailContainer.querySelector(
      ".ah-dictionary__back-button",
    );

    backButton.click();

    expect(detailContainer.hidden).toBe(true);

    expect(document.querySelector(".ah-dictionary__results").hidden).toBe(
      false,
    );
  });

  test("muestra el detalle de un concepto en una sola página en móvil", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Domicilio",
          slug: "domicilio",
          definition:
            "Un planeta está en domicilio cuando ocupa su propio signo.",
          content:
            "Es una de las dignidades esenciales de la astrología tradicional.",
          category_name: "Astrología tradicional",
          level: "beginner",
        }),
      });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(max-width: 500px)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const readButton = document.querySelector(".ah-dictionary__read-button");

    expect(readButton).not.toBeNull();

    readButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const detailContainer = document.querySelector(".ah-dictionary__detail");

    expect(detailContainer.hidden).toBe(false);

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-title").textContent,
    ).toBe("Domicilio");

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-definition")
        .textContent,
    ).toContain("su propio signo");

    expect(
      detailContainer.querySelector(".ah-dictionary__detail-content")
        .textContent,
    ).toContain("dignidades esenciales");

    expect(
      detailContainer.querySelectorAll(".ah-dictionary__detail-page"),
    ).toHaveLength(1);

    expect(detailContainer.querySelector(".ah-dictionary__results")).toBeNull();

    expect(document.querySelector(".ah-dictionary__results").hidden).toBe(true);
  });

  test("genera la paginación cuando existen varios pliegos", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: Array.from({ length: 8 }, (_, index) => ({
            id: index + 1,
            title: `Concepto ${index + 1}`,
            slug: `concepto-${index + 1}`,
            short_definition: "Definición de prueba.",
            category_name: "Astrología",
            level: "beginner",
          })),
          total: 8,
        }),
      });

    document.querySelector(".ah-dictionary__results").style.height = "200px";

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList?.contains("ah-dictionary__concept")) {
          return {
            width: 300,
            height: 150,
            top: 0,
            left: 0,
            right: 300,
            bottom: 150,
          };
        }

        return {
          width: 1000,
          height: 200,
          top: 0,
          left: 0,
          right: 1000,
          bottom: 200,
        };
      });

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => ({
      height: element.classList?.contains("ah-dictionary__results")
        ? "200px"
        : "0px",
      paddingTop: "0px",
      paddingBottom: "0px",
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const pagination = document.querySelector(".ah-dictionary__pagination");

    expect(pagination.hidden).toBe(false);

    expect(pagination.querySelector("button")).not.toBeNull();

    expect(pagination.textContent).toContain("Pagina 1 de");
  });

  test("permite avanzar a la siguiente página en móvil", async () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(max-width: 500px)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Primera definición.",
              category_name: "Astrología",
              level: "beginner",
            },
            {
              id: 2,
              title: "Exaltación",
              slug: "exaltacion",
              short_definition: "Segunda definición.",
              category_name: "Astrología",
              level: "intermediate",
            },
          ],
          total: 2,
        }),
      });

    document.querySelector(".ah-dictionary__results").style.height = "200px";

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList?.contains("ah-dictionary__concept")) {
          return {
            width: 300,
            height: 150,
            top: 0,
            left: 0,
            right: 300,
            bottom: 150,
          };
        }

        return {
          width: 1000,
          height: 200,
          top: 0,
          left: 0,
          right: 1000,
          bottom: 200,
        };
      });

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => ({
      height: element.classList?.contains("ah-dictionary__results")
        ? "200px"
        : "0px",
      paddingTop: "0px",
      paddingBottom: "0px",
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const nextButton = document.querySelector(
      ".ah-dictionary__spread-arrow--next",
    );

    expect(nextButton).not.toBeNull();

    nextButton.click();

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Exaltación");
  });

  test("gestiona un error cuando no puede cargar el detalle de un concepto", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: false,
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const readButton = document.querySelector(".ah-dictionary__read-button");

    readButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const detailContainer = document.querySelector(".ah-dictionary__detail");

    expect(global.fetch).toHaveBeenCalledTimes(3);

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "No se pudo cargar el concepto.",
      }),
    );

    expect(detailContainer.hidden).toBe(true);

    expect(document.querySelector(".ah-dictionary__results").hidden).toBe(
      false,
    );

    consoleSpy.mockRestore();
  });

  test("avanza de pliego en escritorio y finaliza la animación al recibir animationend", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: Array.from({ length: 8 }, (_, index) => ({
            id: index + 1,
            title: `Concepto ${index + 1}`,
            slug: `concepto-${index + 1}`,
            short_definition: "Definición de prueba.",
            category_name: "Astrología",
            level: "beginner",
          })),
          total: 8,
        }),
      });

    document.querySelector(".ah-dictionary__results").style.height = "200px";

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList?.contains("ah-dictionary__concept")) {
          return {
            width: 300,
            height: 150,
            top: 0,
            left: 0,
            right: 300,
            bottom: 150,
          };
        }

        return {
          width: 1000,
          height: 200,
          top: 0,
          left: 0,
          right: 1000,
          bottom: 200,
        };
      });

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => ({
      height: element.classList?.contains("ah-dictionary__results")
        ? "200px"
        : "0px",
      paddingTop: "0px",
      paddingBottom: "0px",
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const nextButton = document.querySelector(
      ".ah-dictionary__spread-arrow--next",
    );

    expect(nextButton).not.toBeNull();

    nextButton.click();

    const turnSheet = document.querySelector(
      ".ah-dictionary__turn-sheet--next",
    );

    const underPage = document.querySelector(".ah-dictionary__under-page");

    expect(turnSheet).not.toBeNull();
    expect(underPage).not.toBeNull();

    turnSheet.dispatchEvent(new Event("animationend"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(document.querySelector(".ah-dictionary__turn-sheet")).toBeNull();

    expect(document.querySelector(".ah-dictionary__under-page")).toBeNull();

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Concepto 3");

    expect(
      document.querySelector(".ah-dictionary__pagination").textContent,
    ).toContain("Pagina 2 de");
  });

  test("permite retroceder en escritorio y respeta los límites de paginación", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: Array.from({ length: 8 }, (_, index) => ({
            id: index + 1,
            title: `Concepto ${index + 1}`,
            slug: `concepto-${index + 1}`,
            short_definition: "Definición de prueba.",
            category_name: "Astrología",
            level: "beginner",
          })),
          total: 8,
        }),
      });

    document.querySelector(".ah-dictionary__results").style.height = "200px";

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList?.contains("ah-dictionary__concept")) {
          return {
            width: 300,
            height: 150,
            top: 0,
            left: 0,
            right: 300,
            bottom: 150,
          };
        }

        return {
          width: 1000,
          height: 200,
          top: 0,
          left: 0,
          right: 1000,
          bottom: 200,
        };
      });

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => ({
      height: element.classList?.contains("ah-dictionary__results")
        ? "200px"
        : "0px",
      paddingTop: "0px",
      paddingBottom: "0px",
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const pagination = document.querySelector(".ah-dictionary__pagination");

    const previousButton = pagination.querySelector("button:first-child");

    expect(previousButton.disabled).toBe(true);

    async function completePageTurn(button) {
      button.click();

      const turnSheet = document.querySelector(".ah-dictionary__turn-sheet");

      expect(turnSheet).not.toBeNull();

      turnSheet.dispatchEvent(new Event("animationend"));

      await new Promise((resolve) => setTimeout(resolve, 0));
    }

    // Avanzar hasta el último pliego.
    for (let i = 0; i < 3; i++) {
      const nextButton = pagination.querySelector("button:last-child");

      await completePageTurn(nextButton);
    }

    expect(pagination.textContent).toContain("Pagina 4 de 4");

    const nextButton = pagination.querySelector("button:last-child");

    expect(nextButton.disabled).toBe(true);

    expect(
      document.querySelector(".ah-dictionary__spread-arrow--next"),
    ).toBeNull();

    // Retroceder al tercer pliego.
    const backButton = pagination.querySelector("button:first-child");

    await completePageTurn(backButton);

    expect(pagination.textContent).toContain("Pagina 3 de 4");

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Concepto 5");

    expect(pagination.querySelector("button:first-child").disabled).toBe(false);
  });

  test("muestra el indicador de desplazamiento cuando el contenido desborda en móvil", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Domicilio",
          slug: "domicilio",
          definition: "Definición de prueba.",
          content: "Contenido extenso de prueba.",
          category_name: "Astrología tradicional",
          level: "beginner",
        }),
      });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(max-width: 500px)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));

    const originalRAF = window.requestAnimationFrame;

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 800 : 0;
      },
    });

    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 400 : 0;
      },
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const readButton = document.querySelector(".ah-dictionary__read-button");

    readButton.click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const indicator = document.querySelector(
      ".ah-dictionary__scroll-indicator",
    );

    expect(indicator).not.toBeNull();
    expect(indicator.hidden).toBe(false);

    window.requestAnimationFrame = originalRAF;
  });

  test("oculta el indicador cuando el contenido cabe en móvil", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Domicilio",
          slug: "domicilio",
          definition: "Definición breve.",
          content: "Contenido breve.",
          category_name: "Astrología tradicional",
          level: "beginner",
        }),
      });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(max-width: 500px)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 400 : 0;
      },
    });

    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 400 : 0;
      },
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".ah-dictionary__read-button").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const indicator = document.querySelector(
      ".ah-dictionary__scroll-indicator",
    );

    expect(indicator).not.toBeNull();
    expect(indicator.hidden).toBe(true);
  });

  test("desplaza el contenido al pulsar el indicador en móvil", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 1,
          title: "Domicilio",
          slug: "domicilio",
          definition: "Definición de prueba.",
          content: "Contenido extenso de prueba.",
          category_name: "Astrología tradicional",
          level: "beginner",
        }),
      });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(max-width: 500px)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));

    window.requestAnimationFrame = (callback) => {
      callback();
      return 1;
    };

    Object.defineProperty(HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 800 : 0;
      },
    });

    Object.defineProperty(HTMLElement.prototype, "clientHeight", {
      configurable: true,
      get() {
        return this.classList.contains("ah-dictionary__detail") ? 400 : 0;
      },
    });

    const scrollByMock = jest.fn();

    HTMLElement.prototype.scrollBy = scrollByMock;

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    document.querySelector(".ah-dictionary__read-button").click();

    await new Promise((resolve) => setTimeout(resolve, 0));

    const indicator = document.querySelector(
      ".ah-dictionary__scroll-indicator",
    );

    expect(indicator.hidden).toBe(false);

    indicator.click();

    expect(scrollByMock).toHaveBeenCalledWith({
      top: 180,
      behavior: "smooth",
    });
  });

  test("continúa funcionando cuando no existe el selector de categorías", async () => {
    document.querySelector("#ah-dictionary-category").remove();

    global.fetch = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: [
          {
            id: 1,
            title: "Domicilio",
            slug: "domicilio",
            short_definition: "Lugar de regencia.",
            category_name: "Astrología tradicional",
            level: "beginner",
          },
        ],
        total: 1,
      }),
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(global.fetch).toHaveBeenCalledTimes(1);

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Domicilio");
  });

  test("continúa funcionando cuando no existe el contenedor de detalle", async () => {
    document.querySelector(".ah-dictionary__detail").remove();

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [
            {
              id: 1,
              title: "Domicilio",
              slug: "domicilio",
              short_definition: "Lugar de regencia.",
              category_name: "Astrología tradicional",
              level: "beginner",
            },
          ],
          total: 1,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(
      document.querySelector(".ah-dictionary__concept-title").textContent,
    ).toBe("Domicilio");

    expect(document.querySelector(".ah-dictionary__results").hidden).toBe(
      false,
    );
  });

  test("no realiza peticiones cuando falta el contenedor del libro", () => {
    document.querySelector(".ah-dictionary__book").remove();

    global.fetch = jest.fn();

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("no se inicializa cuando no existe el contenedor principal", () => {
    document.body.innerHTML = "";

    global.fetch = jest.fn();

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("no se inicializa cuando falta la URL de la API", () => {
    document.querySelector(".ah-dictionary").removeAttribute("data-api-url");

    global.fetch = jest.fn();

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("evita nuevas peticiones mientras se está ejecutando una animación de página", async () => {
    const concepts = Array.from({ length: 8 }, (_, index) => ({
      id: index + 1,
      title: `Concepto ${index + 1}`,
      slug: `concepto-${index + 1}`,
      short_definition: "Definición de prueba.",
      category_name: "Astrología",
      level: "beginner",
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: concepts,
          total: concepts.length,
        }),
      });

    document.querySelector(".ah-dictionary__results").style.height = "200px";

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList?.contains("ah-dictionary__concept")) {
          return {
            width: 300,
            height: 150,
            top: 0,
            left: 0,
            right: 300,
            bottom: 150,
          };
        }

        return {
          width: 1000,
          height: 200,
          top: 0,
          left: 0,
          right: 1000,
          bottom: 200,
        };
      });

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => ({
      height: element.classList?.contains("ah-dictionary__results")
        ? "200px"
        : "0px",
      paddingTop: "0px",
      paddingBottom: "0px",
    }));

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const nextButton = document.querySelector(
      ".ah-dictionary__spread-arrow--next",
    );

    expect(nextButton).not.toBeNull();

    nextButton.click();

    const turnSheet = document.querySelector(
      ".ah-dictionary__turn-sheet--next",
    );

    expect(turnSheet).not.toBeNull();

    const fetchCallsBeforeSearch = global.fetch.mock.calls.length;

    const searchInput = document.querySelector("#ah-dictionary-search");

    searchInput.value = "Domicilio";
    searchInput.dispatchEvent(new Event("input"));

    expect(global.fetch).toHaveBeenCalledTimes(fetchCallsBeforeSearch);

    turnSheet.dispatchEvent(new Event("animationend"));

    await new Promise((resolve) => setTimeout(resolve, 0));
  });

  test("respeta la preferencia del usuario por reducir las animaciones", async () => {
    const dictionary = document.querySelector(".ah-dictionary");
    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.className = "ah-dictionary__cover";

    book.appendChild(cover);

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [],
          total: 0,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(window.matchMedia).toHaveBeenCalledWith(
      "(prefers-reduced-motion: reduce)",
    );

    expect(book.classList.contains("is-open")).toBe(true);
    expect(dictionary.classList.contains("is-open")).toBe(true);

    expect(dictionary.querySelector(".ah-dictionary__cover")).toBeNull();
  });

  test("abre la portada cuando el libro entra en el viewport", async () => {
    jest.useFakeTimers();

    const dictionary = document.querySelector(".ah-dictionary");
    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.className = "ah-dictionary__cover";

    book.appendChild(cover);

    let observerCallback;

    const observe = jest.fn();
    const disconnect = jest.fn();

    const originalIntersectionObserver = window.IntersectionObserver;

    window.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe,
        disconnect,
      };
    });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: [],
          total: 0,
        }),
      });

    try {
      require("../assets/js/dictionary.js");

      document.dispatchEvent(new Event("DOMContentLoaded"));

      expect(observe).toHaveBeenCalledWith(book);

      observerCallback([
        {
          isIntersecting: true,
          intersectionRatio: 0.6,
        },
      ]);

      jest.advanceTimersByTime(3499);

      expect(cover.classList.contains("is-opening")).toBe(false);

      jest.advanceTimersByTime(1);

      expect(cover.classList.contains("is-opening")).toBe(true);
      expect(disconnect).toHaveBeenCalledTimes(1);

      const transitionEvent = new Event("transitionend");

      Object.defineProperty(transitionEvent, "propertyName", {
        value: "transform",
      });

      cover.dispatchEvent(transitionEvent);

      expect(book.classList.contains("is-open")).toBe(true);
      expect(dictionary.classList.contains("is-open")).toBe(true);
      expect(dictionary.querySelector(".ah-dictionary__cover")).toBeNull();
    } finally {
      jest.clearAllTimers();
      jest.useRealTimers();

      window.IntersectionObserver = originalIntersectionObserver;
    }
  });

  test("abre el libro mediante el temporizador de respaldo", () => {
    jest.useFakeTimers();

    const dictionary = document.querySelector(".ah-dictionary");
    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.className = "ah-dictionary__cover";

    book.appendChild(cover);

    let observerCallback;

    const observe = jest.fn();
    const disconnect = jest.fn();

    const originalIntersectionObserver = window.IntersectionObserver;

    window.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe,
        disconnect,
      };
    });

    window.matchMedia = jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    }));

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    try {
      require("../assets/js/dictionary.js");

      document.dispatchEvent(new Event("DOMContentLoaded"));

      observerCallback([
        {
          isIntersecting: true,
          intersectionRatio: 0.6,
        },
      ]);

      // Iniciar la apertura.
      jest.advanceTimersByTime(3500);

      expect(cover.classList.contains("is-opening")).toBe(true);
      expect(book.classList.contains("is-open")).toBe(false);

      // Todavía no debe finalizar la apertura.
      jest.advanceTimersByTime(899);

      expect(cover.isConnected).toBe(true);

      // El temporizador de respaldo completa la apertura.
      jest.advanceTimersByTime(1);

      expect(book.classList.contains("is-open")).toBe(true);
      expect(dictionary.classList.contains("is-open")).toBe(true);
      expect(dictionary.querySelector(".ah-dictionary__cover")).toBeNull();

      expect(disconnect).toHaveBeenCalledTimes(1);
    } finally {
      jest.clearAllTimers();
      jest.useRealTimers();

      window.IntersectionObserver = originalIntersectionObserver;
    }
  });

  test("cancela la apertura de la portada si el libro deja de estar visible", () => {
    jest.useFakeTimers();

    let observerCallback;
    const disconnect = jest.fn();

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect,
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    // El libro entra en el área visible.
    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    // Avanzamos parcialmente el temporizador.
    jest.advanceTimersByTime(2000);

    // El libro deja de estar visible antes de iniciar la animación.
    observerCallback([
      {
        isIntersecting: false,
        intersectionRatio: 0,
      },
    ]);

    // Superamos el tiempo original de apertura.
    jest.advanceTimersByTime(4000);

    expect(cover.classList.contains("is-opening")).toBe(false);
    expect(book.classList.contains("is-open")).toBe(false);
    expect(cover.isConnected).toBe(true);
    expect(disconnect).not.toHaveBeenCalled();

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("reinicia el temporizador cuando el libro vuelve a estar visible", () => {
    jest.useFakeTimers();

    let observerCallback;

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    // Primera entrada en pantalla.
    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    jest.advanceTimersByTime(2000);

    // Sale de pantalla: se cancela el primer temporizador.
    observerCallback([
      {
        isIntersecting: false,
        intersectionRatio: 0,
      },
    ]);

    jest.advanceTimersByTime(2000);

    // Vuelve a entrar en pantalla.
    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    // Todavía no deben haber transcurrido los 3,5 segundos.
    jest.advanceTimersByTime(3499);

    expect(cover.classList.contains("is-opening")).toBe(false);

    // Al completar los 3,5 segundos, comienza la apertura.
    jest.advanceTimersByTime(1);

    expect(cover.classList.contains("is-opening")).toBe(true);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("ignora eventos transitionend que no corresponden a transform", () => {
    jest.useFakeTimers();

    let observerCallback;

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    jest.advanceTimersByTime(3500);

    expect(cover.classList.contains("is-opening")).toBe(true);

    // Evento de transición de otra propiedad.
    const wrongTransition = new Event("transitionend");
    Object.defineProperty(wrongTransition, "propertyName", {
      value: "opacity",
    });

    cover.dispatchEvent(wrongTransition);

    // La apertura todavía no debe considerarse terminada.
    expect(cover.isConnected).toBe(true);
    expect(book.classList.contains("is-open")).toBe(false);

    // Evento correspondiente a transform.
    const correctTransition = new Event("transitionend");
    Object.defineProperty(correctTransition, "propertyName", {
      value: "transform",
    });

    cover.dispatchEvent(correctTransition);

    expect(cover.isConnected).toBe(false);
    expect(book.classList.contains("is-open")).toBe(true);
    expect(
      document.querySelector(".ah-dictionary").classList.contains("is-open"),
    ).toBe(true);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("ignora eventos transitionend que proceden de elementos hijos", () => {
    jest.useFakeTimers();

    let observerCallback;

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");

    const child = document.createElement("span");
    cover.appendChild(child);
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    jest.advanceTimersByTime(3500);

    expect(cover.classList.contains("is-opening")).toBe(true);

    // El evento se origina en el elemento hijo y se propaga.
    const childTransition = new Event("transitionend", {
      bubbles: true,
    });

    Object.defineProperty(childTransition, "propertyName", {
      value: "transform",
    });

    child.dispatchEvent(childTransition);

    // La portada debe permanecer abierta al proceso de animación.
    expect(cover.isConnected).toBe(true);
    expect(book.classList.contains("is-open")).toBe(false);

    // El evento correcto se origina en la propia portada.
    const coverTransition = new Event("transitionend");

    Object.defineProperty(coverTransition, "propertyName", {
      value: "transform",
    });

    cover.dispatchEvent(coverTransition);

    expect(cover.isConnected).toBe(false);
    expect(book.classList.contains("is-open")).toBe(true);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("no inicia la apertura si la visibilidad es inferior al 60 %", () => {
    jest.useFakeTimers();

    let observerCallback;

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    // El libro solo tiene un 59 % de visibilidad.
    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.59,
      },
    ]);

    jest.advanceTimersByTime(4000);

    expect(cover.classList.contains("is-opening")).toBe(false);
    expect(book.classList.contains("is-open")).toBe(false);
    expect(cover.isConnected).toBe(true);

    // Al alcanzar exactamente el 60 %, debe iniciar el temporizador.
    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    jest.advanceTimersByTime(3500);

    expect(cover.classList.contains("is-opening")).toBe(true);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("cancela el temporizador de seguridad después de finalizar la transición", () => {
    jest.useFakeTimers();

    let observerCallback;

    global.IntersectionObserver = jest.fn((callback) => {
      observerCallback = callback;

      return {
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    window.matchMedia = jest.fn().mockReturnValue({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });

    const book = document.querySelector(".ah-dictionary__book");

    const cover = document.createElement("div");
    cover.classList.add("ah-dictionary__cover");
    book.appendChild(cover);

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => [],
    });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    observerCallback([
      {
        isIntersecting: true,
        intersectionRatio: 0.6,
      },
    ]);

    jest.advanceTimersByTime(3500);

    expect(cover.classList.contains("is-opening")).toBe(true);

    // La transición termina antes del temporizador de seguridad.
    const transition = new Event("transitionend");

    Object.defineProperty(transition, "propertyName", {
      value: "transform",
    });

    cover.dispatchEvent(transition);

    expect(cover.isConnected).toBe(false);
    expect(book.classList.contains("is-open")).toBe(true);

    // Superamos el tiempo del temporizador de seguridad.
    jest.advanceTimersByTime(1000);

    // El estado debe permanecer estable.
    expect(cover.isConnected).toBe(false);
    expect(book.classList.contains("is-open")).toBe(true);
    expect(
      document.querySelector(".ah-dictionary").classList.contains("is-open"),
    ).toBe(true);

    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("permite avanzar y retroceder mediante la paginación en móvil", async () => {
    window.matchMedia = jest.fn((query) => ({
      matches: query === "(max-width: 500px)",
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList.contains("ah-dictionary__concept")) {
          return {
            width: 200,
            height: 100,
            top: 0,
            left: 0,
            right: 200,
            bottom: 100,
          };
        }

        return {
          width: 400,
          height: 560,
          top: 0,
          left: 0,
          right: 400,
          bottom: 560,
        };
      });

    const originalGetComputedStyle = window.getComputedStyle.bind(window);

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => {
      if (element.classList?.contains("ah-dictionary__results")) {
        return {
          height: "150px",
          paddingTop: "0px",
          paddingBottom: "0px",
        };
      }

      if (element.classList?.contains("ah-dictionary__page")) {
        return {
          height: "auto",
          paddingTop: "0px",
          paddingBottom: "0px",
        };
      }

      return originalGetComputedStyle(element);
    });

    const concepts = Array.from({ length: 4 }, (_, index) => ({
      id: index + 1,
      title: `Concepto ${index + 1}`,
      slug: `concepto-${index + 1}`,
      short_definition: `Definición ${index + 1}`,
      category_name: "Astrología",
      level: "beginner",
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: concepts,
          total: concepts.length,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const pagination = document.querySelector(".ah-dictionary__pagination");

    expect(pagination).not.toBeNull();

    const nextButton = pagination.querySelector("button:last-child");

    expect(nextButton).not.toBeNull();
    expect(nextButton.textContent).toBe("Siguiente");
    expect(nextButton.disabled).toBe(false);

    nextButton.click();

    expect(pagination.textContent).toContain("Pagina 2 de 4");

    const previousButton = pagination.querySelector("button:first-child");

    expect(previousButton).not.toBeNull();
    expect(previousButton.textContent).toBe("Anterior");
    expect(previousButton.disabled).toBe(false);

    previousButton.click();

    expect(pagination.textContent).toContain("Pagina 1 de 4");
    expect(pagination.querySelector("button:first-child").disabled).toBe(true);
  });

  test("permite avanzar y retroceder mediante las flechas del libro en móvil", async () => {
    window.matchMedia = jest.fn((query) => ({
      matches: query === "(max-width: 500px)",
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }));

    jest
      .spyOn(HTMLElement.prototype, "getBoundingClientRect")
      .mockImplementation(function () {
        if (this.classList.contains("ah-dictionary__concept")) {
          return {
            width: 200,
            height: 100,
            top: 0,
            left: 0,
            right: 200,
            bottom: 100,
          };
        }

        return {
          width: 400,
          height: 560,
          top: 0,
          left: 0,
          right: 400,
          bottom: 560,
        };
      });

    const originalGetComputedStyle = window.getComputedStyle.bind(window);

    jest.spyOn(window, "getComputedStyle").mockImplementation((element) => {
      if (element.classList?.contains("ah-dictionary__results")) {
        return {
          height: "150px",
          paddingTop: "0px",
          paddingBottom: "0px",
        };
      }

      if (element.classList?.contains("ah-dictionary__page")) {
        return {
          height: "auto",
          paddingTop: "0px",
          paddingBottom: "0px",
        };
      }

      return originalGetComputedStyle(element);
    });

    const concepts = Array.from({ length: 2 }, (_, index) => ({
      id: index + 1,
      title: `Concepto ${index + 1}`,
      slug: `concepto-${index + 1}`,
      short_definition: `Definición ${index + 1}`,
      category_name: "Astrología",
      level: "beginner",
    }));

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: concepts,
          total: concepts.length,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const results = document.querySelector(".ah-dictionary__results");

    expect(results).not.toBeNull();

    let nextArrow = results.querySelector(".ah-dictionary__spread-arrow--next");

    expect(nextArrow).not.toBeNull();

    expect(
      results.querySelector(".ah-dictionary__spread-arrow--previous"),
    ).toBeNull();

    nextArrow.click();

    expect(results.textContent).toContain("Concepto 2");

    let previousArrow = results.querySelector(
      ".ah-dictionary__spread-arrow--previous",
    );

    expect(previousArrow).not.toBeNull();

    expect(
      results.querySelector(".ah-dictionary__spread-arrow--next"),
    ).toBeNull();

    previousArrow.click();

    expect(results.textContent).toContain("Concepto 1");

    expect(
      results.querySelector(".ah-dictionary__spread-arrow--next"),
    ).not.toBeNull();

    expect(
      results.querySelector(".ah-dictionary__spread-arrow--previous"),
    ).toBeNull();
  });

  test("traduce correctamente los niveles de conocimiento y conserva los desconocidos", async () => {
    const concepts = [
      {
        id: 1,
        title: "Concepto principiante",
        slug: "concepto-principiante",
        short_definition: "Definición principiante",
        category_name: "Astrología",
        level: "beginner",
      },
      {
        id: 2,
        title: "Concepto intermedio",
        slug: "concepto-intermedio",
        short_definition: "Definición intermedia",
        category_name: "Astrología",
        level: "intermediate",
      },
      {
        id: 3,
        title: "Concepto avanzado",
        slug: "concepto-avanzado",
        short_definition: "Definición avanzada",
        category_name: "Astrología",
        level: "advanced",
      },
      {
        id: 4,
        title: "Concepto experto",
        slug: "concepto-experto",
        short_definition: "Definición experta",
        category_name: "Astrología",
        level: "expert",
      },
      {
        id: 5,
        title: "Concepto desconocido",
        slug: "concepto-desconocido",
        short_definition: "Definición desconocida",
        category_name: "Astrología",
        level: "mythic",
      },
    ];

    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => [],
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          results: concepts,
          total: concepts.length,
        }),
      });

    require("../assets/js/dictionary.js");

    document.dispatchEvent(new Event("DOMContentLoaded"));

    await new Promise((resolve) => setTimeout(resolve, 0));

    const levels = document.querySelectorAll(".ah-dictionary__concept-level");

    expect(levels).toHaveLength(5);

    expect(levels[0].textContent).toBe("Principiante");
    expect(levels[1].textContent).toBe("Intermedio");
    expect(levels[2].textContent).toBe("Avanzado");
    expect(levels[3].textContent).toBe("Experto");
    expect(levels[4].textContent).toBe("mythic");
  });

  test("muestra los campos opcionales vacíos cuando faltan datos del concepto", async () => {
  const concepts = [
    {
      id: 1,
      title: "Concepto incompleto",
      slug: "concepto-incompleto",
      short_definition: "",
      category_name: "",
      level: "",
    },
  ];

  global.fetch = jest
    .fn()
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        results: concepts,
        total: concepts.length,
      }),
    });

  require("../assets/js/dictionary.js");

  document.dispatchEvent(new Event("DOMContentLoaded"));

  await new Promise((resolve) => setTimeout(resolve, 0));

  const concept = document.querySelector(".ah-dictionary__concept");

  expect(concept).not.toBeNull();

  expect(
    concept.querySelector(".ah-dictionary__concept-title").textContent,
  ).toBe("Concepto incompleto");

  expect(
    concept.querySelector(".ah-dictionary__concept-definition").textContent,
  ).toBe("");

  expect(
    concept.querySelector(".ah-dictionary__concept-category").textContent,
  ).toBe("");

  expect(
    concept.querySelector(".ah-dictionary__concept-level").textContent,
  ).toBe("");

  expect(
    concept.querySelector(".ah-dictionary__read-button").textContent,
  ).toBe("Leer concepto");
});
});
