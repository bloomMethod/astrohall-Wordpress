import { createNatalChartWheel } from "../../assets/js/components/natalChartWheel.js";

describe("createNatalChartWheel()", () => {
  test("crea un SVG con los atributos principales", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    expect(svg.tagName).toBe("svg");
    expect(svg.getAttribute("viewBox")).toBe("0 0 1000 1000");
    expect(svg.getAttribute("class")).toBe("natal-wheel");
    expect(svg.getAttribute("role")).toBe("img");
    expect(svg.getAttribute("aria-label")).toBe(
      "Rueda zodiacal de una carta natal",
    );
  });
  test.each([null, undefined, "invalid", 123, true])(
    "devuelve un SVG vacío cuando la carta es inválida: %s",
    (chart) => {
      const svg = createNatalChartWheel(chart);

      expect(svg.tagName).toBe("svg");
      expect(svg.children).toHaveLength(0);
      expect(svg.getAttribute("class")).toBe("natal-wheel");
    },
  );
  test.each([
    {},
    { angles: {} },
    { angles: { ascendant: {} } },
    { angles: { ascendant: { longitude: null } } },
    { angles: { ascendant: { longitude: "invalid" } } },
  ])("devuelve un SVG vacío cuando falta el Ascendente: %j", (chart) => {
    const svg = createNatalChartWheel(chart);

    expect(svg.tagName).toBe("svg");
    expect(svg.children).toHaveLength(0);
  });
  test("dibuja correctamente los doce signos zodiacales", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const signs = Array.from(svg.querySelectorAll(".wheel__sign")).map(
      (element) => element.textContent,
    );

    expect(signs).toEqual([
      "Aries",
      "Tauro",
      "Géminis",
      "Cáncer",
      "Leo",
      "Virgo",
      "Libra",
      "Escorpio",
      "Sagitario",
      "Capricornio",
      "Acuario",
      "Piscis",
    ]);

    expect(signs).toHaveLength(12);
  });
  test("dibuja los círculos principales de la rueda", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const outerCircle = svg.querySelector(".wheel__outer-circle");
    const innerCircle = svg.querySelector(".wheel__inner-circle");
    const rings = svg.querySelectorAll(".wheel__ring");

    expect(outerCircle).not.toBeNull();
    expect(innerCircle).not.toBeNull();
    expect(rings).toHaveLength(2);

    expect(outerCircle.getAttribute("r")).toBe("460");
    expect(innerCircle.getAttribute("r")).toBe("175");

    expect(rings[0].getAttribute("r")).toBe("460");
    expect(rings[1].getAttribute("r")).toBe("370");
  });
  test("dibuja las doce divisiones del anillo zodiacal", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const dividers = svg.querySelectorAll(".wheel__zodiac-divider");

    expect(dividers).toHaveLength(12);

    dividers.forEach((divider) => {
      expect(divider.tagName).toBe("line");
      expect(divider.getAttribute("x1")).not.toBeNull();
      expect(divider.getAttribute("y1")).not.toBeNull();
      expect(divider.getAttribute("x2")).not.toBeNull();
      expect(divider.getAttribute("y2")).not.toBeNull();
    });
  });
  test("dibuja las doce casas astrológicas y sus números", () => {
    const houses = Array.from({ length: 12 }, (_, index) => ({
      number: index + 1,
      cusp: index * 30,
    }));

    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses,
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const dividers = svg.querySelectorAll(".wheel__house-divider");
    const labels = svg.querySelectorAll(".wheel__house-number");

    expect(dividers).toHaveLength(12);
    expect(labels).toHaveLength(12);

    expect(Array.from(labels).map((label) => label.textContent)).toEqual([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "10",
      "11",
      "12",
    ]);
  });
  test.each([
    [],
    [{ number: 1, cusp: 0 }],
    Array.from({ length: 11 }, (_, index) => ({
      number: index + 1,
      cusp: index * 30,
    })),
    Array.from({ length: 13 }, (_, index) => ({
      number: index + 1,
      cusp: index * 30,
    })),
    null,
    "invalid",
  ])("no dibuja divisiones cuando las casas no son válidas", (houses) => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [],
      houses,
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    expect(svg.querySelectorAll(".wheel__house-divider")).toHaveLength(0);
    expect(svg.querySelectorAll(".wheel__house-number")).toHaveLength(0);
  });
  test("dibuja los planetas con sus símbolos correspondientes", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        { name: "Sun", longitude: 0 },
        { name: "Moon", longitude: 30 },
        { name: "Mercury", longitude: 60 },
        { name: "Venus", longitude: 90 },
        { name: "Mars", longitude: 120 },
        { name: "Jupiter", longitude: 150 },
        { name: "Saturn", longitude: 180 },
        { name: "Uranus", longitude: 210 },
        { name: "Neptune", longitude: 240 },
        { name: "Pluto", longitude: 270 },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const planets = Array.from(svg.querySelectorAll(".wheel__planet")).map(
      (planet) => planet.textContent,
    );

    expect(planets).toEqual(["☉", "☽", "☿", "♀", "♂", "♃", "♄", "♅", "♆", "♇"]);

    expect(planets).toHaveLength(10);
  });
  test("muestra un símbolo genérico para planetas desconocidos", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [{ name: "UnknownPlanet", longitude: 45 }],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(planet.textContent).toBe("•");
  });
  test("ignora planetas sin longitud ni signo válido", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        { name: "UnknownPlanet", degreeInSign: 15 },
        { name: "AnotherPlanet", sign: "UnknownSign" },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    expect(svg.querySelectorAll(".wheel__planet")).toHaveLength(0);
  });
  test("calcula la posición del planeta usando su signo y sus grados", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        {
          name: "Sun",
          sign: "Taurus",
          degreeInSign: 15,
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);

    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(planet.textContent).toBe("☉");

    expect(Number(planet.getAttribute("x"))).toBeCloseTo(418.47, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(195.73, 1);
  });
  test("prioriza la longitud absoluta del planeta sobre el signo", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        {
          name: "Sun",
          longitude: 45,
          sign: "Leo",
          degreeInSign: 10,
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);
    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(Number(planet.getAttribute("x"))).toBeCloseTo(418.47, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(195.73, 1);
  });
  test("utiliza 0 grados cuando el planeta no tiene degreeInSign", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        {
          name: "Sun",
          sign: "Aries",
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);
    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(Number(planet.getAttribute("x"))).toBeCloseTo(657.5, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(227.2, 1);
  });
  test("acepta una longitud planetaria de cero grados", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        {
          name: "Sun",
          longitude: 0,
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);
    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(planet.textContent).toBe("☉");
    expect(Number(planet.getAttribute("x"))).toBeCloseTo(657.5, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(227.2, 1);
  });
  test("calcula correctamente la longitud de un planeta en Piscis", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        {
          name: "Neptune",
          sign: "Pisces",
          degreeInSign: 15,
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);
    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(planet.textContent).toBe("♆");
    expect(Number(planet.getAttribute("x"))).toBeCloseTo(722.74, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(277.26, 1);
  });
  test("dibuja una línea entre dos planetas con un aspecto", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [
        { name: "Sun", longitude: 0 },
        { name: "Moon", longitude: 90 },
      ],
      houses: [],
      aspects: [
        {
          planet1: "Sun",
          planet2: "Moon",
          aspect: "square",
        },
      ],
    };

    const svg = createNatalChartWheel(chart);

    const aspect = svg.querySelector(".wheel__aspect");

    expect(aspect).not.toBeNull();
    expect(aspect.tagName).toBe("line");
    expect(aspect.classList.contains("wheel__aspect--square")).toBe(true);
    expect(aspect.getAttribute("x1")).not.toBeNull();
    expect(aspect.getAttribute("y1")).not.toBeNull();
    expect(aspect.getAttribute("x2")).not.toBeNull();
    expect(aspect.getAttribute("y2")).not.toBeNull();
  });
  test("ignora aspectos cuando alguno de sus planetas no existe", () => {
    const chart = {
      angles: {
        ascendant: {
          longitude: 120,
        },
      },
      planets: [{ name: "Sun", longitude: 0 }],
      houses: [],
      aspects: [
        {
          planet1: "Sun",
          planet2: "Mars",
          aspect: "trine",
        },
      ],
    };

    const svg = createNatalChartWheel(chart);

    expect(svg.querySelectorAll(".wheel__aspect")).toHaveLength(0);
  });
  test.each([
    {
      planets: [{ name: "Sun", longitude: 0 }],
      aspects: null,
    },
    {
      planets: [{ name: "Sun", longitude: 0 }],
      aspects: "invalid",
    },
    {
      planets: null,
      aspects: [{ planet1: "Sun", planet2: "Moon", aspect: "square" }],
    },
    {
      planets: "invalid",
      aspects: [{ planet1: "Sun", planet2: "Moon", aspect: "square" }],
    },
  ])(
    "ignora aspectos cuando los datos no son arrays",
    ({ planets, aspects }) => {
      const chart = {
        angles: {
          ascendant: { longitude: 120 },
        },
        planets,
        aspects,
        houses: [],
      };

      const svg = createNatalChartWheel(chart);

      expect(svg.querySelectorAll(".wheel__aspect")).toHaveLength(0);
    },
  );
  test("ignora aspectos cuando un planeta no tiene longitud válida", () => {
    const chart = {
      angles: {
        ascendant: { longitude: 120 },
      },
      planets: [
        { name: "Sun", longitude: 0 },
        { name: "Moon", sign: "Unknown" },
      ],
      houses: [],
      aspects: [
        {
          planet1: "Sun",
          planet2: "Moon",
          aspect: "opposition",
        },
      ],
    };

    const svg = createNatalChartWheel(chart);

    expect(svg.querySelectorAll(".wheel__aspect")).toHaveLength(0);
  });
  test("dibuja varios aspectos entre distintos planetas", () => {
    const chart = {
      angles: {
        ascendant: { longitude: 120 },
      },
      planets: [
        { name: "Sun", longitude: 0 },
        { name: "Moon", longitude: 90 },
        { name: "Mars", longitude: 180 },
      ],
      houses: [],
      aspects: [
        { planet1: "Sun", planet2: "Moon", aspect: "square" },
        { planet1: "Moon", planet2: "Mars", aspect: "trine" },
        { planet1: "Sun", planet2: "Mars", aspect: "opposition" },
      ],
    };

    const svg = createNatalChartWheel(chart);

    const aspectLines = svg.querySelectorAll(".wheel__aspect");

    expect(aspectLines).toHaveLength(3);
    expect(aspectLines[0].classList.contains("wheel__aspect--square")).toBe(
      true,
    );
    expect(aspectLines[1].classList.contains("wheel__aspect--trine")).toBe(
      true,
    );
    expect(aspectLines[2].classList.contains("wheel__aspect--opposition")).toBe(
      true,
    );
  });

  test("utiliza los campos de longitud normalizados por PHP", () => {
    const chart = {
      angles: {
        ascendant: { longitude: 120 },
      },
      planets: [
        {
          name: "Sun",
          lon: 45,
          sign: "Leo",
          degInSign: 10,
        },
      ],
      houses: [],
      aspects: [],
    };

    const svg = createNatalChartWheel(chart);
    const planet = svg.querySelector(".wheel__planet");

    expect(planet).not.toBeNull();
    expect(planet.textContent).toBe("☉");
    expect(Number(planet.getAttribute("x"))).toBeCloseTo(418.47, 1);
    expect(Number(planet.getAttribute("y"))).toBeCloseTo(195.73, 1);
  });

  test("dibuja aspectos utilizando los campos normalizados por PHP", () => {
    const chart = {
      angles: {
        ascendant: { longitude: 120 },
      },
      planets: [
        { name: "Sun", lon: 0 },
        { name: "Moon", lon: 90 },
      ],
      houses: [],
      aspects: [
        {
          a: "Sun",
          b: "Moon",
          type: "square",
        },
      ],
    };

    const svg = createNatalChartWheel(chart);
    const aspect = svg.querySelector(".wheel__aspect");

    expect(aspect).not.toBeNull();
    expect(aspect.classList.contains("wheel__aspect--square")).toBe(true);
  });
});
