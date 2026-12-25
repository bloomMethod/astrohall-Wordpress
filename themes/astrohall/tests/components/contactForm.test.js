import { initContactForm } from "../../assets/js/components/contactForm.js";

describe("initContactForm()", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
    global.fetch = jest.fn();

    global.astrohallApi = {
      contactUrl: "/wp-json/astrohall/v1/contact",
    };
  });

  test("no hace nada si no existe el formulario", () => {
    document.body.innerHTML = `
      <div id="contact-feedback"></div>
    `;

    expect(() => initContactForm()).not.toThrow();
  });

  test("no hace nada si no existe el feedback", () => {
    document.body.innerHTML = `
      <form id="contact-form"></form>
    `;

    expect(() => initContactForm()).not.toThrow();
  });

  test("muestra un error si el formulario no es válido", async () => {
    document.body.innerHTML = `
      <form id="contact-form">
        <input name="name" required>
        <button type="submit">Enviar</button>
      </form>
      <div id="contact-feedback"></div>
    `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    const reportValidity = jest
      .spyOn(form, "reportValidity")
      .mockImplementation(() => false);

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(reportValidity).toHaveBeenCalled();
    expect(feedback.textContent).toBe("");
  });

  test("rechaza el envío si faltan campos obligatorios", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="Sara">
      <input name="email" value="sara@example.com">
      <input name="subject" value="">
      <textarea name="message">Hola</textarea>
      <input type="checkbox" name="privacy" checked>
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(feedback.textContent).toBe("Por favor, completa todos los campos.");

    expect(feedback.className).toBe("natal__message natal__message--error");
  });

  test("rechaza el envío si no se acepta la política de privacidad", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name" value="Sara">
      <input name="email" value="sara@example.com">
      <input name="subject" value="Consulta">
      <textarea name="message">Hola</textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(feedback.textContent).toBe("Por favor, completa todos los campos.");

    expect(feedback.className).toBe("natal__message natal__message--error");
  });

  test("envía correctamente los datos del formulario de contacto", async () => {
    document.body.innerHTML = `
      <form id="contact-form">
        <input name="name">
        <input name="email">
        <input name="subject">
        <textarea name="message"></textarea>
        <input type="checkbox" name="privacy">
        <button type="submit">Enviar</button>
      </form>
      <div id="contact-feedback"></div>
    `;

    global.astrohallApi = {
      contactUrl: "/wp-json/astrohall/v1/contact",
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        message: "Solicitud enviada correctamente.",
      }),
    });

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");
    const submitButton = form.querySelector('[type="submit"]');

    form.querySelector('[name="name"]').value = "Sara";
    form.querySelector('[name="email"]').value = "sara@example.com";
    form.querySelector('[name="subject"]').value = "Consulta astrológica";
    form.querySelector('[name="message"]').value = "Quiero información.";
    form.querySelector('[name="privacy"]').checked = true;

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    expect(submitButton.disabled).toBe(true);
    expect(feedback.textContent).toBe("Enviando tu solicitud...");

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledWith(
      "/wp-json/astrohall/v1/contact",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    );

    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
      name: "Sara",
      email: "sara@example.com",
      subject: "Consulta astrológica",
      message: "Quiero información.",
      privacy: true,
      website: "",
    });

    expect(feedback.textContent).toBe("Solicitud enviada correctamente.");

    expect(feedback.className).toBe("natal__message natal__message--success");

    expect(submitButton.disabled).toBe(false);
    expect(form.querySelector('[name="name"]').value).toBe("");
  });

  test("muestra un error si el servidor rechaza la solicitud", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name">
      <input name="email">
      <input name="subject">
      <textarea name="message"></textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    global.astrohallApi = {
      contactUrl: "/wp-json/astrohall/v1/contact",
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      json: jest.fn().mockResolvedValue({
        message: "Error del servidor.",
      }),
    });

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");
    const submitButton = form.querySelector('[type="submit"]');

    form.querySelector('[name="name"]').value = "Sara";
    form.querySelector('[name="email"]').value = "sara@example.com";
    form.querySelector('[name="subject"]').value = "Consulta";
    form.querySelector('[name="message"]').value = "Hola";
    form.querySelector('[name="privacy"]').checked = true;

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(feedback.textContent).toBe("Error del servidor.");

    expect(feedback.className).toBe("natal__message natal__message--error");

    expect(submitButton.disabled).toBe(false);
  });

  test("muestra un error si falla la conexión con el servidor", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name">
      <input name="email">
      <input name="subject">
      <textarea name="message"></textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    global.astrohallApi = {
      contactUrl: "/wp-json/astrohall/v1/contact",
    };

    global.fetch = jest.fn().mockRejectedValue(new Error("Error de conexión."));

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");
    const submitButton = form.querySelector('[type="submit"]');

    form.querySelector('[name="name"]').value = "Sara";
    form.querySelector('[name="email"]').value = "sara@example.com";
    form.querySelector('[name="subject"]').value = "Consulta";
    form.querySelector('[name="message"]').value = "Hola";
    form.querySelector('[name="privacy"]').checked = true;

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(feedback.textContent).toBe("Error de conexión.");

    expect(feedback.className).toBe("natal__message natal__message--error");

    expect(submitButton.disabled).toBe(false);
  });

  test("envía correctamente los datos del formulario de reserva", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name">
      <input name="email">
      <select name="service">
        <option value="Carta natal">Carta natal</option>
      </select>
      <input name="timezone">
      <input name="availability">
      <textarea name="message"></textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    global.astrohallApi = {
      contactUrl: "/wp-json/astrohall/v1/contact",
    };

    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: jest.fn().mockResolvedValue({
        message: "Reserva enviada correctamente.",
      }),
    });

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    form.querySelector('[name="name"]').value = "Sara";
    form.querySelector('[name="email"]').value = "sara@example.com";
    form.querySelector('[name="service"]').value = "Carta natal";
    form.querySelector('[name="timezone"]').value = "Europe/Paris";
    form.querySelector('[name="availability"]').value = "Por las tardes";
    form.querySelector('[name="message"]').value = "Quiero reservar.";
    form.querySelector('[name="privacy"]').checked = true;

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(fetch).toHaveBeenCalledTimes(1);

    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
      name: "Sara",
      email: "sara@example.com",
      message: "Quiero reservar.",
      privacy: true,
      service: "Carta natal",
      timezone: "Europe/Paris",
      availability: "Por las tardes",
      website: "",
    });

    expect(feedback.textContent).toBe("Reserva enviada correctamente.");

    expect(feedback.className).toBe("natal__message natal__message--success");
  });

  test("rechaza una reserva si falta la zona horaria", async () => {
    document.body.innerHTML = `
    <form id="contact-form">
      <input name="name">
      <input name="email">
      <select name="service">
        <option value="Carta natal">Carta natal</option>
      </select>
      <input name="timezone">
      <input name="availability">
      <textarea name="message"></textarea>
      <input type="checkbox" name="privacy">
      <button type="submit">Enviar</button>
    </form>
    <div id="contact-feedback"></div>
  `;

    const form = document.querySelector("#contact-form");
    const feedback = document.querySelector("#contact-feedback");

    form.querySelector('[name="name"]').value = "Sara";
    form.querySelector('[name="email"]').value = "sara@example.com";
    form.querySelector('[name="service"]').value = "Carta natal";
    form.querySelector('[name="timezone"]').value = "";
    expect(form.querySelector('[name="timezone"]').value).toBe("");
    form.querySelector('[name="availability"]').value = "Por las tardes";
    form.querySelector('[name="message"]').value = "Quiero reservar.";
    form.querySelector('[name="privacy"]').checked = true;

    initContactForm();

    form.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      }),
    );

    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(feedback.textContent).toBe("Por favor, completa todos los campos.");

    expect(feedback.className).toBe("natal__message natal__message--error");

    expect(fetch).not.toHaveBeenCalled();
  });
});
