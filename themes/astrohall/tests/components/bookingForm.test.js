import { initBookingForm } from "../../assets/js/components/bookingForm.js";

describe("initBookingForm()", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  test("no hace nada si el formulario no existe", () => {
    expect(() => initBookingForm()).not.toThrow();
  });
  test("no hace nada si el elemento feedback no existe", () => {
    document.body.innerHTML = `
    <form id="contact-form"></form>
  `;

    expect(() => initBookingForm()).not.toThrow();
  });
  test("detiene el envío si el formulario no supera la validación HTML", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" required>
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");
    const reportValidity = jest
      .spyOn(form, "reportValidity")
      .mockReturnValue(false);

    jest.spyOn(form, "checkValidity").mockReturnValue(false);

    initBookingForm();

    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );

    expect(reportValidity).toHaveBeenCalled();
    expect(document.querySelector("#contact-feedback").textContent).toBe("");
  });
  test("muestra un error si faltan campos obligatorios", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="">
      <input name="email" value="sara@example.com">
      <select name="service">
        <option value="">Selecciona un servicio</option>
      </select>
      <input name="timezone" value="Europe/Paris">
      <input name="availability" value="Mañanas">
      <textarea name="message">Consulta</textarea>
      <input type="checkbox" name="privacy" checked>
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");

    jest.spyOn(form, "checkValidity").mockReturnValue(true);

    initBookingForm();

    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );

    const feedback = document.querySelector("#contact-feedback");

    expect(feedback.textContent).toContain("completa todos los campos");
    expect(feedback.classList.contains("is-error")).toBe(true);
  });
  test("rechaza el formulario si no se acepta la política de privacidad", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="Sara">
      <input name="email" value="sara@example.com">
      <select name="service">
        <option value="Carta natal" selected>Carta natal</option>
      </select>
      <input name="timezone" value="Europe/Paris">
      <input name="availability" value="Mañanas">
      <textarea name="message">Quiero reservar una consulta.</textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");

    jest.spyOn(form, "checkValidity").mockReturnValue(true);

    initBookingForm();

    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );

    const feedback = document.querySelector("#contact-feedback");

    expect(feedback.textContent).toContain("política de privacidad");
    expect(feedback.classList.contains("is-error")).toBe(true);
  });
  test("muestra un mensaje de éxito cuando la reserva es válida", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="Sara">
      <input name="email" value="sara@example.com">
      <select name="service">
        <option value="Carta natal" selected>Carta natal</option>
      </select>
      <input name="timezone" value="Europe/Paris">
      <input name="availability" value="Mañanas">
      <textarea name="message">Quiero reservar una consulta.</textarea>
      <input type="checkbox" name="privacy" checked>
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    jest.spyOn(form, "checkValidity").mockReturnValue(true);

    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});

    initBookingForm();

    form.dispatchEvent(
      new Event("submit", { bubbles: true, cancelable: true }),
    );

    expect(consoleSpy).toHaveBeenCalledWith(
      "Solicitud de reserva:",
      expect.objectContaining({
        name: "Sara",
        email: "sara@example.com",
        service: "Carta natal",
        timezone: "Europe/Paris",
        availability: "Mañanas",
        message: "Quiero reservar una consulta.",
        privacy: true,
      }),
    );

    expect(feedback.classList.contains("is-success")).toBe(true);
    expect(feedback.textContent).toContain("validada correctamente");

    consoleSpy.mockRestore();
  });
  test("limpia el mensaje de feedback cuando el usuario modifica el formulario", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="Sara">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback" class="is-error">
      Error de prueba
    </div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    initBookingForm();

    form.dispatchEvent(new Event("input", { bubbles: true }));

    expect(feedback.textContent).toBe("");
    expect(feedback.classList.contains("is-error")).toBe(false);
    expect(feedback.classList.contains("is-success")).toBe(false);
  });
  test("limpia el mensaje de feedback cuando cambia un campo", () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <select name="service">
        <option value="Carta natal">Carta natal</option>
      </select>
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback" class="is-success">
      Reserva validada
    </div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    initBookingForm();

    form.dispatchEvent(new Event("change", { bubbles: true }));

    expect(feedback.textContent).toBe("");
    expect(feedback.classList.contains("is-error")).toBe(false);
    expect(feedback.classList.contains("is-success")).toBe(false);
  });
});
