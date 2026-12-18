import { createNatalChartWheel } from "./natalChartWheel.js";

export function renderNatalChart(chart, received) {
  const container = document.createElement("div");
  container.classList.add("natal__chart");

  if (!chart || typeof chart !== "object") {
    return container;
  }

  // ========================================
  // ENCABEZADO
  // ========================================

  const title = document.createElement("h2");
  title.classList.add("natal__chart-title");
  title.textContent = "Tu carta natal";

  const subtitle = document.createElement("p");
  subtitle.classList.add("natal__chart-subtitle");
  subtitle.textContent = `${received.date} · ${received.time} · ${received.place}`;

  container.append(title, subtitle);

  // ========================================
  // RUEDA ZODIACAL
  // ========================================

  const wheel = createNatalChartWheel(chart);

  const wheelContainer = document.createElement("div");
  wheelContainer.classList.add("natal__wheel-container");

  wheelContainer.appendChild(wheel);

  container.appendChild(wheelContainer);

  // ========================================
  // LEYENDA DE ASPECTOS
  // ========================================

  const legend = document.createElement("div");
  legend.classList.add("natal__aspect-legend");

  const aspectTypes = [
    { name: "Trígono", className: "trine" },
    { name: "Cuadratura", className: "square" },
    { name: "Sextil", className: "sextile" },
    { name: "Oposición", className: "opposition" },
  ];

  aspectTypes.forEach((aspect) => {
    const item = document.createElement("div");
    item.classList.add("natal__aspect-item");

    const line = document.createElement("span");
    line.classList.add(
      "natal__aspect-line",
      `natal__aspect-line--${aspect.className}`,
    );

    const label = document.createElement("span");
    label.textContent = aspect.name;

    item.append(line, label);
    legend.appendChild(item);
  });

  container.appendChild(legend);

  // ========================================
  // RESUMEN: SOL, LUNA Y ASCENDENTE
  // ========================================

  const summary = document.createElement("div");
  summary.classList.add("natal__summary");

  const sun = chart.planets?.find((planet) => planet.name === "Sun");
  const moon = chart.planets?.find((planet) => planet.name === "Moon");
  const ascendant = chart.angles?.ascendant;

  const mainPoints = [
    { title: "Sol", sign: translateSign(sun?.sign) },
    { title: "Luna", sign: translateSign(moon?.sign) },
    { title: "Ascendente", sign: translateSign(ascendant?.sign) },
  ];

  mainPoints.forEach((point) => {
    const card = document.createElement("article");
    card.classList.add("natal__summary-card");

    const heading = document.createElement("h3");
    heading.textContent = point.title;

    const value = document.createElement("p");
    value.textContent = point.sign || "No disponible";

    card.append(heading, value);
    summary.appendChild(card);
  });

  container.appendChild(summary);

  // ========================================
  // POSICIONES PLANETARIAS
  // ========================================

  const planetsSection = document.createElement("section");
  planetsSection.classList.add("natal__result-section");

  const planetsTitle = document.createElement("h3");
  planetsTitle.textContent = "Posiciones planetarias";

  const planetsList = document.createElement("div");
  planetsList.classList.add("natal__planets-list");

  const planets = Array.isArray(chart.planets) ? chart.planets : [];

  planets.forEach((planet) => {
    const item = document.createElement("article");
    item.classList.add("natal__planet-item");

    const name = document.createElement("h4");
    name.textContent = translatePlanet(planet.name);

    const sign = document.createElement("p");
    sign.textContent = translateSign(planet.sign);

    const details = document.createElement("p");

    details.textContent =
      `${formatDegreeMinute(planet.degreeInSign)} · ` +
      `Casa ${planet.house ?? "—"}`;

    const retrograde = document.createElement("p");
    retrograde.textContent = planet.retrograde ? "Retrógrado" : "Directo";

    item.append(name, sign, details, retrograde);
    planetsList.appendChild(item);
  });

  planetsSection.append(planetsTitle, planetsList);
  container.appendChild(planetsSection);

  // ========================================
  // LAS 12 CASAS ASTROLÓGICAS
  // ========================================

  const housesSection = document.createElement("section");
  housesSection.classList.add("natal__result-section");

  const housesTitle = document.createElement("h3");
  housesTitle.textContent = "Las 12 casas astrológicas";

  const housesList = document.createElement("div");
  housesList.classList.add("natal__houses-list");

  const houses = Array.isArray(chart.houses) ? chart.houses : [];

  houses.forEach((house) => {
    const item = document.createElement("article");
    item.classList.add("natal__house-item");

    const number = document.createElement("h4");
    number.textContent = `Casa ${house.number}`;

    const sign = document.createElement("p");
    sign.textContent = translateSign(house.sign);

    const cusp = document.createElement("p");
    cusp.textContent =
      house.cusp != null
        ? `Longitud: ${Number(house.cusp).toFixed(2)}°`
        : "Longitud no disponible";

    item.append(number, sign, cusp);
    housesList.appendChild(item);
  });

  housesSection.append(housesTitle, housesList);
  container.appendChild(housesSection);

  // ========================================
  // ASPECTOS PLANETARIOS
  // ========================================

  const aspectsSection = document.createElement("section");
  aspectsSection.classList.add("natal__result-section");

  const aspectsTitle = document.createElement("h3");
  aspectsTitle.textContent = "Aspectos planetarios";

  const aspectsList = document.createElement("div");
  aspectsList.classList.add("natal__aspects-list");

  const aspects = Array.isArray(chart.aspects) ? chart.aspects : [];

  aspects.forEach((aspect) => {
    const item = document.createElement("article");
    item.classList.add("natal__aspect-item");

    const planets = document.createElement("h4");
    planets.textContent = `${translatePlanet(aspect.planet1)} — ${translatePlanet(aspect.planet2)}`;

    const type = document.createElement("p");
    type.textContent = translateAspect(aspect.aspect);

    const orb = document.createElement("p");
    orb.textContent =
      aspect.orb != null
        ? `Orbe: ${Number(aspect.orb).toFixed(2)}°`
        : "Orbe no disponible";

    const phase = document.createElement("p");

    const phases = {
      applying: "Aplicativo",
      separating: "Separativo",
    };

    phase.textContent =
      phases[aspect.phase] || aspect.phase || "Fase no disponible";

    item.append(planets, type, orb, phase);
    aspectsList.appendChild(item);
  });

  aspectsSection.append(aspectsTitle, aspectsList);
  container.appendChild(aspectsSection);

  // ========================================
  // ELEMENTOS Y MODALIDADES
  // ========================================

  const balanceSection = document.createElement("section");
  balanceSection.classList.add("natal__result-section");

  const balanceTitle = document.createElement("h3");
  balanceTitle.textContent = "Equilibrio de tu carta natal";

  const balanceContainer = document.createElement("div");
  balanceContainer.classList.add("natal__balance");

  // CUATRO ELEMENTOS

  const elementsGroup = document.createElement("div");
  elementsGroup.classList.add("natal__balance-group");

  const elementsTitle = document.createElement("h4");
  elementsTitle.textContent = "Los cuatro elementos";

  const elementsList = document.createElement("div");
  elementsList.classList.add("natal__balance-list");

  const elements = chart.elements || {};

  const elementsTotal = Object.values(elements).reduce(
    (total, value) => total + Number(value),
    0,
  );

  Object.entries(elements).forEach(([name, value]) => {
    const item = document.createElement("div");
    item.classList.add("natal__balance-item");

    const label = document.createElement("p");
    label.textContent = elementNames[name] || name;

    const count = document.createElement("span");
    count.textContent = value;

    const track = document.createElement("div");
    track.classList.add("natal__balance-track");

    const fill = document.createElement("div");
    fill.classList.add("natal__balance-fill");

    fill.style.width =
      elementsTotal > 0 ? `${(Number(value) / elementsTotal) * 100}%` : "0%";

    track.appendChild(fill);
    item.append(label, count, track);
    elementsList.appendChild(item);
  });

  elementsGroup.append(elementsTitle, elementsList);

  // TRES MODALIDADES

  const qualitiesGroup = document.createElement("div");
  qualitiesGroup.classList.add("natal__balance-group");

  const qualitiesTitle = document.createElement("h4");
  qualitiesTitle.textContent = "Las tres modalidades";

  const qualitiesList = document.createElement("div");
  qualitiesList.classList.add("natal__balance-list");

  const qualities = chart.qualities || {};

  const qualitiesTotal = Object.values(qualities).reduce(
    (total, value) => total + Number(value),
    0,
  );

  Object.entries(qualities).forEach(([name, value]) => {
    const item = document.createElement("div");
    item.classList.add("natal__balance-item");

    const label = document.createElement("p");
    label.textContent = qualityNames[name] || name;

    const count = document.createElement("span");
    count.textContent = value;

    const track = document.createElement("div");
    track.classList.add("natal__balance-track");

    const fill = document.createElement("div");
    fill.classList.add("natal__balance-fill");

    fill.style.width =
      qualitiesTotal > 0 ? `${(Number(value) / qualitiesTotal) * 100}%` : "0%";

    track.appendChild(fill);
    item.append(label, count, track);
    qualitiesList.appendChild(item);
  });

  qualitiesGroup.append(qualitiesTitle, qualitiesList);

  balanceContainer.append(elementsGroup, qualitiesGroup);

  balanceSection.append(balanceTitle, balanceContainer);
  container.appendChild(balanceSection);

  // ========================================
  // ATRIBUCIÓN COSMYDAY
  // ========================================

  const attribution = document.createElement("p");
  attribution.classList.add("natal__attribution");

  attribution.append("Cálculos astrológicos realizados con el apoyo de ");

  const attributionLink = document.createElement("a");
  attributionLink.href = "https://cosmyday.com";
  attributionLink.textContent = "CosmyDay";
  attributionLink.target = "_blank";
  attributionLink.rel = "noopener noreferrer";

  attribution.appendChild(attributionLink);
  container.appendChild(attribution);

  return container;
}

