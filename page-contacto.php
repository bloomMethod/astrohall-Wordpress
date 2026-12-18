<?php

/**
 * Template Name: Contacto AstroHall
 */

add_filter('body_class', function ($classes) {
    $classes[] = 'contact-page';
    return $classes;
});

get_header();
?>

<main class="contact-main">

    <!-- HERO -->
    <section class="contact-hero">
        <div class="contact-hero__stars" aria-hidden="true"></div>

        <div class="container contact-hero__container">
            <div class="contact-hero__content">
                <span class="contact-eyebrow"> EL PRÓXIMO PASO COMIENZA AQUÍ </span>

                <h1 class="contact-hero__title">
                    Hablemos de tu
                    <span>camino astrológico</span>
                </h1>

                <p class="contact-hero__description">
                    Si quieres reservar una consulta, conocer las formaciones o
                    resolver alguna duda, estaré encantada de leerte.
                </p>

                <a class="contact-button contact-button--gold" href="#reservar">
                    Ponerte en contacto
                    <span aria-hidden="true">↓</span>
                </a>
            </div>

            <div class="contact-hero__visual" aria-hidden="true">
                <div class="contact-hero__orbit contact-hero__orbit--outer"></div>
                <div class="contact-hero__orbit contact-hero__orbit--inner"></div>
                <span class="contact-hero__symbol">✧</span>
                <span class="contact-hero__small-star contact-hero__small-star--one">✦</span>
                <span class="contact-hero__small-star contact-hero__small-star--two">·</span>
            </div>
        </div>
    </section>

    <!-- RESERVA / WHATSAPP -->
    <section class="contact-booking" id="reservar">
        <div class="contact-booking__container">
            <header class="contact-section-heading">
                <span class="contact-eyebrow"> RESERVA TU SESIÓN O FORMACIÓN </span>

                <h2>
                    ¿Qué necesitas
                    <span>hoy?</span>
                </h2>

                <p>
                    Para reservar más rápido, escríbeme por WhatsApp. Si no puedes
                    utilizarlo, completa el formulario y te responderé en un plazo de
                    24–48 horas.
                </p>
            </header>

            <div class="contact-booking__grid">

                <!-- WHATSAPP -->
                <article class="contact-option contact-option--featured">
                    <span class="contact-option__icon" aria-hidden="true"> ☏ </span>

                    <span class="contact-option__eyebrow"> RESPUESTA DIRECTA </span>

                    <h3>Reserva por WhatsApp</h3>

                    <p>
                        Cuéntame qué consulta o formación te interesa y coordinaremos
                        los siguientes pasos de forma sencilla.
                    </p>

                    <a
                        class="contact-button contact-button--gold"
                        href="https://wa.me/33768188901?text=Hola%20Sara%2C%20deseo%20una%20consulta.%20Gracias."
                        target="_blank"
                        rel="noopener noreferrer">
                        Reservar por WhatsApp
                        <span aria-hidden="true">↗</span>
                    </a>
                </article>

                <!-- DUDAS -->
                <article class="contact-option">
                    <span class="contact-option__icon" aria-hidden="true"> ✉ </span>

                    <span class="contact-option__eyebrow">
                        ¿TIENES UNA PREGUNTA?
                    </span>

                    <h3>Resuelve tus dudas</h3>

                    <p>
                        Si todavía no sabes qué servicio elegir o necesitas información
                        antes de reservar, puedes escribirme.
                    </p>

                    <a
                        class="contact-button contact-button--outline"
                        href="https://wa.me/33768188901?text=Hola%20Sara%2C%20deseo%20una%20consulta.%20Gracias."
                        target="_blank"
                        rel="noopener noreferrer">
                        Tengo una duda rápida
                        <span aria-hidden="true">↗</span>
                    </a>
                </article>

            </div>

            <p class="contact-booking__note">
                Para agilizar tu reserva, indícame el servicio que te interesa, tu
                disponibilidad y tu zona horaria.
            </p>
        </div>
    </section>

    <!-- FORMULARIO DE RESERVA -->
    <section class="contact-form-section" id="formulario">
        <div class="container contact-form-section__container">

            <!-- INTRODUCCIÓN -->
            <div class="contact-form-section__intro">
                <span class="contact-eyebrow"> SI NO PUEDES USAR WHATSAPP </span>

                <h2>
                    Cuéntame qué tienes
                    <span>en mente</span>
                </h2>

                <p>
                    Completa el formulario con tus datos y tu solicitud. Te responderé
                    en un plazo de 24–48 horas.
                </p>

                <div class="contact-form-section__aside">
                    <span aria-hidden="true">✧</span>

                    <p>
                        Si reservas una Carta Natal, recuerda incluir tu fecha, hora y
                        lugar de nacimiento. Si no conoces la hora exacta, dímelo
                        igualmente.
                    </p>
                </div>
            </div>

            <!-- FORMULARIO -->
            <form class="contact-form" id="contact-form" action="#" method="post">
                <!-- HONEYPOT ANTISPAM -->
                <div class="contact-form__honeypot" aria-hidden="true">
                    <label for="contact-website">No rellenar este campo</label>
                    <input
                        type="text"
                        id="contact-website"
                        name="website"
                        tabindex="-1"
                        autocomplete="off" />
                </div>
                <div class="contact-form__grid">

                    <!-- NOMBRE -->
                    <div class="contact-form__field">
                        <label for="contact-name"> Tu nombre </label>

                        <input
                            id="contact-name"
                            name="name"
                            type="text"
                            placeholder="¿Cómo te llamas?"
                            autocomplete="name"
                            required />
                    </div>

                    <!-- EMAIL -->
                    <div class="contact-form__field">
                        <label for="contact-email"> Tu email </label>

                        <input
                            id="contact-email"
                            name="email"
                            type="email"
                            placeholder="nombre@ejemplo.com"
                            autocomplete="email"
                            required />
                    </div>

                    <!-- SERVICIO -->
                    <div class="contact-form__field contact-form__field--full">
                        <label for="contact-service"> ¿Qué deseas reservar? </label>

                        <select id="contact-service" name="service" required>
                            <option value="" selected disabled>
                                Selecciona una opción
                            </option>

                            <option value="Carta Natal">Carta Natal – 80 €</option>

                            <option value="Revolución Solar">
                                Revolución Solar – 100 €
                            </option>

                            <option value="Sinastría">Sinastría – 120 €</option>

                            <option value="Acompañamiento">Acompañamiento – 120 €</option>

                            <option value="Programa Iniciación 1:1">
                                Programa Iniciación 1:1 – 280 €
                            </option>
                        </select>
                    </div>

                    <!-- ZONA HORARIA -->
                    <div class="contact-form__field">
                        <label for="contact-timezone"> Tu zona horaria / país </label>

                        <input
                            id="contact-timezone"
                            name="timezone"
                            type="text"
                            placeholder="Ej. Francia (CET)"
                            required />
                    </div>

                    <!-- DISPONIBILIDAD -->
                    <div class="contact-form__field">
                        <label for="contact-availability">
                            Disponibilidad (días y horas)
                        </label>

                        <input
                            id="contact-availability"
                            name="availability"
                            type="text"
                            placeholder="Ej. Lunes y miércoles por la tarde"
                            required />
                    </div>

                    <!-- MENSAJE -->
                    <div class="contact-form__field contact-form__field--full">
                        <label for="contact-message"> Tu mensaje </label>

                        <textarea
                            id="contact-message"
                            name="message"
                            rows="6"
                            placeholder="Cuéntame un poco más sobre lo que necesitas..."
                            required></textarea>
                    </div>

                </div>

                <!-- RECORDATORIO CARTA NATAL -->
                <div class="contact-form__reminder">
                    <p>
                        <strong>¿Has elegido Carta Natal?</strong>
                        Recuerda incluir tu fecha, hora y lugar de nacimiento en el
                        mensaje. Si no conoces tu hora de nacimiento, indícamelo
                        igualmente.
                    </p>
                </div>

                <!-- PRIVACIDAD -->
                <div class="contact-form__privacy">
                    <input
                        type="checkbox"
                        id="contact-privacy"
                        name="privacy"
                        required />

                    <label for="contact-privacy">
                        He leído y acepto la
                        <a href="<?php echo esc_url(home_url('/politica-de-privacidad/')); ?>">
                            política de privacidad
                        </a>.
                    </label>
                </div>

                <!-- ENVIAR -->
                <button
                    class="contact-button contact-button--gold contact-form__submit"
                    type="submit">
                    Enviar mi solicitud
                    <span aria-hidden="true">↗</span>
                </button>

                <p
                    class="contact-form__feedback"
                    id="contact-feedback"
                    role="status"
                    aria-live="polite"></p>

                <p class="contact-form__disclaimer">
                    Las solicitudes serán respondidas en un plazo aproximado de 24–48
                    horas.
                </p>

            </form>
        </div>
    </section>

    <!-- REDES SOCIALES -->
    <section class="contact-social">
        <div class="container contact-social__container">
            <span class="contact-eyebrow"> SIGAMOS EN CONTACTO </span>

            <h2>
                También puedes encontrarme
                <span>en redes</span>
            </h2>

            <p>
                Comparto contenido, reflexiones y conocimientos sobre astrología
                tradicional en mis plataformas.
            </p>

            <div class="contact-social__links">

                <!-- TIKTOK -->
                <a
                    href="https://www.tiktok.com/@sarastrologia"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar TikTok de Sara">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M19.6 7.1a5.5 5.5 0 0 1-3.4-1.2v7.5a6.1 6.1 0 1 1-5.2-6V11a2.8 2.8 0 1 0 2 2.7V2h3.2a5.5 5.5 0 0 0 3.4 5.1Z" />
                    </svg>
                    <span>TikTok</span>
                    <span class="contact-social__arrow" aria-hidden="true">↗</span>
                </a>

                <!-- INSTAGRAM -->
                <a
                    href="https://www.instagram.com/sarastrologia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar Instagram de Sara">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle cx="18" cy="6" r="1" class="contact-social__icon-dot" />
                    </svg>
                    <span>Instagram</span>
                    <span class="contact-social__arrow" aria-hidden="true">↗</span>
                </a>

                <!-- YOUTUBE -->
                <a
                    href="https://www.youtube.com/@Sarastrologia"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visitar YouTube de Sara">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.5 15.5v-7l6 3.5Z" />
                    </svg>
                    <span>YouTube</span>
                    <span class="contact-social__arrow" aria-hidden="true">↗</span>
                </a>

            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>