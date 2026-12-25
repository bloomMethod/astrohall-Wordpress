<!DOCTYPE html>
<html <?php language_attributes(); ?>>

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>

    <?php wp_body_open(); ?>

    <header class="header">
        <div class="container header__container">

            <a href="<?php echo esc_url(home_url('/')); ?>" class="header__logo">
                <span class="header__logo-icon" aria-hidden="true">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="1.2" />
                        <circle cx="24" cy="24" r="9" stroke="currentColor" stroke-width="1.2" />
                        <path d="M24 3V45M3 24H45" stroke="currentColor" stroke-width="1.2" />
                        <path d="M24 13L27 21L35 24L27 27L24 35L21 27L13 24L21 21Z" fill="currentColor" />
                    </svg>
                </span>
                <span>Astrohall</span>
            </a>

            <div class="header__menu" id="primary-navigation">

                <nav class="nav">
                    <ul class="nav__list">

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/')); ?>"
                                class="nav__link <?php echo is_front_page() ? 'active' : ''; ?>"
                                <?php echo is_front_page() ? 'aria-current="page"' : ''; ?>>
                                Inicio
                            </a>
                        </li>

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/servicios/')); ?>"
                                class="nav__link <?php echo is_page('servicios') ? 'active' : ''; ?>"
                                <?php echo is_page('servicios') ? 'aria-current="page"' : ''; ?>>
                                Servicios
                            </a>
                        </li>

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/tienda/')); ?>"
                                class="nav__link <?php echo is_page('tienda') ? 'active' : ''; ?>"
                                <?php echo is_page('tienda') ? 'aria-current="page"' : ''; ?>>
                                Tienda
                            </a>
                        </li>

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/formacion/')); ?>"
                                class="nav__link <?php echo is_page('formacion') ? 'active' : ''; ?>"
                                <?php echo is_page('formacion') ? 'aria-current="page"' : ''; ?>>
                                Formación
                            </a>
                        </li>

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/sobre-mi/')); ?>"
                                class="nav__link <?php echo is_page('sobre-mi') ? 'active' : ''; ?>"
                                <?php echo is_page('sobre-mi') ? 'aria-current="page"' : ''; ?>>
                                Sobre mí
                            </a>
                        </li>

                        <li class="nav__item">
                            <a
                                href="<?php echo esc_url(home_url('/contacto/')); ?>"
                                class="nav__link <?php echo is_page('contacto') ? 'active' : ''; ?>"
                                <?php echo is_page('contacto') ? 'aria-current="page"' : ''; ?>>
                                Contacto
                            </a>
                        </li>

                    </ul>
                </nav>

                <div class="header__actions">



                    <button
                        type="button"
                        class="header__cart"
                        id="cart-toggle"
                        aria-label="<?php esc_attr_e('Abrir carrito', 'astrohall'); ?>"
                        aria-expanded="false"
                        aria-controls="cart-drawer">

                        <span class="header__cart-icon">

                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <path
                                    d="M3 3H5L7.2 14.2C7.4 15.2 8.3 16 9.3 16H18C19 16 19.8 15.3 20 14.3L21 8H6"
                                    stroke="currentColor"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round" />
                                <circle cx="10" cy="20" r="1.3" fill="currentColor" />
                                <circle cx="18" cy="20" r="1.3" fill="currentColor" />
                            </svg>

                            <span
                                class="header__cart-count"
                                id="cart-count"
                                aria-live="polite"
                                aria-label="Artículos en el carrito">
                                <?php
                                echo WC()->cart
                                    ? esc_html(WC()->cart->get_cart_contents_count())
                                    : '0';
                                ?>
                            </span>

                        </span>
                    </button>



                    <a href="<?php echo esc_url(home_url('/servicios/')); ?>" class="header__cta">
                        Agenda una consulta
                    </a>

                </div>
            </div>

            <button
                class="header__menu-toggle"
                type="button"
                aria-label="Abrir menú"
                aria-expanded="false"
                aria-controls="primary-navigation">
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
            </button>

        </div>
    </header>


    <!-- ========================================
         ASTROHALL - CARRITO LATERAL
    ========================================= -->

    <div
        class="cart-overlay"
        id="cart-overlay"
        hidden>
    </div>

    <aside
        class="cart-drawer"
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-hidden="true"
        hidden>

        <!-- Cabecera -->
        <div class="cart-drawer__header">

            <div>
                <span class="cart-drawer__eyebrow">
                    ASTROHALL · TIENDA
                </span>

                <h2 class="cart-drawer__title" id="cart-title">
                    Tu carrito
                </h2>
            </div>

            <button
                class="cart-drawer__close"
                id="cart-close"
                type="button"
                aria-label="Cerrar carrito">

                <span aria-hidden="true">×</span>

            </button>

        </div>

        <!-- Contenido -->
        <div class="cart-drawer__body">

            <div class="cart-empty" id="cart-empty">

                <span class="cart-empty__icon" aria-hidden="true">
                    ✧
                </span>

                <h3>Tu carrito está vacío</h3>

                <p>
                    Todavía no has añadido ningún producto.
                    Descubre todo lo que AstroHall tiene para ti.
                </p>

                <a
                    href="<?php echo esc_url(home_url('/tienda/')); ?>"
                    class="cart-empty__link">

                    Explorar la tienda
                    <span aria-hidden="true">↗</span>

                </a>

            </div>

            <div
                class="cart-items"
                id="cart-items"
                aria-live="polite"
                hidden>
            </div>

        </div>

        <!-- Pie del carrito -->
        <div class="cart-drawer__footer" id="cart-footer" hidden>

            <div class="cart-drawer__subtotal">

                <span>Subtotal</span>

                <strong id="cart-subtotal">
                    0,00 €
                </strong>

            </div>

            <p class="cart-drawer__note">
                Los gastos de envío e impuestos, si corresponden,
                se calcularán al finalizar la compra.
            </p>

            <button
                class="cart-clear"
                id="cart-clear"
                type="button">

                Vaciar carrito

            </button>

            <a
                href="<?php echo esc_url(wc_get_checkout_url()); ?>"
                class="cart-drawer__checkout"
                id="cart-checkout">

                Finalizar compra
                <span aria-hidden="true">↗</span>

            </a>

            <a
                href="<?php echo esc_url(wc_get_cart_url()); ?>"
                class="cart-drawer__continue"
                id="cart-view-full">

                Ver carrito completo

            </a>

            <button
                class="cart-drawer__continue"
                id="cart-continue"
                type="button">

                Seguir explorando

            </button>

        </div>

    </aside>
