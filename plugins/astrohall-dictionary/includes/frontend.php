<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Registrar el shortcode del diccionario.
 */
add_shortcode(
    'astrohall_dictionary',
    'astrohall_dictionary_render'
);

/**
 * Cargar los archivos CSS y JavaScript.
 */
function astrohall_dictionary_enqueue_assets()
{
    wp_enqueue_style(
        'astrohall-dictionary',
        plugins_url(
            '../assets/css/dictionary.css',
            __FILE__
        ),
        array(),
        '1.0.0'
    );

    wp_enqueue_script(
        'astrohall-dictionary',
        plugins_url(
            '../assets/js/dictionary.js',
            __FILE__
        ),
        array(),
        '1.0.0',
        true
    );
}

/**
 * Generar la estructura HTML del diccionario.
 */
function astrohall_dictionary_render()
{
    astrohall_dictionary_enqueue_assets();

    $api_url = rest_url('astrohall-dictionary/v1/');

    ob_start();
?>

    <section
        class="ah-dictionary"
        data-api-url="<?php echo esc_url($api_url); ?>">

        <header class="ah-dictionary__header">

            <p class="ah-dictionary__eyebrow">
                ASTROHALL · BIBLIOTECA ASTROLÓGICA
            </p>

            <h1 class="ah-dictionary__title">
                Conocimiento General
            </h1>

            <p class="ah-dictionary__description">
                Explora los conceptos, símbolos y fundamentos
                de la astrología tradicional.
            </p>

        </header>

        <div class="ah-dictionary__toolbar">

            <div class="ah-dictionary__search">

                <label for="ah-dictionary-search">
                    Buscar un concepto
                </label>

                <input
                    type="search"
                    id="ah-dictionary-search"
                    placeholder="Ej. Cuadratura, Saturno, Casas...">

            </div>

            <div class="ah-dictionary__filters">

                <div>
                    <label for="ah-dictionary-category">
                        Categoría
                    </label>

                    <select id="ah-dictionary-category">
                        <option value="">
                            Todas las categorías
                        </option>
                    </select>
                </div>

                <div>
                    <label for="ah-dictionary-level">
                        Nivel
                    </label>

                    <select id="ah-dictionary-level">
                        <option value="">
                            Todos los niveles
                        </option>
                        <option value="beginner">Principiante</option>
                        <option value="intermediate">Intermedio</option>
                        <option value="advanced">Avanzado</option>
                        <option value="expert">Experto</option>
                    </select>
                </div>

            </div>

        </div>

        <!-- LIBRO ASTROLÓGICO -->

        <div class="ah-dictionary__book">

            <!-- Portada del libro -->
            <div class="ah-dictionary__cover" aria-hidden="true">

                <div class="ah-dictionary__cover-frame">

                    <span class="ah-dictionary__cover-ornament">
                        ✦
                    </span>

                    <div class="ah-dictionary__cover-center">

                        <svg
                            class="ah-dictionary__cover-flower"
                            viewBox="-4 -4 128 128"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true">

                            <defs>
                                <circle id="ah-flower-inner" cx="60" cy="40" r="20" />
                                <circle id="ah-flower-outer" cx="60" cy="20" r="20" />
                                <circle id="ah-flower-diagonal" cx="77.32" cy="30" r="20" />

                                <g id="ah-flower-outer-ring">
                                    <use href="#ah-flower-outer" />
                                    <use href="#ah-flower-diagonal" />
                                </g>
                            </defs>

                            <g fill="none" stroke-linecap="round">

                                <!-- Contorno claro de los círculos negros -->
                                <g stroke="#c4a9e3" stroke-width="4">
                                    <use href="#ah-flower-outer-ring" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(60 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(120 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(180 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(240 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(300 60 60)" />
                                </g>

                                <!-- Círculos negros -->
                                <g stroke="#08080c" stroke-width="2.2">
                                    <use href="#ah-flower-outer-ring" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(60 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(120 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(180 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(240 60 60)" />
                                    <use href="#ah-flower-outer-ring" transform="rotate(300 60 60)" />
                                </g>

                                <!-- Círculos blancos -->
                                <g stroke="#ffffff" stroke-width="1.5">
                                    <circle cx="60" cy="60" r="20" />
                                    <use href="#ah-flower-inner" />
                                    <use href="#ah-flower-inner" transform="rotate(60 60 60)" />
                                    <use href="#ah-flower-inner" transform="rotate(120 60 60)" />
                                    <use href="#ah-flower-inner" transform="rotate(180 60 60)" />
                                    <use href="#ah-flower-inner" transform="rotate(240 60 60)" />
                                    <use href="#ah-flower-inner" transform="rotate(300 60 60)" />
                                </g>

                            </g>
                        </svg>

                        <span class="ah-dictionary__cover-brand">
                            ASTROHALL
                        </span>

                        <span class="ah-dictionary__cover-divider"></span>

                        <span class="ah-dictionary__cover-title">
                            Diccionario Astrológico
                        </span>

                    </div>

                    <span class="ah-dictionary__cover-ornament">
                        ✦
                    </span>

                </div>

            </div>

            <!-- Lomo del libro -->
            <div
                class="ah-dictionary__book-spine"
                aria-hidden="true">
            </div>

            <!-- Páginas del diccionario -->
            <div
                class="ah-dictionary__results"
                id="ah-dictionary-results"
                aria-live="polite">

                <p>Preparando la biblioteca...</p>

            </div>

            <!-- Detalle del concepto -->
            <article
                class="ah-dictionary__detail"
                id="ah-dictionary-detail"
                hidden>
            </article>

        </div>

        <nav
            class="ah-dictionary__pagination"
            id="ah-dictionary-pagination"
            aria-label="Paginación del diccionario">
        </nav>

    </section>

<?php

    return ob_get_clean();
}
