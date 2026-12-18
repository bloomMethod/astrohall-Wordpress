<?php

/**
 * Template Name: Tienda AstroHall
 */

add_filter('body_class', function ($classes) {
    $classes[] = 'shop-page';
    return $classes;
});

get_header();
?>

<main class="shop-main">

    <!-- HERO -->
    <section class="shop-hero">
        <div class="container">
            <div class="shop-hero__content">
                <span class="shop-hero__eyebrow">EL ESPACIO ASTROHALL</span>

                <h1 class="shop-hero__title">
                    Un universo de
                    <span>conocimiento</span>
                    a tu alcance
                </h1>

                <p class="shop-hero__description">
                    Consultas, formaciones y recursos para explorar la astrología
                    tradicional con profundidad y claridad.
                </p>

                <a href="#catalogo" class="shop-hero__button">
                    Explorar la tienda
                    <span aria-hidden="true">↓</span>
                </a>
            </div>

            <div class="shop-hero__decoration" aria-hidden="true">
                <span class="shop-hero__symbol">✦</span>
            </div>
        </div>
    </section>

    <!-- INTRODUCCIÓN DE LA TIENDA -->
    <section class="shop-intro" id="catalogo">
        <div class="container">
            <span class="shop-intro__eyebrow">ENCUENTRA LO QUE BUSCAS</span>

            <h2 class="shop-intro__title">Explora la tienda</h2>

            <p class="shop-intro__description">
                Elige cómo quieres acercarte a la astrología: a través de una
                consulta personal, una formación o materiales para aprender a tu
                ritmo.
            </p>

            <nav class="shop-intro__nav" aria-label="Categorías de la tienda">
                <a href="#consultas" class="shop-intro__link">Consultas</a>

                <a href="#formaciones" class="shop-intro__link">
                    Cursos y formaciones
                </a>

                <a href="#productos" class="shop-intro__link">Productos</a>
            </nav>
        </div>
    </section>

    <!-- CONSULTAS ASTROLÓGICAS -->
    <section class="shop-consultations" id="consultas">
        <div class="container">
            <header class="shop-section-header">
                <div class="shop-section-header__main">
                    <span class="shop-section-header__eyebrow">
                        UNA MIRADA PERSONAL
                    </span>

                    <h2 class="shop-section-header__title">
                        Consultas <span>astrológicas</span>
                    </h2>
                </div>

                <a href="<?php echo esc_url(home_url('/servicios/')); ?>" class="shop-section-header__link">
                    Conocer los servicios
                    <span aria-hidden="true">→</span>
                </a>

                <p class="shop-section-header__description">
                    Sesiones individuales para comprender tu carta, explorar ciclos y
                    profundizar en tus relaciones.
                </p>
            </header>


            <?php
            $consultations = wc_get_products([
                'status'   => 'publish',
                'limit'    => -1,
                'category' => ['consultas-astrologicas'],
                'orderby'  => 'date',
                'order'    => 'ASC',
            ]);

            $consultation_details = [
                [
                    'image'       => 'natal',
                    'symbol'      => '☉',
                    'category'    => 'Autoconocimiento',
                    'description' => 'Una lectura de tu mapa natal para comprender sus símbolos y configuraciones.',
                ],
                [
                    'image'       => 'solar',
                    'symbol'      => '☼',
                    'category'    => 'Ciclo anual',
                    'description' => 'Explora los temas y movimientos simbólicos de tu nuevo año personal.',
                ],
                [
                    'image'       => 'synastry',
                    'symbol'      => '♡',
                    'category'    => 'Relaciones',
                    'description' => 'Una lectura comparada de dos cartas para explorar la dinámica de una relación.',
                ],
                [
                    'image'       => 'guidance',
                    'symbol'      => '☽',
                    'category'    => 'Seguimiento',
                    'description' => 'Un espacio de seguimiento para trabajar distintas etapas y preguntas.',
                ],
            ];
            ?>

            <div class="shop-consultations__grid">

                <?php foreach ($consultations as $index => $product) : ?>
                    <?php
                    $details = $consultation_details[$index] ?? $consultation_details[0];
                    ?>

                    <article class="shop-product-card">

                        <div class="shop-product-card__image shop-product-card__image--<?php echo esc_attr($details['image']); ?>">

                            <span class="shop-product-card__symbol" aria-hidden="true">
                                <?php echo esc_html($details['symbol']); ?>
                            </span>

                            <span class="shop-product-card__category">
                                <?php echo esc_html($details['category']); ?>
                            </span>

                        </div>

                        <div class="shop-product-card__content">

                            <h3 class="shop-product-card__title">
                                <?php echo esc_html($product->get_name()); ?>
                            </h3>

                            <p class="shop-product-card__description">
                                <?php echo esc_html($details['description']); ?>
                            </p>

                            <div class="shop-product-card__footer">

                                <span class="shop-product-card__price">
                                    <?php echo wp_kses_post($product->get_price_html()); ?>
                                </span>

                                <a
                                    href="<?php echo esc_url(get_permalink($product->get_id())); ?>"
                                    class="shop-product-card__link">
                                    Ver consulta
                                </a>

                            </div>

                        </div>

                    </article>

                <?php endforeach; ?>

            </div>

        </div>
    </section>

    <!-- CURSOS Y FORMACIONES -->
    <section class="shop-formations" id="formaciones">
        <div class="container">
            <header class="shop-section-header">
                <span class="shop-section-header__eyebrow">
                    APRENDE A TU RITMO
                </span>

                <h2 class="shop-section-header__title">
                    Cursos y <span>formaciones</span>
                </h2>

                <a href="<?php echo esc_url(home_url('/formacion/')); ?>" class="shop-section-header__link">
                    Ver formación
                    <span aria-hidden="true">↗</span>
                </a>

                <p class="shop-section-header__description">
                    Aprende astrología tradicional a través de contenidos
                    audiovisuales diseñados para profundizar en cada tema.
                </p>
            </header>


            <?php
            $formations = wc_get_products([
                'status'   => 'publish',
                'limit'    => -1,
                'category' => ['formaciones-online'],
                'orderby'  => 'date',
                'order'    => 'ASC',
            ]);

            $formation_details = [
                'astrologia-desde-cero' => [
                    'image'       => 'beginner',
                    'level'       => 'PRINCIPIANTE',
                    'symbol'      => '☿',
                    'caption'     => 'LOS FUNDAMENTOS',
                    'description' => 'Una formación para dar tus primeros pasos y conocer las bases de la astrología.',
                    'videos'      => '5 vídeos',
                    'duration'    => '≈ 1 hora',
                ],

                'la-luna-y-las-emociones' => [
                    'image'       => 'moon',
                    'level'       => 'INTERMEDIO / AVANZADO',
                    'symbol'      => '☾',
                    'caption'     => 'LUNA Y EMOCIONES',
                    'description' => 'Profundiza en el simbolismo lunar y su interpretación dentro de la carta.',
                    'videos'      => '7 vídeos',
                    'duration'    => '≈ 25 min cada uno',
                ],

                'astrologia-avanzada' => [
                    'image'       => 'advanced',
                    'level'       => 'AVANZADO',
                    'symbol'      => '✦',
                    'caption'     => 'LECTURA EN PROFUNDIDAD',
                    'description' => 'Un recorrido para ampliar conocimientos y trabajar conceptos avanzados.',
                    'videos'      => '5 vídeos',
                    'duration'    => '≈ 1 hora',
                ],
            ];
            ?>

            <div class="shop-formations__grid">

                <?php foreach ($formations as $index => $product) : ?>

                    <?php
                    $details = $formation_details[$product->get_slug()] ?? null;

                    if (!$details) {
                        continue;
                    }
                    ?>

                    <article class="shop-course-card">

                        <div class="shop-course-card__image shop-course-card__image--<?php echo esc_attr($details['image']); ?>">

                            <span class="shop-course-card__level">
                                <?php echo esc_html($details['level']); ?>
                            </span>

                            <span class="shop-course-card__symbol" aria-hidden="true">
                                <?php echo esc_html($details['symbol']); ?>
                            </span>

                            <span class="shop-course-card__caption">
                                <?php echo esc_html($details['caption']); ?>
                            </span>

                        </div>

                        <div class="shop-course-card__content">

                            <span class="shop-course-card__category">
                                PACK DE VÍDEOS
                            </span>

                            <h3 class="shop-course-card__title">
                                <?php echo esc_html($product->get_name()); ?>
                            </h3>

                            <p class="shop-course-card__description">
                                <?php echo esc_html($details['description']); ?>
                            </p>

                            <ul class="shop-course-card__details">
                                <li><?php echo esc_html($details['videos']); ?></li>
                                <li><?php echo esc_html($details['duration']); ?></li>
                            </ul>

                            <div class="shop-course-card__footer">

                                <span class="shop-course-card__price">
                                    <?php echo wp_kses_post($product->get_price_html()); ?>
                                </span>

                                <a
                                    href="<?php echo esc_url(get_permalink($product->get_id())); ?>"
                                    class="shop-course-card__link">
                                    Ver formación <span aria-hidden="true">↗</span>
                                </a>

                            </div>

                        </div>

                    </article>

                <?php endforeach; ?>

            </div>

        </div>
    </section>

    <!-- PRODUCTOS DIGITALES -->
    <section class="shop-digital" id="productos">
        <div class="container">
            <header class="shop-section-header">
                <span class="shop-section-header__eyebrow">
                    RECURSOS PARA EXPLORAR
                </span>

                <h2 class="shop-section-header__title">
                    Productos <span>y materiales</span>
                </h2>

                <p class="shop-section-header__description">
                    Un espacio preparado para incorporar guías, ebooks, materiales
                    descargables y nuevas propuestas.
                </p>
            </header>

            <div class="shop-digital__content">
                <div class="shop-digital__decoration" aria-hidden="true">
                    <span>✧</span>
                </div>

                <div class="shop-digital__info">
                    <span class="shop-digital__label">PRÓXIMAMENTE</span>

                    <h3 class="shop-digital__title">Nuevos recursos AstroHall</h3>

                    <p class="shop-digital__description">
                        Estamos preparando materiales para que puedas seguir aprendiendo
                        y profundizando a tu manera.
                    </p>
                </div>

                <a href="<?php echo esc_url(home_url('/contacto/')); ?>" class="shop-digital__link">
                    Mantenerme al tanto
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </div>
    </section>

    <!-- CTA DE ORIENTACIÓN -->
    <section class="shop-cta">
        <div class="container">
            <div class="shop-cta__content">
                <span class="shop-cta__eyebrow"> ¿NECESITAS ORIENTACIÓN? </span>

                <h2 class="shop-cta__title">
                    Te ayudamos a encontrar
                    <span>lo que necesitas</span>
                </h2>

                <p class="shop-cta__description">
                    Si no sabes qué consulta o formación elegir, puedes ponerte en
                    contacto con Sara y resolver tus dudas.
                </p>

                <a href="<?php echo esc_url(home_url('/contacto/')); ?>" class="shop-cta__button">
                    Contactar con Sara
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>