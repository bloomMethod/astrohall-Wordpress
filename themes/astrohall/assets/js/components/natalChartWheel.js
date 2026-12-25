const SVG_NS = "http://www.w3.org/2000/svg";

const CENTER = 500;
const SIZE = 1000;

const RADII = {
  zodiacOuter: 460,
  zodiacInner: 370,
  houseOuter: 370,
  houseInner: 175,
  planet: 315,
  center: 145,
};

const SIGNS = [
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
];

function createSvgElement(tag, attributes = {}) {
  const element = document.createElementNS(SVG_NS, tag);

  Object.entries(attributes).forEach(([name, value]) => {
    element.setAttribute(name, value);
  });

  return element;
}

function polarToCartesian(radius, angle) {
  const radians = ((angle - 90) * Math.PI) / 180;

  return {
    x: CENTER + radius * Math.cos(radians),
    y: CENTER + radius * Math.sin(radians),
  };
}

function drawCircle(svg, radius, className) {
  const circle = createSvgElement("circle", {
    cx: CENTER,
    cy: CENTER,
    r: radius,
    class: className,
  });

  svg.appendChild(circle);
}

function drawZodiacRing(svg, ascendantLongitude) {
  drawCircle(svg, RADII.zodiacOuter, "wheel__ring");
  drawCircle(svg, RADII.zodiacInner, "wheel__ring");

  SIGNS.forEach((sign, index) => {
    const signStart = index * 30;
    const angle = longitudeToAngle(signStart + 15, ascendantLongitude);

    const position = polarToCartesian(
      (RADII.zodiacOuter + RADII.zodiacInner) / 2,
      angle,
    );

    const text = createSvgElement("text", {
      x: position.x,
      y: position.y,
      class: "wheel__sign",
      "text-anchor": "middle",
      "dominant-baseline": "middle",
    });

    text.textContent = sign;
    svg.appendChild(text);
  });

  for (let index = 0; index < 12; index++) {
    const angle = longitudeToAngle(index * 30, ascendantLongitude);

    const outer = polarToCartesian(RADII.zodiacOuter, angle);
    const inner = polarToCartesian(RADII.zodiacInner, angle);

    svg.appendChild(
      createSvgElement("line", {
        x1: outer.x,
        y1: outer.y,
        x2: inner.x,
        y2: inner.y,
        class: "wheel__zodiac-divider",
      }),
    );
  }
}

function longitudeToAngle(longitude, ascendantLongitude) {
  let difference = longitude - ascendantLongitude;

  if (difference < 0) {
    difference += 360;
  }

  return 270 - difference;
}

function drawHouses(svg, houses, ascendantLongitude) {
  if (!Array.isArray(houses) || houses.length !== 12) {
    return;
  }

  houses.forEach((house) => {
    const angle = longitudeToAngle(Number(house.cusp), ascendantLongitude);

    const outer = polarToCartesian(RADII.houseOuter, angle);
    const inner = polarToCartesian(RADII.houseInner, angle);

    const line = createSvgElement("line", {
      x1: outer.x,
      y1: outer.y,
      x2: inner.x,
      y2: inner.y,
      class: "wheel__house-divider",
    });

    svg.appendChild(line);

    const currentCusp = Number(house.cusp);

    const nextHouse = houses.find(
      (item) => item.number === (house.number % 12) + 1,
    );

    const nextCusp = Number(nextHouse.cusp);

    let houseSize = nextCusp - currentCusp;

    if (houseSize < 0) {
      houseSize += 360;
    }

    const middleLongitude = currentCusp + houseSize / 2;

    const labelPosition = polarToCartesian(
      (RADII.houseOuter + RADII.houseInner) / 2,
      longitudeToAngle(middleLongitude, ascendantLongitude),
    );

    const label = createSvgElement("text", {
      x: labelPosition.x,
      y: labelPosition.y,
      class: "wheel__house-number",
      "text-anchor": "middle",
      "dominant-baseline": "middle",
    });

    label.textContent = house.number;

    svg.appendChild(label);
  });
}

