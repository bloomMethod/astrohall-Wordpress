import {
  renderNatalChart,
  initNatalChart,
} from "../../assets/js/components/natalChart.js";

describe("renderNatalChart()", () => {
  test("devuelve un contenedor vacío si no recibe una carta válida", () => {
    const result = renderNatalChart(null, {});

    expect(result).toBeInstanceOf(HTMLDivElement);
    expect(result.classList.contains("natal__chart")).toBe(true);
    expect(result.children.length).toBe(0);
  });
  test("renderiza el título y los datos de nacimiento", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    expect(result.querySelector(".natal__chart-title").textContent).toBe(
      "Tu carta natal",
    );

    expect(result.querySelector(".natal__chart-subtitle").textContent).toBe(
      "1995-05-20 · 14:30 · Paris, France",
    );
  });
  test("renderiza el contenedor de la rueda zodiacal", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const wheelContainer = result.querySelector(".natal__wheel-container");

    expect(wheelContainer).not.toBeNull();
    expect(wheelContainer.children.length).toBe(1);
  });
  test("renderiza los cuatro tipos de aspectos en la leyenda", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const legend = result.querySelector(".natal__aspect-legend");
    const items = legend.querySelectorAll(".natal__aspect-item");

    expect(items).toHaveLength(4);

    expect(legend.textContent).toContain("Trígono");
    expect(legend.textContent).toContain("Cuadratura");
    expect(legend.textContent).toContain("Sextil");
    expect(legend.textContent).toContain("Oposición");
  });
  test("renderiza correctamente el Sol, la Luna y el Ascendente", () => {
    const chart = {
      planets: [
        { name: "Sun", sign: "Taurus" },
        { name: "Moon", sign: "Pisces" },
      ],
      angles: {
        ascendant: { sign: "Leo" },
      },
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const cards = result.querySelectorAll(".natal__summary-card");

    expect(cards).toHaveLength(3);

    expect(result.querySelector(".natal__summary").textContent).toContain(
      "Tauro",
    );

    expect(result.querySelector(".natal__summary").textContent).toContain(
      "Piscis",
    );

    expect(result.querySelector(".natal__summary").textContent).toContain(
      "Leo",
    );
  });
  test("muestra No disponible cuando faltan los signos principales", () => {
    const chart = {
      planets: [],
      angles: {},
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const cards = result.querySelectorAll(".natal__summary-card");

    expect(cards).toHaveLength(3);

    cards.forEach((card) => {
      expect(card.textContent).toContain("No disponible");
    });
  });
  test("traduce correctamente los nombres de los planetas", () => {
    const chart = {
      planets: [
        { name: "Sun", sign: "Aries", degreeInSign: 10, house: 1 },
        { name: "Moon", sign: "Taurus", degreeInSign: 20, house: 2 },
        { name: "Mercury", sign: "Gemini", degreeInSign: 15, house: 3 },
        { name: "Venus", sign: "Cancer", degreeInSign: 5, house: 4 },
        { name: "Mars", sign: "Leo", degreeInSign: 12, house: 5 },
      ],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const planets = result.querySelectorAll(".natal__planet-item");

    expect(planets).toHaveLength(5);

    expect(result.textContent).toContain("Sol");
    expect(result.textContent).toContain("Luna");
    expect(result.textContent).toContain("Mercurio");
    expect(result.textContent).toContain("Venus");
    expect(result.textContent).toContain("Marte");
  });
  test("formatea correctamente los grados y las casas planetarias", () => {
    const chart = {
      planets: [
        { name: "Sun", sign: "Aries", degreeInSign: 10.5, house: 1 },
        { name: "Moon", sign: "Taurus", degreeInSign: 20.25, house: 2 },
        { name: "Mars", sign: "Leo", degreeInSign: 15.999, house: null },
      ],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const planets = result.querySelectorAll(".natal__planet-item");

    expect(planets).toHaveLength(3);

    expect(planets[0].textContent).toContain("10° 30′");
    expect(planets[0].textContent).toContain("Casa 1");

    expect(planets[1].textContent).toContain("20° 15′");
    expect(planets[1].textContent).toContain("Casa 2");

    expect(planets[2].textContent).toContain("16° 00′");
    expect(planets[2].textContent).toContain("Casa —");
  });
  test("muestra correctamente si un planeta está retrógrado o directo", () => {
    const chart = {
      planets: [
        {
          name: "Mercury",
          sign: "Gemini",
          degreeInSign: 10,
          house: 3,
          retrograde: true,
        },
        {
          name: "Venus",
          sign: "Cancer",
          degreeInSign: 15,
          house: 4,
          retrograde: false,
        },
      ],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const planets = result.querySelectorAll(".natal__planet-item");

    expect(planets).toHaveLength(2);
    expect(planets[0].textContent).toContain("Retrógrado");
    expect(planets[1].textContent).toContain("Directo");
  });
  test("renderiza correctamente las casas astrológicas", () => {
    const chart = {
      planets: [],
      houses: [
        { number: 1, sign: "Aries", cusp: 0 },
        { number: 2, sign: "Taurus", cusp: 30 },
        { number: 3, sign: "Gemini", cusp: 60 },
        { number: 4, sign: "Cancer", cusp: 90 },
        { number: 5, sign: "Leo", cusp: 120 },
        { number: 6, sign: "Virgo", cusp: 150 },
        { number: 7, sign: "Libra", cusp: 180 },
        { number: 8, sign: "Scorpio", cusp: 210 },
        { number: 9, sign: "Sagittarius", cusp: 240 },
        { number: 10, sign: "Capricorn", cusp: 270 },
        { number: 11, sign: "Aquarius", cusp: 300 },
        { number: 12, sign: "Pisces", cusp: 330 },
      ],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const houses = result.querySelectorAll(".natal__house-item");

    expect(houses).toHaveLength(12);

    expect(houses[0].textContent).toContain("Casa 1");
    expect(houses[0].textContent).toContain("Aries");
    expect(houses[0].textContent).toContain("Longitud: 0.00°");

    expect(houses[11].textContent).toContain("Casa 12");
    expect(houses[11].textContent).toContain("Piscis");
    expect(houses[11].textContent).toContain("Longitud: 330.00°");
  });
  test("muestra un mensaje cuando una casa no tiene longitud disponible", () => {
    const chart = {
      planets: [],
      houses: [{ number: 1, sign: "Aries", cusp: null }],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const house = result.querySelector(".natal__house-item");

    expect(house).not.toBeNull();
    expect(house.textContent).toContain("Casa 1");
    expect(house.textContent).toContain("Longitud no disponible");
  });
  test("traduce correctamente los aspectos astrológicos", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [
        {
          planet1: "Sun",
          planet2: "Moon",
          aspect: "trine",
          orb: 2.5,
          phase: "applying",
        },
        {
          planet1: "Venus",
          planet2: "Mars",
          aspect: "square",
          orb: 1.2,
          phase: "separating",
        },
      ],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);
    const aspects = result.querySelectorAll(
      ".natal__aspects-list .natal__aspect-item",
    );

    expect(aspects).toHaveLength(2);
    expect(aspects[0].textContent).toContain("Sol");
    expect(aspects[0].textContent).toContain("Luna");
    expect(aspects[0].textContent).toContain("Trígono");
    expect(aspects[0].textContent).toContain("2.50°");
    expect(aspects[0].textContent).toContain("Aplicativo");

    expect(aspects[1].textContent).toContain("Venus");
    expect(aspects[1].textContent).toContain("Marte");
    expect(aspects[1].textContent).toContain("Cuadratura");
    expect(aspects[1].textContent).toContain("1.20°");
    expect(aspects[1].textContent).toContain("Separativo");
  });
  test("muestra valores alternativos cuando faltan datos de un aspecto", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [
        {
          planet1: "Sun",
          planet2: "Moon",
          aspect: "conjunction",
          orb: null,
          phase: null,
        },
      ],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const aspect = result.querySelector(
      ".natal__aspects-list .natal__aspect-item",
    );

    expect(aspect).not.toBeNull();
    expect(aspect.textContent).toContain("Conjunción");
    expect(aspect.textContent).toContain("Orbe no disponible");
    expect(aspect.textContent).toContain("Fase no disponible");
  });
  test("renderiza correctamente los cuatro elementos y sus porcentajes", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
      elements: {
        Fire: 2,
        Earth: 3,
        Air: 4,
        Water: 1,
      },
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const elements = result.querySelectorAll(
      ".natal__balance-group:first-child .natal__balance-item",
    );

    expect(elements).toHaveLength(4);

    expect(elements[0].textContent).toContain("Fuego");
    expect(elements[1].textContent).toContain("Tierra");
    expect(elements[2].textContent).toContain("Aire");
    expect(elements[3].textContent).toContain("Agua");

    expect(elements[0].querySelector(".natal__balance-fill").style.width).toBe(
      "20%",
    );

    expect(elements[1].querySelector(".natal__balance-fill").style.width).toBe(
      "30%",
    );

    expect(elements[2].querySelector(".natal__balance-fill").style.width).toBe(
      "40%",
    );

    expect(elements[3].querySelector(".natal__balance-fill").style.width).toBe(
      "10%",
    );
  });
  test("renderiza correctamente las tres modalidades y sus porcentajes", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
      qualities: {
        Cardinal: 4,
        Fixed: 3,
        Mutable: 3,
      },
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const groups = result.querySelectorAll(".natal__balance-group");
    const qualities = groups[1].querySelectorAll(".natal__balance-item");

    expect(qualities).toHaveLength(3);

    expect(qualities[0].textContent).toContain("Cardinal");
    expect(qualities[1].textContent).toContain("Fija");
    expect(qualities[2].textContent).toContain("Mutable");

    expect(qualities[0].querySelector(".natal__balance-fill").style.width).toBe(
      "40%",
    );

    expect(qualities[1].querySelector(".natal__balance-fill").style.width).toBe(
      "30%",
    );

    expect(qualities[2].querySelector(".natal__balance-fill").style.width).toBe(
      "30%",
    );
  });
  test("muestra correctamente la atribución a CosmyDay", () => {
    const chart = {
      planets: [],
      houses: [],
      aspects: [],
    };

    const received = {
      date: "1995-05-20",
      time: "14:30",
      place: "Paris, France",
    };

    const result = renderNatalChart(chart, received);

    const attribution = result.querySelector(".natal__attribution");
    const link = attribution.querySelector("a");

    expect(attribution).not.toBeNull();
    expect(attribution.textContent).toContain(
      "Cálculos astrológicos realizados con el apoyo de",
    );

    expect(link.textContent).toBe("CosmyDay");
    expect(link.href).toBe("https://cosmyday.com/");
    expect(link.target).toBe("_blank");
    expect(link.rel).toBe("noopener noreferrer");
  });
  describe("initNatalChart()", () => {
    beforeEach(() => {
      document.body.innerHTML = "";
      global.fetch = jest.fn();
    });

    test("no produce errores cuando faltan los elementos del formulario", () => {
      expect(() => initNatalChart()).not.toThrow();
    });
    test("no inicializa cuando falta el contenedor de resultados", () => {
      document.body.innerHTML = `
    <form class="natal__form"></form>
    <button id="search-birth-place"></button>
    <input id="birth-place" />
    <div id="birth-place-results"></div>
  `;

      expect(() => initNatalChart()).not.toThrow();
    });
    test("muestra un mensaje cuando se intenta buscar una ciudad vacía", () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe("Escribe una ciudad para buscarla.");
      expect(message.classList).toContain("natal__message--info");
      expect(global.fetch).not.toHaveBeenCalled();
    });
    test("muestra un mensaje de carga mientras busca una ciudad", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      let resolveFetch;

      global.fetch = jest.fn(
        () =>
          new Promise((resolve) => {
            resolveFetch = resolve;
          }),
      );

      initNatalChart();

      const searchButton = document.querySelector("#search-birth-place");

      searchButton.click();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message.textContent).toBe("Buscando ciudades...");
      expect(message.classList).toContain("natal__message--loading");
      expect(searchButton.disabled).toBe(true);

      resolveFetch({
        ok: true,
        json: async () => [],
      });

      await Promise.resolve();
      await Promise.resolve();

      expect(searchButton.disabled).toBe(false);
    });
    test("muestra un error cuando no se encuentran ciudades", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="CiudadInexistente123" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe("No se encontraron ciudades.");
      expect(message.classList).toContain("natal__message--error");

      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );
    });
    test("muestra un error cuando la búsqueda de ciudades devuelve un error HTTP", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe("No se pudieron buscar las ciudades.");
      expect(message.classList).toContain("natal__message--error");

      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );
    });
    test("muestra un error cuando falla la conexión durante la búsqueda", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest
        .fn()
        .mockRejectedValue(new Error("Error de conexión"));

      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe("Error de conexión");
      expect(message.classList).toContain("natal__message--error");

      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );

      consoleSpy.mockRestore();
    });
    test("muestra las ciudades encontradas como opciones seleccionables", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Paris, France",
            lat: "48.8566",
            lon: "2.3522",
          },
          {
            display_name: "Paris, Texas, USA",
            lat: "33.6609",
            lon: "-95.5555",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const options = document.querySelectorAll(".natal__place-option");

      expect(options).toHaveLength(2);
      expect(options[0].textContent).toBe("Paris, France");
      expect(options[1].textContent).toBe("Paris, Texas, USA");

      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );
    });
    test("guarda correctamente la ciudad y sus coordenadas al seleccionarla", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Paris, France",
            lat: "48.8566",
            lon: "2.3522",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const option = document.querySelector(".natal__place-option");

      expect(option).not.toBeNull();

      option.click();

      const placeInput = document.querySelector("#birth-place");
      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(placeInput.value).toBe("Paris, France");
      expect(document.querySelector(".natal__place-option")).toBeNull();

      expect(message.textContent).toBe("Lugar seleccionado correctamente.");
      expect(message.classList).toContain("natal__message--success");
    });
    test("borra la ciudad seleccionada cuando el usuario modifica el campo", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Paris, France",
            lat: "48.8566",
            lon: "2.3522",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const placeInput = document.querySelector("#birth-place");

      placeInput.value = "Lyon";
      placeInput.dispatchEvent(new Event("input", { bubbles: true }));

      expect(placeInput.value).toBe("Lyon");
      expect(
        document.querySelector("#birth-place-results").children,
      ).toHaveLength(0);

      document
        .querySelector("form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      const message = document.querySelector("#natal-results .natal__message");

      expect(message.textContent).toBe(
        "Primero debes buscar y seleccionar tu ciudad de nacimiento.",
      );
      expect(message.classList).toContain("natal__message--error");
      expect(placeInput).toBe(document.activeElement);

      // Solo debe haberse realizado la búsqueda de la ciudad.
      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
    test("impide calcular la carta natal sin seleccionar una ciudad", () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" value="1995-05-20" />
    <input id="birth-time" value="14:30" />
  `;

      initNatalChart();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      const message = document.querySelector("#natal-results .natal__message");

      expect(message).not.toBeNull();
      expect(message.textContent).toBe(
        "Primero debes buscar y seleccionar tu ciudad de nacimiento.",
      );
      expect(message.classList).toContain("natal__message--error");

      expect(document.activeElement).toBe(
        document.querySelector("#birth-place"),
      );

      expect(global.fetch).not.toHaveBeenCalled();
    });
    test("busca la ciudad utilizando el nombre introducido por el usuario", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(1);

      const requestedUrl = new URL(global.fetch.mock.calls[0][0]);

      expect(requestedUrl.searchParams.get("q")).toBe("Madrid");
      expect(requestedUrl.searchParams.get("format")).toBe("jsonv2");
      expect(requestedUrl.searchParams.get("limit")).toBe("5");
    });
    test("configura correctamente los parámetros de búsqueda de Nominatim", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const requestedUrl = new URL(global.fetch.mock.calls[0][0]);

      expect(requestedUrl.searchParams.get("q")).toBe("Madrid");
      expect(requestedUrl.searchParams.get("format")).toBe("jsonv2");
      expect(requestedUrl.searchParams.get("addressdetails")).toBe("1");
      expect(requestedUrl.searchParams.get("limit")).toBe("5");
      expect(requestedUrl.searchParams.get("accept-language")).toBe("es");

      expect(global.fetch).toHaveBeenCalledTimes(1);
    });
    test("envía las coordenadas correctas al solicitar la carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
            },
            received: {
              date: "1995-05-20",
              time: "14:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const request = global.fetch.mock.calls[1];

      expect(request[0]).toBe("/wp-json/astrohall/v1/natal-chart");

      const body = JSON.parse(request[1].body);

      expect(body).toEqual({
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid, España",
        latitude: 40.4168,
        longitude: -3.7038,
      });

      expect(global.fetch).toHaveBeenCalledTimes(2);
    });
    test("desactiva el botón mientras se calcula la carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      let resolveRequest;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              resolveRequest = resolve;
            }),
        );

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const submitButton = document.querySelector('button[type="submit"]');

      const submitEvent = new Event("submit", {
        bubbles: true,
        cancelable: true,
      });

      document.querySelector(".natal__form").dispatchEvent(submitEvent);

      expect(submitButton.disabled).toBe(true);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Preparando la carta natal...",
      );

      resolveRequest({
        ok: true,
        json: async () => ({
          chart: {
            planets: [],
            houses: [],
            aspects: [],
          },
          received: {
            date: "1995-05-20",
            time: "14:30",
            place: "Madrid, España",
          },
        }),
      });

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(submitButton.disabled).toBe(false);
      expect(document.querySelector(".natal__chart")).not.toBeNull();
    });
    test("renderiza la carta natal recibida correctamente desde la API", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [
                { name: "Sun", sign: "Taurus", degreeInSign: 10, house: 1 },
              ],
              houses: [],
              aspects: [],
              angles: {
                ascendant: { sign: "Leo" },
              },
            },
            received: {
              date: "1995-05-20",
              time: "14:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const results = document.querySelector("#natal-results");

      expect(results.querySelector(".natal__chart")).not.toBeNull();
      expect(results.textContent).toContain("Tu carta natal");
      expect(results.textContent).toContain("1995-05-20");
      expect(results.textContent).toContain("Madrid, España");
      expect(results.textContent).toContain("Tauro");
      expect(results.textContent).toContain("Ascendente");
      expect(results.textContent).toContain("Leo");
    });
    test("muestra el error devuelto por la API al calcular la carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: false,
          json: async () => ({
            message: "No se pudo calcular la carta natal.",
          }),
        });

      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const results = document.querySelector("#natal-results");

      expect(results.textContent).toContain(
        "No se pudo calcular la carta natal.",
      );

      expect(document.querySelector(".natal__chart")).toBeNull();

      expect(document.querySelector('button[type="submit"]').disabled).toBe(
        false,
      );

      consoleError.mockRestore();
    });
    test("muestra un error cuando falla la conexión al calcular la carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockRejectedValueOnce(new Error("Error de conexión"));

      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const results = document.querySelector("#natal-results");

      expect(results.textContent).toContain("Error de conexión");
      expect(document.querySelector(".natal__chart")).toBeNull();

      expect(document.querySelector('button[type="submit"]').disabled).toBe(
        false,
      );

      consoleError.mockRestore();
    });
    test("utiliza el campo error cuando la API no devuelve message", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: false,
          json: async () => ({
            error: "Servicio astrológico temporalmente no disponible.",
          }),
        });

      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Servicio astrológico temporalmente no disponible.",
      );

      expect(document.querySelector('button[type="submit"]').disabled).toBe(
        false,
      );

      consoleError.mockRestore();
    });
    test("muestra el error predeterminado cuando la API no devuelve un mensaje", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: false,
          json: async () => ({}),
        });

      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(document.querySelector("#natal-results").textContent).toContain(
        "No se pudieron enviar los datos.",
      );

      expect(document.querySelector('button[type="submit"]').disabled).toBe(
        false,
      );

      consoleError.mockRestore();
    });
    test("gestiona una respuesta JSON inválida al calcular la carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => {
            throw new SyntaxError("JSON inválido");
          },
        });

      const consoleError = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(document.querySelector("#natal-results").textContent).toContain(
        "JSON inválido",
      );

      expect(document.querySelector(".natal__chart")).toBeNull();

      expect(document.querySelector('button[type="submit"]').disabled).toBe(
        false,
      );

      consoleError.mockRestore();
    });
    test("envía la solicitud de carta natal mediante POST con JSON", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
            },
            received: {
              date: "1995-05-20",
              time: "14:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const request = global.fetch.mock.calls[1];

      expect(request[1].method).toBe("POST");
      expect(request[1].headers).toEqual({
        "Content-Type": "application/json",
      });

      expect(typeof request[1].body).toBe("string");
      expect(() => JSON.parse(request[1].body)).not.toThrow();
    });
    test("envía el nombre completo de la ciudad seleccionada", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Paris" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Paris, Île-de-France, France",
              lat: "48.8566",
              lon: "2.3522",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
            },
            received: {
              date: "1995-05-20",
              time: "14:30",
              place: "Paris, Île-de-France, France",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const body = JSON.parse(global.fetch.mock.calls[1][1].body);

      expect(body.place).toBe("Paris, Île-de-France, France");
      expect(body.latitude).toBe(48.8566);
      expect(body.longitude).toBe(2.3522);
    });
    test("envía la fecha y hora introducidas por el usuario", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="2000-12-25" />
      <input id="birth-time" value="08:45" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
            },
            received: {
              date: "2000-12-25",
              time: "08:45",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const body = JSON.parse(global.fetch.mock.calls[1][1].body);

      expect(body.date).toBe("2000-12-25");
      expect(body.time).toBe("08:45");
    });
    test("evita enviar dos solicitudes simultáneas de carta natal", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      let resolveRequest;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockImplementationOnce(
          () =>
            new Promise((resolve) => {
              resolveRequest = resolve;
            }),
        );

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const form = document.querySelector(".natal__form");

      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );

      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );

      expect(global.fetch).toHaveBeenCalledTimes(2);

      resolveRequest({
        ok: true,
        json: async () => ({
          chart: {
            planets: [],
            houses: [],
            aspects: [],
          },
          received: {
            date: "1995-05-20",
            time: "14:30",
            place: "Madrid, España",
          },
        }),
      });

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();
    });
    test("permite volver a enviar la carta natal después de un error", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="14:30" />

      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.astrohallApi = {
        natalChartUrl: "/wp-json/astrohall/v1/natal-chart",
      };

      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: false,
          json: async () => ({
            message: "Error temporal del servidor.",
          }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
            },
            received: {
              date: "1995-05-20",
              time: "14:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const form = document.querySelector(".natal__form");

      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Error temporal del servidor.",
      );

      expect(form.querySelector('[type="submit"]').disabled).toBe(false);

      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(3);

      expect(document.querySelector(".natal__chart")).not.toBeNull();

      consoleSpy.mockRestore();
    });
    test("muestra un mensaje cuando el grado de un planeta no está disponible", () => {
      const chart = {
        planets: [
          { name: "Sun", sign: "Taurus", degreeInSign: null },
          { name: "Moon", sign: "Pisces", degreeInSign: undefined },
          { name: "Mercury", sign: "Gemini", degreeInSign: Infinity },
        ],
        houses: [],
        aspects: [],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      const planets = result.querySelectorAll(
        ".natal__planets-list .natal__planet-item",
      );

      expect(planets).toHaveLength(3);

      planets.forEach((planet) => {
        expect(planet.textContent).toContain("Grado no disponible");
      });
    });
    test("conserva el nombre original de un planeta desconocido", () => {
      const chart = {
        planets: [
          {
            name: "UnknownPlanet",
            sign: "Taurus",
            degreeInSign: 12.5,
            house: 1,
            retrograde: false,
          },
        ],
        houses: [],
        aspects: [],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      const planet = result.querySelector(
        ".natal__planets-list .natal__planet-item",
      );

      expect(planet).not.toBeNull();
      expect(planet.textContent).toContain("UnknownPlanet");
      expect(planet.textContent).toContain("Tauro");
      expect(planet.textContent).toContain("12° 30′");
    });
    test("conserva el nombre original de un signo desconocido", () => {
      const chart = {
        planets: [
          {
            name: "Sun",
            sign: "UnknownSign",
            degreeInSign: 15,
            house: 1,
            retrograde: false,
          },
        ],
        houses: [],
        aspects: [],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      const planet = result.querySelector(
        ".natal__planets-list .natal__planet-item",
      );

      expect(planet).not.toBeNull();
      expect(planet.textContent).toContain("Sol");
      expect(planet.textContent).toContain("UnknownSign");
      expect(planet.textContent).toContain("15° 00′");
    });
    test("conserva el nombre original de un aspecto desconocido", () => {
      const chart = {
        planets: [],
        houses: [],
        aspects: [
          {
            planet1: "Sun",
            planet2: "Moon",
            aspect: "unknownAspect",
            orb: 2.5,
            phase: "applying",
          },
        ],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      const aspect = result.querySelector(
        ".natal__aspects-list .natal__aspect-item",
      );

      expect(aspect).not.toBeNull();
      expect(aspect.textContent).toContain("Sol");
      expect(aspect.textContent).toContain("Luna");
      expect(aspect.textContent).toContain("unknownAspect");
      expect(aspect.textContent).toContain("2.50°");
    });
    test("conserva el nombre original de una fase desconocida", () => {
      const chart = {
        planets: [],
        houses: [],
        aspects: [
          {
            planet1: "Sun",
            planet2: "Mars",
            aspect: "trine",
            orb: 1.5,
            phase: "unknownPhase",
          },
        ],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      const aspect = result.querySelector(
        ".natal__aspects-list .natal__aspect-item",
      );

      expect(aspect).not.toBeNull();
      expect(aspect.textContent).toContain("unknownPhase");
    });
    test("renderiza correctamente una carta natal con listas vacías", () => {
      const chart = {
        planets: [],
        houses: [],
        aspects: [],
      };

      const result = renderNatalChart(chart, {
        date: "1995-05-20",
        time: "14:30",
        place: "Madrid",
      });

      expect(
        result.querySelectorAll(".natal__planets-list .natal__planet-item"),
      ).toHaveLength(0);

      expect(
        result.querySelectorAll(".natal__houses-list .natal__house-item"),
      ).toHaveLength(0);

      expect(
        result.querySelectorAll(".natal__aspects-list .natal__aspect-item"),
      ).toHaveLength(0);

      expect(result.querySelector(".natal__summary")).not.toBeNull();
      expect(result.querySelector(".natal__balance")).not.toBeNull();
    });
    test.each([
      ["texto", "invalid"],
      ["número", 123],
      ["booleano", true],
    ])(
      "devuelve un contenedor vacío cuando recibe un valor de tipo %s",
      (type, value) => {
        const result = renderNatalChart(value, {
          date: "1995-05-20",
          time: "14:30",
          place: "Madrid",
        });

        expect(result).toBeInstanceOf(HTMLDivElement);
        expect(result.classList.contains("natal__chart")).toBe(true);
        expect(result.children).toHaveLength(0);
      },
    );
    test("muestra un error cuando la búsqueda devuelve una respuesta inválida", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => null,
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.classList).toContain("natal__message--error");
      expect(message.textContent).toBe(
        "Ha ocurrido un error durante la búsqueda.",
      );

      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );

      consoleSpy.mockRestore();
    });
    test("rechaza una respuesta de búsqueda que sea un objeto", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          display_name: "Madrid, España",
          lat: "40.4168",
          lon: "-3.7038",
        }),
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe(
        "Ha ocurrido un error durante la búsqueda.",
      );
      expect(message.classList).toContain("natal__message--error");

      expect(document.querySelector("#search-birth-place").disabled).toBe(
        false,
      );

      consoleSpy.mockRestore();
    });
    test("no acepta una ciudad con coordenadas inválidas", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>

    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "coordenada inválida",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      const option = document.querySelector(".natal__place-option");

      expect(option).not.toBeNull();

      option.click();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.classList).toContain("natal__message--error");
    });
    test("rechaza una ciudad cuya latitud está fuera del rango permitido", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
    <input id="birth-date" />
    <input id="birth-time" />
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "95",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const message = document.querySelector(
        "#birth-place-results .natal__message",
      );

      expect(message).not.toBeNull();
      expect(message.textContent).toBe(
        "La ciudad seleccionada tiene coordenadas inválidas.",
      );
      expect(message.classList).toContain("natal__message--error");
    });
    test("no envía la carta natal cuando falta la fecha de nacimiento", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="" />
      <input id="birth-time" value="14:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      const form = document.querySelector(".natal__form");

      form.dispatchEvent(
        new Event("submit", { bubbles: true, cancelable: true }),
      );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Por favor, introduce tu fecha y hora de nacimiento.",
      );
    });
    test("no envía la carta natal cuando falta la hora de nacimiento", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Por favor, introduce tu fecha y hora de nacimiento.",
      );
    });
    test("no envía la carta natal cuando la fecha de nacimiento es futura", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="2999-05-20" />
      <input id="birth-time" value="14:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no puede ser futura.",
      );
    });
    test("no envía la carta natal cuando la fecha tiene un formato inválido", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-02-30" />
      <input id="birth-time" value="14:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("no envía la carta natal cuando la hora tiene un formato inválido", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="25:70" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("acepta una hora válida de nacimiento en el límite del día", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="23:59" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
              elements: {},
              qualities: {},
            },
            received: {
              date: "1995-05-20",
              time: "23:59",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(2);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Tu carta natal",
      );
    });
    test("acepta las 00:00 como hora válida de nacimiento", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="00:00" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
              elements: {},
              qualities: {},
            },
            received: {
              date: "1995-05-20",
              time: "00:00",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(2);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Tu carta natal",
      );
    });
    test("rechaza una hora con minutos superiores a 59", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="12:60" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("rechaza horas negativas", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="-1:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("rechaza una hora incompleta", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="12:" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("rechaza horas que no utilizan dos dígitos", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="9:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("rechaza minutos que no utilizan dos dígitos", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="09:5" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("rechaza horas con espacios internos", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value="09 :30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La hora de nacimiento no es válida.",
      );
    });
    test("acepta horas válidas aunque tengan espacios exteriores", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-20" />
      <input id="birth-time" value=" 09:30 " />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
              elements: {},
              qualities: {},
            },
            received: {
              date: "1995-05-20",
              time: "09:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(2);

      const requestBody = JSON.parse(global.fetch.mock.calls[1][1].body);

      expect(requestBody.time).toBe(" 09:30 ");

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Tu carta natal",
      );
    });
    test("acepta una fecha válida de año bisiesto", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="2000-02-29" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
              elements: {},
              qualities: {},
            },
            received: {
              date: "2000-02-29",
              time: "09:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(2);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Tu carta natal",
      );
    });
    test("rechaza el 29 de febrero de un año no bisiesto", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1900-02-29" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("rechaza fechas con un mes fuera de rango", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-13-20" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("rechaza fechas con un día fuera de rango", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="1995-05-32" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("rechaza fechas que no utilizan el formato YYYY-MM-DD", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="20-05-1995" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("rechaza fechas con un año que no tiene cuatro dígitos", async () => {
      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="95-05-20" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            display_name: "Madrid, España",
            lat: "40.4168",
            lon: "-3.7038",
          },
        ],
      });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      expect(global.fetch).toHaveBeenCalledTimes(1);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "La fecha de nacimiento no es válida.",
      );
    });
    test("acepta la fecha actual como fecha de nacimiento", async () => {
      const today = new Date();
      const year = today.getFullYear();
      const month = String(today.getMonth() + 1).padStart(2, "0");
      const day = String(today.getDate()).padStart(2, "0");
      const currentDate = `${year}-${month}-${day}`;

      document.body.innerHTML = `
    <form class="natal__form">
      <input id="birth-place" value="Madrid" />
      <input id="birth-date" value="${currentDate}" />
      <input id="birth-time" value="09:30" />
      <button id="search-birth-place" type="button">Buscar</button>
      <button type="submit">Calcular</button>
    </form>
    <div id="natal-results"></div>
    <div id="birth-place-results"></div>
  `;

      global.fetch = jest
        .fn()
        .mockResolvedValueOnce({
          ok: true,
          json: async () => [
            {
              display_name: "Madrid, España",
              lat: "40.4168",
              lon: "-3.7038",
            },
          ],
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({
            chart: {
              planets: [],
              houses: [],
              aspects: [],
              elements: {},
              qualities: {},
            },
            received: {
              date: currentDate,
              time: "09:30",
              place: "Madrid, España",
            },
          }),
        });

      initNatalChart();

      document.querySelector("#search-birth-place").click();

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      document.querySelector(".natal__place-option").click();

      document
        .querySelector(".natal__form")
        .dispatchEvent(
          new Event("submit", { bubbles: true, cancelable: true }),
        );

      await Promise.resolve();
      await Promise.resolve();
      await Promise.resolve();

      expect(global.fetch).toHaveBeenCalledTimes(2);

      expect(document.querySelector("#natal-results").textContent).toContain(
        "Tu carta natal",
      );
    });
  });
});
