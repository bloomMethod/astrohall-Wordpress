
export function initBookingForm() {
  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#contact-feedback");

  if (!form || !feedback) return;

  // ========================================
  // ELEMENTOS DEL FORMULARIO
  // ========================================

  const submitButton = form.querySelector('[type="submit"]');

  // ========================================
  // ENVÍO DEL FORMULARIO
  // ========================================

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Validación HTML nativa
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Recuperar los datos
    const formData = new FormData(form);

    const data = {
      name: formData.get("name").trim(),
      email: formData.get("email").trim(),
      service: formData.get("service"),
      timezone: formData.get("timezone").trim(),
      availability: formData.get("availability").trim(),
      message: formData.get("message").trim(),
      privacy: formData.get("privacy") === "on",
    };

    // ========================================
    // VALIDACIONES ADICIONALES
    // ========================================

    if (
      !data.name ||
      !data.email ||
      !data.service ||
      !data.timezone ||
      !data.availability ||
      !data.message ||
      !data.privacy
    ) {
      showFeedback(
        "Por favor, completa todos los campos y acepta la política de privacidad.",
        "error",
      );

      return;
    }

    // ========================================
    // CONFIRMACIÓN PROVISIONAL
    // ========================================

    console.log("Solicitud de reserva:", data);

    showFeedback(
      "Tu solicitud ha sido validada correctamente. El envío estará disponible próximamente.",
      "success",
    );
  });

  // ========================================
  // MOSTRAR MENSAJES
  // ========================================

  function showFeedback(message, type) {
    feedback.textContent = message;

    feedback.classList.remove("is-error", "is-success");
    feedback.classList.add(`is-${type}`);
  }

  // ========================================
  // LIMPIAR MENSAJES AL EDITAR
  // ========================================

  form.addEventListener("input", clearFeedback);
  form.addEventListener("change", clearFeedback);

  function clearFeedback() {
    feedback.textContent = "";
    feedback.classList.remove("is-error", "is-success");
  }
}