const PLANET_SYMBOLS = {
  Sun: "☉",
  Moon: "☽",
  Mercury: "☿",
  Venus: "♀",
  Mars: "♂",
  Jupiter: "♃",
  Saturn: "♄",
  Uranus: "♅",
  Neptune: "♆",
  Pluto: "♇",
};

const SIGN_LONGITUDES = {
  Aries: 0,
  Taurus: 30,
  Gemini: 60,
  Cancer: 90,
  Leo: 120,
  Virgo: 150,
  Libra: 180,
  Scorpio: 210,
  Sagittarius: 240,
  Capricorn: 270,
  Aquarius: 300,
  Pisces: 330,
};

function getPlanetLongitude(planet) {
  const longitude = planet.lon ?? planet.longitude;

  if (
    longitude !== null &&
    longitude !== undefined &&
    Number.isFinite(Number(longitude))
  ) {
    return Number(longitude);
  }

  const signStart = SIGN_LONGITUDES[planet.sign];

  if (signStart === undefined) {
    return null;
  }

  const degree = planet.degInSign ?? planet.degreeInSign ?? 0;
  const numericDegree = Number(degree);

  if (!Number.isFinite(numericDegree)) {
    return null;
  }

  return signStart + numericDegree;
}

function drawPlanets(svg, planets, ascendantLongitude) {
  if (!Array.isArray(planets)) {
    return;
  }

  planets.forEach((planet) => {
    const longitude = getPlanetLongitude(planet);

    if (longitude === null) {
      return;
    }

    const angle = longitudeToAngle(longitude, ascendantLongitude);

    const position = polarToCartesian(RADII.planet, angle);

    const symbol = createSvgElement("text", {
      x: position.x,
      y: position.y,
      class: "wheel__planet",
      "text-anchor": "middle",
      "dominant-baseline": "middle",
    });

    symbol.textContent = PLANET_SYMBOLS[planet.name] || "•";

    svg.appendChild(symbol);
  });
}

function drawAspects(svg, aspects, planets, ascendantLongitude) {
  if (!Array.isArray(aspects) || !Array.isArray(planets)) {
    return;
  }

  const planetPositions = new Map();

  planets.forEach((planet) => {
    const longitude = getPlanetLongitude(planet);

    if (longitude === null) {
      return;
    }

    const angle = longitudeToAngle(longitude, ascendantLongitude);

    planetPositions.set(planet.name, polarToCartesian(RADII.planet, angle));
  });

  aspects.forEach((aspect) => {
    const first = planetPositions.get(aspect.a ?? aspect.planet1);
    const second = planetPositions.get(aspect.b ?? aspect.planet2);

    if (!first || !second) {
      return;
    }

    const line = createSvgElement("line", {
      x1: first.x,
      y1: first.y,
      x2: second.x,
      y2: second.y,
      class: `wheel__aspect wheel__aspect--${aspect.type ?? aspect.aspect}`,
    });

    svg.appendChild(line);
  });
}

function createNatalChartWheel(chart) {
  const svg = createSvgElement("svg", {
    viewBox: `0 0 ${SIZE} ${SIZE}`,
    class: "natal-wheel",
    role: "img",
    "aria-label": "Rueda zodiacal de una carta natal",
  });

  if (!chart || typeof chart !== "object") {
    return svg;
  }

  const rawAscendantLongitude = chart.angles?.ascendant?.longitude;

  if (
    rawAscendantLongitude === null ||
    rawAscendantLongitude === undefined ||
    rawAscendantLongitude === ""
  ) {
    return svg;
  }

  const ascendantLongitude = Number(rawAscendantLongitude);

  if (!Number.isFinite(ascendantLongitude)) {
    return svg;
  }

  // Círculos principales
  drawCircle(svg, RADII.zodiacOuter, "wheel__outer-circle");
  drawZodiacRing(svg, ascendantLongitude);
  drawCircle(svg, RADII.houseInner, "wheel__inner-circle");

  // Aspectos: primero, para que queden detrás de los planetas.
  drawAspects(svg, chart.aspects, chart.planets, ascendantLongitude);

  // Casas astrológicas
  drawHouses(svg, chart.houses, ascendantLongitude);

  // Posiciones planetarias
  drawPlanets(svg, chart.planets, ascendantLongitude);

  return svg;
}

export { createNatalChartWheel };
