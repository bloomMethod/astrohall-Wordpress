
export function initTestimonialsSlider() {
  const orbit = document.querySelector(".testimonials__orbit");
  const cards = [...document.querySelectorAll(".testimonial-card")];

  if (!orbit || cards.length === 0) return;

  const total = cards.length;

  let rotation = 0;
  let animationId = null;
  let isVisible = false;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const mobileQuery = window.matchMedia("(max-width: 768px)");

  let radius = mobileQuery.matches ? 120 : 250;

  function updateRadius() {
    radius = mobileQuery.matches ? 120 : 250;
  }

  function render() {
    for (let index = 0; index < total; index++) {
      const card = cards[index];

      const longitude =
        (index / total) * Math.PI * 2 + rotation;

      const x = Math.sin(longitude) * radius;
      const z = Math.cos(longitude) * radius;

      const depth = (z / radius + 1) / 2;

      card.style.transform = `
        translate(-50%, -50%)
        translate3d(${x}px, 0, ${z}px)
        rotateY(${Math.atan2(x, z) * (180 / Math.PI)}deg)
        scale(1)
      `;

      const opacity = depth > 0.5 ? "1" : "0";
      const pointerEvents = depth > 0.75 ? "auto" : "none";
      const zIndex = String(Math.round(depth * 100));

      if (card.style.opacity !== opacity) {
        card.style.opacity = opacity;
      }

      if (card.style.pointerEvents !== pointerEvents) {
        card.style.pointerEvents = pointerEvents;
      }

      if (card.style.zIndex !== zIndex) {
        card.style.zIndex = zIndex;
      }
    }
  }

  function animate() {
    if (!isVisible || document.hidden || reducedMotion.matches) {
      animationId = null;
      return;
    }

    rotation -= 0.0016;

    render();

    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    if (
      animationId !== null ||
      !isVisible ||
      document.hidden ||
      reducedMotion.matches
    ) {
      return;
    }

    animationId = requestAnimationFrame(animate);
  }

  function stopAnimation() {
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;

    if (isVisible) {
      startAnimation();
    } else {
      stopAnimation();
    }
  });

  observer.observe(orbit);

  function handleVisibilityChange() {
    if (document.hidden) {
      stopAnimation();
    } else {
      startAnimation();
    }
  }

  function handleMotionChange() {
    if (reducedMotion.matches) {
      stopAnimation();
    } else {
      startAnimation();
    }
  }

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  mobileQuery.addEventListener("change", updateRadius);
  reducedMotion.addEventListener("change", handleMotionChange);

  render();

  return () => {
    stopAnimation();
    observer.disconnect();

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    mobileQuery.removeEventListener("change", updateRadius);
    reducedMotion.removeEventListener("change", handleMotionChange);
  };
}