// ========================================
// TRADUCCIONES ASTROLÓGICAS
// ========================================

const planetNames = {
  Sun: "Sol",
  Moon: "Luna",
  Mercury: "Mercurio",
  Venus: "Venus",
  Mars: "Marte",
  Jupiter: "Júpiter",
  Saturn: "Saturno",
  Uranus: "Urano",
  Neptune: "Neptuno",
  Pluto: "Plutón",
  Chiron: "Quirón",
  TrueNode: "Nodo Norte",
  NorthNode: "Nodo Norte",
  SouthNode: "Nodo Sur",
  PartOfFortune: "Parte de la Fortuna",
};

const zodiacSigns = {
  Aries: "Aries",
  Taurus: "Tauro",
  Gemini: "Géminis",
  Cancer: "Cáncer",
  Leo: "Leo",
  Virgo: "Virgo",
  Libra: "Libra",
  Scorpio: "Escorpio",
  Sagittarius: "Sagitario",
  Capricorn: "Capricornio",
  Aquarius: "Acuario",
  Pisces: "Piscis",
};

const aspectNames = {
  conjunction: "Conjunción",
  opposition: "Oposición",
  trine: "Trígono",
  square: "Cuadratura",
  sextile: "Sextil",
  quincunx: "Quincuncio",
};

