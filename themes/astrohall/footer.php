
<footer class="footer">
    <div class="container footer__container">

        <div class="footer__top">

            <a href="<?php echo esc_url(home_url('/')); ?>" class="footer__logo">

                <span class="footer__logo-icon" aria-hidden="true">
                    <svg
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="1.2"/>
                        <circle cx="24" cy="24" r="9" stroke="currentColor" stroke-width="1.2"/>
                        <path d="M24 3V45M3 24H45" stroke="currentColor" stroke-width="1.2"/>
                        <path d="M24 13L27 21L35 24L27 27L24 35L21 27L13 24L21 21Z" fill="currentColor"/>
                    </svg>
                </span>

                <span>Astrohall</span>

            </a>

            <p class="footer__tagline">
                Un espacio para descubrir, aprender y conectar con la astrología.
            </p>

            <nav class="footer__nav" aria-label="Navegación del pie de página">

                <a href="<?php echo esc_url(home_url('/servicios/')); ?>">Servicios</a>

                <a href="<?php echo esc_url(home_url('/tienda/')); ?>">Tienda</a>

                <a href="<?php echo esc_url(home_url('/contacto/')); ?>">Contacto</a>

            </nav>

        </div>

        <div class="footer__bottom">

            <p>
                © <?php echo esc_html(wp_date('Y')); ?> AstroHall · Todos los derechos reservados.
            </p>

            <p class="footer__light">
                Desarrollado por bloomMethod
            </p>

        </div>

    </div>
</footer>

<div class="cart-overlay" id="cart-overlay" hidden></div>

<aside
    class="cart-drawer"
    id="cart-drawer"
    role="dialog"
    aria-modal="true"
    aria-labelledby="cart-title"
    aria-hidden="true"
    hidden
>
    <!-- CABECERA -->
    <div class="cart-drawer__header">
        <div>
            <span class="cart-drawer__eyebrow">ASTROHALL · TIENDA</span>

            <h2 class="cart-drawer__title" id="cart-title">Tu carrito</h2>
        </div>

        <button
            class="cart-drawer__close"
            id="cart-close"
            type="button"
            aria-label="Cerrar carrito"
        >
            <span aria-hidden="true">×</span>
        </button>
    </div>

    <!-- PRODUCTOS -->
    <div class="cart-drawer__body">

        <div class="cart-empty" id="cart-empty">
            <span class="cart-empty__icon" aria-hidden="true">✧</span>

            <h3>Tu carrito está vacío</h3>

            <p>
                Todavía no has añadido ningún producto. Descubre todo lo que
                AstroHall tiene para ti.
            </p>

            <a href="<?php echo esc_url(home_url('/tienda/')); ?>" class="cart-empty__link">
                Explorar la tienda
                <span aria-hidden="true">↗</span>
            </a>
        </div>

        <!-- LISTA DE PRODUCTOS -->
        <div class="cart-items" id="cart-items" aria-live="polite" hidden>
            <!-- JavaScript insertará aquí los productos -->
        </div>

    </div>

    <!-- RESUMEN -->
    <div class="cart-drawer__footer" id="cart-footer" hidden>

        <div class="cart-drawer__subtotal">
            <span>Subtotal</span>
            <strong id="cart-subtotal">0,00 €</strong>
        </div>

        <p class="cart-drawer__note">
            Los gastos de envío e impuestos, si corresponden, se calcularán al
            finalizar la compra.
        </p>

        <button class="cart-clear" id="cart-clear" type="button">
            Vaciar carrito
        </button>

        <button
            class="cart-drawer__checkout"
            id="cart-checkout"
            type="button"
            disabled
        >
            Finalizar compra
            <span aria-hidden="true">↗</span>
        </button>

        <button class="cart-drawer__continue" id="cart-continue" type="button">
            Seguir explorando
        </button>

    </div>
</aside>


<!-- ACCESOS FLOTANTES -->
<div class="floating-widgets">

    <!-- DICCIONARIO ASTROLÓGICO -->
    <a
        href="<?php echo esc_url(home_url('/diccionario-astrologico/')); ?>"
        class="dictionary-float"
        aria-label="Explorar el diccionario astrológico de AstroHall"
        title="Diccionario astrológico"
    >
        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
    </a>

    <!-- WHATSAPP FLOTANTE -->
    <div class="whatsapp-widget">

        <span
            class="whatsapp-widget__message"
            data-message="¿Tienes alguna pregunta? Escríbenos..."
        ></span>

        <a
            href="https://wa.me/33768188901?text=Hola%20Sara%2C%20deseo%20una%20consulta.%20Gracias."
            class="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar con AstroHall por WhatsApp"
        >
            <i class="fa-brands fa-whatsapp"></i>
        </a>

    </div>

</div>


<?php wp_footer(); ?>

</body>
</html>
