
export function initContactForm() {
  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#contact-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);

    const getValue = (name) =>
      String(formData.get(name) ?? "").trim();

    const isBookingForm = form.querySelector('[name="service"]') !== null;

    const data = {
      name: getValue("name"),
      email: getValue("email"),
      message: getValue("message"),
      privacy: formData.get("privacy") === "on",
      website: getValue("website"),

      // Campo honeypot antispam
      website: getValue("website"),
    };

    if (isBookingForm) {
      data.service = getValue("service");
      data.timezone = getValue("timezone");
      data.availability = getValue("availability");
    } else {
      data.subject = getValue("subject");
    }

    const requiredFields = isBookingForm
      ? [
          data.name,
          data.email,
          data.service,
          data.timezone,
          data.availability,
          data.message,
        ]
      : [
          data.name,
          data.email,
          data.subject,
          data.message,
        ];

    if (!requiredFields.every(Boolean) || !data.privacy) {
      feedback.className = "natal__message natal__message--error";
      feedback.textContent = "Por favor, completa todos los campos.";
      return;
    }

    const submitButton = form.querySelector('[type="submit"]');

    if (!submitButton) return;

    submitButton.disabled = true;

    feedback.className = "natal__message natal__message--loading";
    feedback.textContent = "Enviando tu solicitud...";

    try {
      const response = await fetch(astrohallApi.contactUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "No se pudo enviar la solicitud."
        );
      }

      feedback.className = "natal__message natal__message--success";
      feedback.textContent = result.message;

      form.reset();

    } catch (error) {
      feedback.className = "natal__message natal__message--error";
      feedback.textContent =
        error.message || "Ha ocurrido un error. Inténtalo más tarde.";

    } finally {
      submitButton.disabled = false;
    }
  });
}