const elementNames = {
  Fire: "Fuego",
  Earth: "Tierra",
  Air: "Aire",
  Water: "Agua",
};

const qualityNames = {
  Cardinal: "Cardinal",
  Fixed: "Fija",
  Mutable: "Mutable",
};

function translatePlanet(name) {
  return planetNames[name] || name;
}

function translateSign(sign) {
  return zodiacSigns[sign] || sign || "No disponible";
}

function translateAspect(aspect) {
  return aspectNames[aspect?.toLowerCase()] || aspect || "No disponible";
}

// ========================================
// FORMATO DE GRADOS Y MINUTOS
// ========================================

function formatDegreeMinute(value) {
  if (
    value === null ||
    value === undefined ||
    !Number.isFinite(Number(value))
  ) {
    return "Grado no disponible";
  }

  let degrees = Math.floor(Number(value));
  let minutes = Math.round((Number(value) - degrees) * 60);

  if (minutes === 60) {
    degrees += 1;
    minutes = 0;
  }

  return `${degrees}° ${String(minutes).padStart(2, "0")}′`;
}

export function initNatalChart() {
  const form = document.querySelector(".natal__form");
  const results = document.querySelector("#natal-results");
  const searchPlaceButton = document.querySelector("#search-birth-place");
  const placeInput = document.querySelector("#birth-place");
  const placeResults = document.querySelector("#birth-place-results");

  let selectedPlace = null;
  let isSubmitting = false;

  const showPlaceMessage = (message, type = "info") => {
    const notice = document.createElement("p");

    notice.classList.add("natal__message");
    notice.classList.add(`natal__message--${type}`);
    notice.textContent = message;

    placeResults.replaceChildren(notice);
  };

  if (!form || !results || !placeInput || !searchPlaceButton || !placeResults) {
    return;
  }

  const dateInput = document.querySelector("#birth-date");
  const timeInput = document.querySelector("#birth-time");

  const submitButton = form.querySelector('button[type="submit"]');

  // ========================================
  // BÚSQUEDA DEL LUGAR DE NACIMIENTO
  // ========================================

  searchPlaceButton.addEventListener("click", async () => {
    const search = placeInput.value.trim();

    if (!search) {
      showPlaceMessage("Escribe una ciudad para buscarla.", "info");
      return;
    }

    showPlaceMessage("Buscando ciudades...", "loading");

    searchPlaceButton.disabled = true;

    try {
      const url = new URL("https://nominatim.openstreetmap.org/search");

      url.search = new URLSearchParams({
        q: search,
        format: "jsonv2",
        addressdetails: "1",
        limit: "5",
        "accept-language": "es",
      });

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("No se pudieron buscar las ciudades.");
      }

      const places = await response.json();

      if (!Array.isArray(places)) {
        throw new Error("Ha ocurrido un error durante la búsqueda.");
      }

      if (places.length === 0) {
        showPlaceMessage("No se encontraron ciudades.", "error");
        return;
      }

      placeResults.replaceChildren();

      places.forEach((place) => {
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("natal__place-option");
        button.textContent = place.display_name;

        button.addEventListener("click", () => {
          const latitude = Number(place.lat);
          const longitude = Number(place.lon);

          if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 ||
            latitude > 90 ||
            longitude < -180 ||
            longitude > 180
          ) {
            showPlaceMessage(
              "La ciudad seleccionada tiene coordenadas inválidas.",
              "error",
            );
            return;
          }

          selectedPlace = {
            name: place.display_name,
            latitude,
            longitude,
          };

          placeInput.value = place.display_name;

          placeResults.replaceChildren();

          showPlaceMessage("Lugar seleccionado correctamente.", "success");
        });

        placeResults.appendChild(button);
      });
    } catch (error) {
      console.error("Error al buscar la ciudad:", error);

      showPlaceMessage(
        error.message || "Ha ocurrido un error durante la búsqueda.",
        "error",
      );
    } finally {
      searchPlaceButton.disabled = false;
    }
  });

  placeInput.addEventListener("input", () => {
    selectedPlace = null;
    placeResults.replaceChildren();
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    if (!selectedPlace) {
      const notice = document.createElement("p");

      notice.classList.add("natal__message", "natal__message--error");
      notice.textContent =
        "Primero debes buscar y seleccionar tu ciudad de nacimiento.";

      results.replaceChildren(notice);

      placeInput.focus();
      return;
    }
    if (!dateInput.value || !timeInput.value) {
      results.textContent =
        "Por favor, introduce tu fecha y hora de nacimiento.";

      return;
    }
    const timeValue = timeInput.value.trim();

    const isValidTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(timeValue);

    if (!isValidTime) {
      results.textContent = "La hora de nacimiento no es válida.";
      return;
    }
    const dateParts = dateInput.value.split("-").map(Number);

    const [year, month, day] = dateParts;

    const birthDate = new Date(`${dateInput.value}T00:00:00`);
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const isValidDate =
      dateParts.length === 3 &&
      Number.isInteger(year) &&
      Number.isInteger(month) &&
      Number.isInteger(day) &&
      birthDate.getFullYear() === year &&
      birthDate.getMonth() === month - 1 &&
      birthDate.getDate() === day;

    if (!isValidDate) {
      results.textContent = "La fecha de nacimiento no es válida.";
      return;
    }

    if (birthDate > today) {
      results.textContent = "La fecha de nacimiento no puede ser futura.";
      return;
    }

    const birthData = {
      date: dateInput.value,
      time: timeInput.value,
      place: selectedPlace.name,
      latitude: selectedPlace.latitude,
      longitude: selectedPlace.longitude,
    };

    const notice = document.createElement("p");

    notice.classList.add("natal__message", "natal__message--loading");
    notice.textContent = "Preparando la carta natal...";

    results.replaceChildren(notice);

    isSubmitting = true;
    submitButton.disabled = true;

    try {
      const response = await fetch(astrohallApi.natalChartUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(birthData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "No se pudieron enviar los datos.",
        );
      }

      results.replaceChildren(renderNatalChart(data.chart, data.received));
    } catch (error) {
      console.error("Error en la carta natal:", error);

      results.textContent =
        error.message || "Ha ocurrido un error al preparar la carta natal.";
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
    }
  });
}
