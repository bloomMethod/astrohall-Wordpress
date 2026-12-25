
<?php
/**
 * Template Name: Formación AstroHall
 */

add_filter('body_class', function ($classes) {
    $classes[] = 'formation-page';
    return $classes;
});

get_header();
?>

<main>

    <!-- HERO -->
    <section class="formation-hero">
        <div class="container formation-hero__inner">
            <div class="formation-hero__content">
                <span class="eyebrow">FORMACIÓN ASTROHALL</span>

                <h1>
                    Aprende a interpretar
                    <em>el lenguaje de los astros</em>
                </h1>

                <p>
                    Acércate a la astrología tradicional, comprende sus fundamentos y
                    descubre nuevas formas de interpretar los símbolos del cielo.
                </p>

                <a href="#formaciones" class="button">
                    Descubrir formaciones
                    <span aria-hidden="true">↗</span>
                </a>
            </div>

            <div class="formation-hero__art" aria-hidden="true">
                <div class="celestial-ring celestial-ring--outer"></div>
                <div class="celestial-ring celestial-ring--middle"></div>
                <div class="celestial-ring celestial-ring--inner"></div>

                <div class="celestial-center">
                    <span>✧</span>
                </div>

                <span class="hero-star hero-star--one">✦</span>
                <span class="hero-star hero-star--two">✧</span>
                <span class="hero-star hero-star--three">✦</span>
                <span class="hero-star hero-star--four">✧</span>
            </div>
        </div>
    </section>

    <!-- INTRODUCCIÓN -->
    <section class="formation-intro">
        <div class="container">
            <span class="eyebrow">UN ESPACIO PARA APRENDER</span>

            <h2>
                Comprender la astrología
                <em>desde sus fundamentos.</em>
            </h2>

            <p>
                La astrología es un lenguaje que se estudia, se relaciona y se
                interpreta. En AstroHall encontrarás formaciones pensadas para
                acercarte a sus conceptos, conocer sus símbolos y avanzar
                progresivamente en su comprensión.
            </p>
        </div>
    </section>

    <!-- CATÁLOGO -->
    <section class="formation-catalog" id="formaciones">
        <div class="container">
            <div class="section-heading">
                <div>
                    <span class="eyebrow">ENCUENTRA TU CAMINO</span>
                    <h2>Explora las <em>formaciones</em></h2>
                </div>

                <p>
                    Elige el contenido que mejor acompañe tu momento de aprendizaje.
                </p>
            </div>

            <div class="formation-grid">

                <!-- CURSO 1 -->
                <article class="formation-card">
                    <div class="formation-card__art art--beginner">
                        <span class="course-level">NIVEL INICIAL</span>
                        <span class="course-symbol">☉</span>
                        <span class="course-caption">LOS PRIMEROS PASOS</span>
                    </div>

                    <div class="formation-card__content">
                        <span class="course-category">FUNDAMENTOS</span>

                        <h3>Astrología desde cero</h3>

                        <p>
                            Una primera aproximación a los conceptos esenciales para
                            comenzar a comprender e interpretar la astrología.
                        </p>

                        <div class="course-details">
                            <span>▧ 5 vídeos</span>
                            <span>◷ Aproximadamente 1 hora</span>
                        </div>

                        <div class="formation-card__bottom">
                            <div>
                                <small>PRECIO ORIENTATIVO</small>
                                <strong>39 €</strong>
                            </div>

                            <a href="<?php echo esc_url(home_url('/contacto/')); ?>">
                                Más información <span>↗</span>
                            </a>
                        </div>
                    </div>
                </article>

                <!-- CURSO 2 -->
                <article class="formation-card">
                    <div class="formation-card__art art--moon">
                        <span class="course-level">NIVEL TEMÁTICO</span>
                        <span class="course-symbol">☽</span>
                        <span class="course-caption">EL MUNDO LUNAR</span>
                    </div>

                    <div class="formation-card__content">
                        <span class="course-category">ASTROLOGÍA Y LUNA</span>

                        <h3>La Luna y las emociones</h3>

                        <p>
                            Una formación dedicada al simbolismo lunar y a su
                            interpretación dentro de la carta natal.
                        </p>

                        <div class="course-details">
                            <span>▧ 7 vídeos</span>
                            <span>◷ 25 min aproximadamente por vídeo</span>
                        </div>

                        <div class="formation-card__bottom">
                            <div>
                                <small>PRECIO ORIENTATIVO</small>
                                <strong>59 €</strong>
                            </div>

                            <a href="<?php echo esc_url(home_url('/contacto/')); ?>">
                                Más información <span>↗</span>
                            </a>
                        </div>
                    </div>
                </article>

                <!-- CURSO 3 -->
                <article class="formation-card">
                    <div class="formation-card__art art--advanced">
                        <span class="course-level">NIVEL AVANZADO</span>
                        <span class="course-symbol">✧</span>
                        <span class="course-caption">PROFUNDIZAR</span>
                    </div>

                    <div class="formation-card__content">
                        <span class="course-category">ESTUDIO AVANZADO</span>

                        <h3>Astrología avanzada</h3>

                        <p>
                            Para profundizar en el estudio astrológico y ampliar
                            herramientas de interpretación.
                        </p>

                        <div class="course-details">
                            <span>▧ 5 vídeos</span>
                            <span>◷ Aproximadamente 1 hora</span>
                        </div>

                        <div class="formation-card__bottom">
                            <div>
                                <small>PRECIO ORIENTATIVO</small>
                                <strong>69 €</strong>
                            </div>

                            <a href="<?php echo esc_url(home_url('/contacto/')); ?>">
                                Más información <span>↗</span>
                            </a>
                        </div>
                    </div>
                </article>

            </div>
        </div>
    </section>

    <!-- METODOLOGÍA -->
    <section class="formation-method">
        <div class="container">
            <div class="method-heading">
                <span class="eyebrow">TU APRENDIZAJE, PASO A PASO</span>
                <h2>Una formación para <em>comprender</em></h2>
                <p>
                    Cada contenido está pensado para acercarte al conocimiento
                    astrológico de manera clara y progresiva.
                </p>
            </div>

            <div class="method-grid">
                <article class="method-item">
                    <span class="method-number">01</span>
                    <div class="method-icon">✧</div>
                    <h3>Aprende los conceptos</h3>
                    <p>
                        Familiarízate con los símbolos, elementos y conceptos que forman
                        parte del lenguaje astrológico.
                    </p>
                </article>

                <article class="method-item">
                    <span class="method-number">02</span>
                    <div class="method-icon">☼</div>
                    <h3>Relaciona los significados</h3>
                    <p>
                        Descubre cómo se conectan los diferentes elementos y qué
                        información aportan en una interpretación.
                    </p>
                </article>

                <article class="method-item">
                    <span class="method-number">03</span>
                    <div class="method-icon">☽</div>
                    <h3>Profundiza a tu ritmo</h3>
                    <p>
                        Avanza por los contenidos y dedica tiempo a comprender cada tema
                        antes de continuar.
                    </p>
                </article>
            </div>
        </div>
    </section>

    <!-- PRESENTACIÓN DE SARA -->
    <section class="formation-teacher">
        <div class="container teacher-layout">
            <div class="teacher-art" aria-hidden="true">
                <div class="teacher-orbit teacher-orbit--one"></div>
                <div class="teacher-orbit teacher-orbit--two"></div>
                <span>✧</span>
            </div>

            <div class="teacher-content">
                <span class="eyebrow">QUIÉN TE ACOMPAÑA</span>

                <h2>Aprende con <em>Sara</em></h2>

                <p>
                    Detrás de AstroHall está Sara, dedicada al estudio y la
                    divulgación de la astrología tradicional.
                </p>

                <p>
                    A través de estas formaciones comparte conocimientos,
                    explicaciones y herramientas para que puedas acercarte a la
                    astrología y desarrollar tu propia comprensión.
                </p>

                <a href="<?php echo esc_url(home_url('/sobre-mi/')); ?>" class="text-link">
                    Conoce más sobre Sara <span>↗</span>
                </a>
            </div>
        </div>
    </section>

    <!-- PREGUNTAS FRECUENTES -->
    <section class="formation-faq">
        <div class="container">
            <div class="faq-heading">
                <span class="eyebrow">ANTES DE EMPEZAR</span>
                <h2>Preguntas <em>frecuentes</em></h2>
            </div>

            <div class="faq-list">
                <details class="faq-item">
                    <summary>¿Necesito conocimientos previos?</summary>
                    <p>
                        No todas las formaciones requieren experiencia previa.
                        Astrología desde cero está pensada como punto de partida. Para
                        las demás, consulta la información de cada curso.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>¿Cómo están organizadas las formaciones?</summary>
                    <p>
                        Las formaciones están organizadas en vídeos, con una duración y
                        un contenido que varían según el curso.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>¿Puedo elegir una formación según mi nivel?</summary>
                    <p>
                        Sí. Puedes comenzar por los fundamentos y después explorar
                        contenidos temáticos o de mayor profundidad.
                    </p>
                </details>

                <details class="faq-item">
                    <summary>
                        ¿Dónde puedo consultar las condiciones de acceso?
                    </summary>
                    <p>
                        Ponte en contacto con AstroHall para conocer los detalles
                        disponibles de cada formación.
                    </p>
                </details>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section class="formation-cta">
        <div class="container">
            <div class="formation-cta__content">
                <span class="eyebrow">EMPIEZA A EXPLORAR</span>

                <h2>
                    El conocimiento comienza
                    <em>con una primera pregunta</em>
                </h2>

                <p>
                    Descubre las formaciones de AstroHall y encuentra el mejor punto
                    de partida para acercarte a la astrología.
                </p>

                <a href="<?php echo esc_url(home_url('/contacto/')); ?>" class="button">
                    Contactar con AstroHall
                    <span aria-hidden="true">↗</span>
                </a>
            </div>
        </div>
    </section>

</main>

<?php get_footer(); ?>
