document.addEventListener("DOMContentLoaded", () => {
  const dictionary = document.querySelector(".ah-dictionary");

  if (!dictionary) return;
  const translateLevel = (level) => {
    const levels = {
      beginner: "Principiante",
      intermediate: "Intermedio",
      advanced: "Avanzado",
      expert: "Experto",
    };

    return levels[level] || level;
  };

  const apiUrl = dictionary.dataset.apiUrl;
  const searchInput = dictionary.querySelector("#ah-dictionary-search");
  const categorySelect = dictionary.querySelector("#ah-dictionary-category");
  const levelSelect = dictionary.querySelector("#ah-dictionary-level");
  const resultsContainer = dictionary.querySelector(".ah-dictionary__results");
  const paginationContainer = dictionary.querySelector(
    ".ah-dictionary__pagination",
  );
  const detailContainer = dictionary.querySelector(".ah-dictionary__detail");
  const book = dictionary.querySelector(".ah-dictionary__book");

  if (!apiUrl || !resultsContainer || !paginationContainer || !book) {
    return;
  }

  let isTurningPage = false;
  const mobileMediaQuery = window.matchMedia("(max-width: 500px)");

  const state = {
    search: "",
    categoryId: "",
    level: "",
    perPage: 200,
    spreads: [],
    currentSpread: 0,
  };

  // =========================================
  // CATEGORIES
  // =========================================

  async function loadCategories() {
    if (!categorySelect) return;

    try {
      const response = await fetch(`${apiUrl}categories`);

      if (!response.ok) {
        throw new Error("No se pudieron cargar las categorías.");
      }

      const categories = await response.json();

      categorySelect.innerHTML =
        '<option value="">Todas las categorías</option>';

      categories.forEach((category) => {
        const option = document.createElement("option");

        option.value = category.id;
        option.textContent = category.name;

        categorySelect.appendChild(option);
      });
    } catch (error) {
      console.error(error);
    }
  }

  // =========================================
  // API
  // =========================================

  async function fetchConcepts() {
    const params = new URLSearchParams({
      search: state.search,
      category_id: state.categoryId,
      level: state.level,
      page: 1,
      per_page: state.perPage,
    });

    const response = await fetch(`${apiUrl}concepts?${params}`);

    if (!response.ok) {
      throw new Error("No se pudieron cargar los conceptos.");
    }

    return response.json();
  }

  // =========================================
  // CREATE CONCEPT
  // =========================================

  function createConceptElement(concept) {
    const article = document.createElement("article");

    article.className = "ah-dictionary__concept";

    const title = document.createElement("h3");
    title.className = "ah-dictionary__concept-title";
    title.textContent = concept.title;

    const definition = document.createElement("p");
    definition.className = "ah-dictionary__concept-definition";
    definition.textContent = concept.short_definition || "";

    const category = document.createElement("span");
    category.className = "ah-dictionary__concept-category";
    category.textContent = concept.category_name || "";

    const level = document.createElement("span");
    level.className = "ah-dictionary__concept-level";
    level.textContent = translateLevel(concept.level) || "";

    const button = document.createElement("button");

    button.type = "button";
    button.className = "ah-dictionary__read-button";
    button.textContent = "Leer concepto";

    button.addEventListener("click", () => {
      loadSingleConcept(concept.slug);
    });

    article.append(title, definition, category, level, button);

    return article;
  }

  // =========================================
  // CREATE PAGE
  // =========================================

  function createPage(side, concepts) {
    const page = document.createElement("div");

    page.className = `ah-dictionary__page ah-dictionary__page--${side}`;

    concepts.forEach((concept) => {
      page.appendChild(createConceptElement(concept));
    });

    return page;
  }

  // =========================================
  // MEASURE CONCEPT HEIGHTS
  // =========================================

  function measureConcepts(concepts) {
    const resultsWidth = resultsContainer.getBoundingClientRect().width;

    const pageWidth = Math.floor(
      mobileMediaQuery.matches ? resultsWidth : resultsWidth / 2,
    );

    const measurementPage = document.createElement("div");

    measurementPage.className = "ah-dictionary__page ah-dictionary__page--left";

    Object.assign(measurementPage.style, {
      position: "fixed",
      top: "0",
      left: "-10000px",
      width: `${pageWidth}px`,
      height: "auto",
      minHeight: "0",
      maxHeight: "none",
      overflow: "visible",
      visibility: "hidden",
      pointerEvents: "none",
      display: "block",
    });

    book.appendChild(measurementPage);

    const pageStyles = getComputedStyle(measurementPage);

    const pageHeight =
      parseFloat(getComputedStyle(resultsContainer).height) || 560;

    const availableHeight =
      pageHeight -
      parseFloat(pageStyles.paddingTop) -
      parseFloat(pageStyles.paddingBottom);

    const measurements = concepts.map((concept) => {
      const element = createConceptElement(concept);

      measurementPage.appendChild(element);

      const height = element.getBoundingClientRect().height;

      element.remove();

      return {
        concept,
        height,
      };
    });

    measurementPage.remove();

    return {
      measurements,
      availableHeight,
    };
  }

  // =========================================
  // BUILD VISUAL SPREADS
  // =========================================

  function buildSpreads(concepts) {
    if (!concepts.length) return [];

    const { measurements, availableHeight } = measureConcepts(concepts);

    const spreads = [];

    // DISTRIBUCIÓN MÓVIL: una sola página.
    if (mobileMediaQuery.matches) {
      let currentSpread = {
        left: [],
        right: [],
      };

      let usedHeight = 0;

      measurements.forEach(({ concept, height }) => {
        if (usedHeight > 0 && usedHeight + height > availableHeight) {
          spreads.push(currentSpread);

          currentSpread = {
            left: [],
            right: [],
          };

          usedHeight = 0;
        }

        currentSpread.left.push(concept);
        usedHeight += height;
      });

      if (currentSpread.left.length) {
        spreads.push(currentSpread);
      }
    } else {
      // DISTRIBUCIÓN ESCRITORIO: dos páginas.
      let currentSpread = {
        left: [],
        right: [],
      };

      let currentSide = "left";
      let usedHeight = 0;

      measurements.forEach(({ concept, height }) => {
        if (usedHeight > 0 && usedHeight + height > availableHeight) {
          if (currentSide === "left") {
            currentSide = "right";
          } else {
            spreads.push(currentSpread);

            currentSpread = {
              left: [],
              right: [],
            };

            currentSide = "left";
          }

          usedHeight = 0;
        }

        currentSpread[currentSide].push(concept);
        usedHeight += height;
      });

      if (currentSpread.left.length || currentSpread.right.length) {
        spreads.push(currentSpread);
      }
    }

    console.log(
      "AstroHall Dictionary:",
      concepts.length,
      "conceptos distribuidos en",
      spreads.length,
      "pliegos visuales.",
    );

    return spreads;
  }

  // =========================================
  // LOAD CONCEPTS
  // =========================================

  async function loadConcepts() {
    if (isTurningPage) return;

    try {
      const data = await fetchConcepts();

      state.spreads = buildSpreads(data.results || []);
      state.currentSpread = 0;

      renderSpread(
        state.spreads[0] || {
          left: [],
          right: [],
        },
      );

      renderPagination();
    } catch (error) {
      console.error(error);

      resultsContainer.innerHTML =
        "<p>No se pudieron cargar los conceptos.</p>";
    }
  }

  // =========================================
  // RENDER SPREAD
  // =========================================

  function renderSpread(spread) {
    resultsContainer.innerHTML = "";

    resultsContainer.hidden = false;
    paginationContainer.hidden = false;

    if (detailContainer) {
      detailContainer.hidden = true;
    }

    const isMobile = mobileMediaQuery.matches;

    const leftPage = createPage("left", spread.left);

    if (isMobile) {
      // Móvil: mostrar una sola página.
      resultsContainer.appendChild(leftPage);

      if (state.currentSpread < state.spreads.length - 1) {
        leftPage.appendChild(createSpreadNavigationButton("next"));
      }

      if (state.currentSpread > 0) {
        leftPage.appendChild(createSpreadNavigationButton("previous"));
      }
    } else {
      // Escritorio: conservar las dos páginas.
      const rightPage = createPage("right", spread.right);

      resultsContainer.append(leftPage, rightPage);

      if (state.currentSpread > 0) {
        leftPage.appendChild(createSpreadNavigationButton("previous"));
      }

      if (state.currentSpread < state.spreads.length - 1) {
        rightPage.appendChild(createSpreadNavigationButton("next"));
      }
    }
  }

  // =========================================
  // SPREAD NAVIGATION BUTTONS
  // =========================================

  function createSpreadNavigationButton(direction) {
    const button = document.createElement("button");

    button.type = "button";

    button.className = `ah-dictionary__spread-arrow ah-dictionary__spread-arrow--${direction}`;

    button.textContent = direction === "next" ? "→" : "←";

    button.setAttribute(
      "aria-label",
      direction === "next" ? "Avanzar página" : "Volver a la página anterior",
    );

    button.addEventListener("click", async () => {
      if (isTurningPage) return;

      const targetSpread =
        direction === "next"
          ? state.currentSpread + 1
          : state.currentSpread - 1;

      if (targetSpread < 0 || targetSpread >= state.spreads.length) {
        return;
      }

      // En móvil, navegación directa sin animación.
      if (mobileMediaQuery.matches) {
        state.currentSpread = targetSpread;

        renderSpread(state.spreads[targetSpread]);
        renderPagination();

        return;
      }

      await animatePageTurn(
        direction,
        () => {
          state.currentSpread = targetSpread;

          renderSpread(state.spreads[targetSpread]);
          renderPagination();
        },
        state.spreads[targetSpread],
      );
    });

    return button;
  }

  // =========================================
  // SINGLE CONCEPT
  // =========================================

  async function loadSingleConcept(slug) {
    try {
      const response = await fetch(
        `${apiUrl}concepts/${encodeURIComponent(slug)}`,
      );

      if (!response.ok) {
        throw new Error("No se pudo cargar el concepto.");
      }

      const concept = await response.json();

      renderSingleConcept(concept);
    } catch (error) {
      console.error(error);
    }
  }

  function renderSingleConcept(concept) {
    if (!detailContainer) return;

    detailContainer.innerHTML = "";

    // Página izquierda.
    const leftPage = document.createElement("section");
    leftPage.className =
      "ah-dictionary__detail-page ah-dictionary__detail-page--left";

    // Página derecha.
    const rightPage = document.createElement("section");
    rightPage.className =
      "ah-dictionary__detail-page ah-dictionary__detail-page--right";

    // Botón para volver a la biblioteca.
    const backButton = createBackButton();

    // Título.
    const title = document.createElement("h2");
    title.className = "ah-dictionary__detail-title";
    title.textContent = concept.title;

    // Categoría y nivel.
    const metadata = document.createElement("div");
    metadata.className = "ah-dictionary__detail-meta";

    const category = document.createElement("span");
    category.textContent = concept.category_name || "";

    const level = document.createElement("span");

    const levelTranslations = {
      beginner: "Principiante",
      intermediate: "Intermedio",
      advanced: "Avanzado",
      expert: "Experto",
    };

    level.textContent = levelTranslations[concept.level] || concept.level || "";

    metadata.append(category, level);

    // Definición.
    const definition = document.createElement("div");
    definition.className = "ah-dictionary__detail-definition";
    definition.textContent = concept.definition || "";

    // Desarrollo completo.
    const content = document.createElement("div");
    content.className = "ah-dictionary__detail-content";
    content.textContent = concept.content || "";

    // Indicador de desplazamiento vertical.
    const scrollIndicator = document.createElement("button");
    scrollIndicator.type = "button";
    scrollIndicator.className = "ah-dictionary__scroll-indicator";
    scrollIndicator.textContent = "↓";
    scrollIndicator.setAttribute("aria-label", "Desplazarse hacia abajo");
    scrollIndicator.title = "Desplazarse hacia abajo";

    scrollIndicator.addEventListener("click", () => {
      detailContainer.scrollBy({
        top: 180,
        behavior: "smooth",
      });
    });

    // Organizar las páginas según el dispositivo.
    if (mobileMediaQuery.matches) {
      // Móvil: todo el contenido en una sola página vertical.
      leftPage.append(
        backButton,
        title,
        metadata,
        definition,
        content,
        scrollIndicator,
      );

      detailContainer.appendChild(leftPage);
    } else {
      // Escritorio: conservar las dos páginas.
      leftPage.append(backButton, title, metadata, definition);
      rightPage.append(content, scrollIndicator);

      detailContainer.append(leftPage, rightPage);
    }
    // Mostrar la flecha solamente si existe desplazamiento.
    requestAnimationFrame(() => {
      scrollIndicator.hidden =
        detailContainer.scrollHeight <= detailContainer.clientHeight + 2;
    });

    detailContainer.hidden = false;
    resultsContainer.hidden = true;
    paginationContainer.hidden = true;

    if (mobileMediaQuery.matches) {
      detailContainer.classList.remove("is-visible");
      detailContainer.style.animation = "none";
    } else {
      detailContainer.style.animation = "";

      detailContainer.classList.remove("is-visible");

      void detailContainer.offsetWidth;

      detailContainer.classList.add("is-visible");
    }
  }

  function createBackButton() {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "ah-dictionary__back-button";
    button.textContent = "Volver a la biblioteca";

    button.addEventListener("click", () => {
      detailContainer.hidden = true;

      resultsContainer.hidden = false;
      paginationContainer.hidden = false;

      // Reiniciar las animaciones.
      resultsContainer.classList.remove("is-returning");
      paginationContainer.classList.remove("is-returning");

      // Forzar el reinicio de la animación.
      void resultsContainer.offsetWidth;

      // Mostrar suavemente la biblioteca.
      resultsContainer.classList.add("is-returning");
      paginationContainer.classList.add("is-returning");
    });

    return button;
  }

  // =========================================
  // PAGE TURN ANIMATION
  // =========================================

  function animatePageTurn(direction, onComplete, newSpread) {
    const isMobile = mobileMediaQuery.matches;

    const originalPage = isMobile
      ? dictionary.querySelector(".ah-dictionary__page--left")
      : direction === "next"
        ? dictionary.querySelector(".ah-dictionary__page--right")
        : dictionary.querySelector(".ah-dictionary__page--left");

    if (!originalPage) {
      return Promise.resolve();
    }

    isTurningPage = true;

    const targetSide = isMobile
      ? "left"
      : direction === "next"
        ? "right"
        : "left";

    const underPage = createPage(targetSide, newSpread[targetSide]);

    underPage.classList.add("ah-dictionary__under-page");

    book.appendChild(underPage);

    const sheet = document.createElement("div");

    sheet.className = `ah-dictionary__turn-sheet ah-dictionary__turn-sheet--${direction}`;

    const front = document.createElement("div");
    front.className =
      "ah-dictionary__turn-face ah-dictionary__turn-face--front";

    const back = document.createElement("div");
    back.className = "ah-dictionary__turn-face ah-dictionary__turn-face--back";

    const frontContent = originalPage.cloneNode(true);

    frontContent.classList.add("ah-dictionary__turn-content");

    frontContent
      .querySelectorAll(".ah-dictionary__spread-arrow")
      .forEach((arrow) => arrow.remove());

    front.appendChild(frontContent);

    sheet.append(front, back);
    book.appendChild(sheet);

    originalPage.style.visibility = "hidden";

    return new Promise((resolve) => {
      let fallback;

      function finishAnimation() {
        sheet.removeEventListener("animationend", finishAnimation);
        clearTimeout(fallback);

        try {
          originalPage.style.visibility = "";

          underPage.remove();

          if (typeof onComplete === "function") {
            onComplete();
          }
        } catch (error) {
          console.error("Error al actualizar las páginas:", error);
        } finally {
          sheet.remove();
          isTurningPage = false;
          resolve();
        }
      }

      sheet.addEventListener("animationend", finishAnimation, {
        once: true,
      });

      fallback = setTimeout(finishAnimation, 850);
    });
  }

  // =========================================
  // PAGINATION
  // =========================================

  function renderPagination() {
    paginationContainer.innerHTML = "";

    const totalSpreads = state.spreads.length;

    if (totalSpreads <= 1) return;

    const previousButton = document.createElement("button");

    previousButton.type = "button";
    previousButton.textContent = "Anterior";
    previousButton.disabled = state.currentSpread <= 0;

    previousButton.addEventListener("click", async () => {
      if (isTurningPage || state.currentSpread <= 0) return;

      const targetSpread = state.currentSpread - 1;

      if (mobileMediaQuery.matches) {
        state.currentSpread = targetSpread;
        renderSpread(state.spreads[targetSpread]);
        renderPagination();
        return;
      }

      await animatePageTurn(
        "previous",
        () => {
          state.currentSpread = targetSpread;

          renderSpread(state.spreads[targetSpread]);
          renderPagination();
        },
        state.spreads[targetSpread],
      );
    });

    const pageIndicator = document.createElement("span");

    pageIndicator.textContent = `Pagina ${state.currentSpread + 1} de ${totalSpreads}`;

    const nextButton = document.createElement("button");

    nextButton.type = "button";
    nextButton.textContent = "Siguiente";

    nextButton.disabled = state.currentSpread >= totalSpreads - 1;

    nextButton.addEventListener("click", async () => {
      if (isTurningPage || state.currentSpread >= totalSpreads - 1) {
        return;
      }

      const targetSpread = state.currentSpread + 1;

      if (mobileMediaQuery.matches) {
        state.currentSpread = targetSpread;
        renderSpread(state.spreads[targetSpread]);
        renderPagination();
        return;
      }

      await animatePageTurn(
        "next",
        () => {
          state.currentSpread = targetSpread;

          renderSpread(state.spreads[targetSpread]);
          renderPagination();
        },
        state.spreads[targetSpread],
      );
    });

    paginationContainer.append(previousButton, pageIndicator, nextButton);
  }

  // =========================================
  // FILTERS
  // =========================================

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value.trim();
      loadConcepts();
    });
  }

  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      state.categoryId = categorySelect.value;
      loadConcepts();
    });
  }

  if (levelSelect) {
    levelSelect.addEventListener("change", () => {
      state.level = levelSelect.value;
      loadConcepts();
    });
  }

  // =========================================
  // INITIALIZATION
  // =========================================

  async function init() {
    await loadCategories();
    await loadConcepts();
  }

  init();

  // =========================================
  // BOOK COVER OPENING
  // =========================================

  function initDictionaryCover() {
    const cover = dictionary.querySelector(".ah-dictionary__cover");

    if (!cover || !book) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      book.classList.add("is-open");
      dictionary.classList.add("is-open");

      cover.remove();

      return;
    }

    let openingStarted = false;
    let openingTimer = null;
    let openingFinished = false;
    let fallbackTimer = null;

    function finishOpening() {
      if (openingFinished) return;

      openingFinished = true;

      window.clearTimeout(fallbackTimer);

      cover.remove();

      book.classList.add("is-open");
      dictionary.classList.add("is-open");
    }

    function handleCoverTransition(event) {
      if (event.target !== cover || event.propertyName !== "transform") {
        return;
      }

      cover.removeEventListener("transitionend", handleCoverTransition);

      finishOpening();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting &&
            entry.intersectionRatio >= 0.6 &&
            !openingStarted
          ) {
            openingTimer = window.setTimeout(() => {
              if (openingStarted) return;

              openingStarted = true;

              observer.disconnect();

              cover.addEventListener("transitionend", handleCoverTransition);

              fallbackTimer = window.setTimeout(() => {
                cover.removeEventListener(
                  "transitionend",
                  handleCoverTransition,
                );

                finishOpening();
              }, 900);

              cover.classList.add("is-opening");
            }, 3500);
          } else if (!entry.isIntersecting && !openingStarted) {
            window.clearTimeout(openingTimer);
            openingTimer = null;
          }
        });
      },
      {
        threshold: 0.6,
      },
    );

    observer.observe(book);
  }

  // =========================================
  // START COVER INITIALIZATION
  // =========================================

  initDictionaryCover();
});
