
<?php

// ========================================
// ASTROHALL - CONFIGURACIÓN DEL TEMA
// ========================================

function astrohall_setup()
{

    // Permitir que WordPress gestione el título
    add_theme_support('title-tag');

    // Compatibilidad con WooCommerce
    add_theme_support('woocommerce');


    // Permitir imágenes destacadas
    add_theme_support('post-thumbnails');

    // Permitir logotipo personalizado
    add_theme_support('custom-logo');

    // Permitir HTML5
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script'
    ));
}

add_action('after_setup_theme', 'astrohall_setup');


// ========================================
// ASTROHALL - CARGAR ESTILOS Y SCRIPTS
// ========================================

function astrohall_enqueue_assets()
{

    // CSS principal del tema
    wp_enqueue_style(
        'astrohall-style',
        get_stylesheet_uri(),
        array(),
        wp_get_theme()->get('Version')
    );

    // CSS compilado de AstroHall
    wp_enqueue_style(
        'astrohall-main',
        get_template_directory_uri() . '/assets/css/styles.css',
        array('astrohall-style'),
        wp_get_theme()->get('Version')
    );


    // JavaScript principal de AstroHall
    wp_enqueue_script(
        'astrohall-main',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        wp_get_theme()->get('Version'),
        true
    );

    wp_localize_script(
        'astrohall-main',
        'astrohallApi',
        array(
            // API de AstroHall
            'natalChartUrl' => esc_url_raw(
                rest_url('astrohall/v1/natal-chart')
            ),

            'contactUrl' => esc_url_raw(
                rest_url('astrohall/v1/contact')
            ),

            // API del carrito WooCommerce
            'cartApiUrl' => esc_url_raw(
                rest_url('wc/store/v1/cart')
            ),

            'cartApiNonce' => wp_create_nonce('wc_store_api'),

            // URLs de WooCommerce
            'cartUrl' => esc_url_raw(
                wc_get_cart_url()
            ),

            'checkoutUrl' => esc_url_raw(
                wc_get_checkout_url()
            ),

            'shopUrl' => esc_url_raw(
                wc_get_page_permalink('shop')
            )
        )
    );
}

add_action('wp_enqueue_scripts', 'astrohall_enqueue_assets');

// ========================================
// ASTROHALL - GOOGLE FONTS
// ========================================

function astrohall_enqueue_fonts()
{

    wp_enqueue_style(
        'astrohall-google-fonts',
        'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap',
        array(),
        null
    );
}

add_action('wp_enqueue_scripts', 'astrohall_enqueue_fonts');


// Cargar Font Awesome 6.5.2
function astrohall_enqueue_fontawesome()
{

    wp_enqueue_style(
        'astrohall-fontawesome',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css',
        array(),
        '6.5.2'
    );
}

add_action('wp_enqueue_scripts', 'astrohall_enqueue_fontawesome');


// ========================================
// ASTROHALL - API DE CARTA NATAL
// ========================================

require_once get_template_directory() . '/inc/natal-chart-api.php';


require_once get_template_directory() . '/inc/contact-form-api.php';



// Cargar main.js como módulo ES
function astrohall_add_module_type($tag, $handle, $src)
{

    if ('astrohall-main' === $handle) {
        return '<script type="module" src="' . esc_url($src) . '"></script>';
    }

    return $tag;
}

add_filter('script_loader_tag', 'astrohall_add_module_type', 10, 3);


/**
 * Corrige las URL de srcset según el dominio actual.
 * Compatible con LocalWP, Live Link y producción.
 */
function astrohall_fix_image_srcset($sources)
{

    if (empty($sources) || !is_array($sources)) {
        return $sources;
    }

    $current_host = $_SERVER['HTTP_HOST'] ?? '';

    if (empty($current_host)) {
        return $sources;
    }

    foreach ($sources as $width => $source) {

        if (empty($source['url'])) {
            continue;
        }

        $image_path = wp_parse_url($source['url'], PHP_URL_PATH);

        if (!$image_path) {
            continue;
        }

        $sources[$width]['url'] = esc_url(
            set_url_scheme(
                'https://' . $current_host . $image_path
            )
        );
    }

    return $sources;
}


/**
 * ASTROHALL - Corrección de imágenes WooCommerce
 *
 * Evita que el checkout utilice srcset con URLs
 * pertenecientes a otro dominio.
 *
 * Compatible con LocalWP, Live Link y producción.
 */

function astrohall_fix_store_api_cart_images(
    $product_images,
    $cart_item,
    $cart_item_key
) {

    if (empty($product_images) || !is_array($product_images)) {
        return $product_images;
    }

    foreach ($product_images as $image) {

        if (!is_object($image)) {
            continue;
        }

        // Evitar srcset de dominios externos o locales.
        $image->srcset = '';
        $image->sizes = '';

        // Corregir también las miniaturas del checkout.
        $image->thumbnail_srcset = '';
        $image->thumbnail_sizes = '';
    }

    return $product_images;
}

add_filter(
    'woocommerce_store_api_cart_item_images',
    'astrohall_fix_store_api_cart_images',
    10,
    3
);


/**
 * AstroHall V2 - Redirección de consultas y formaciones a PayPal.
 */

// Texto del botón en las fichas individuales.
add_filter('woocommerce_product_single_add_to_cart_text', function ($text) {
    return 'Añadir al carrito';
});

// Redirección a PayPal.
add_action('template_redirect', function () {

    if (!is_product() || !isset($_POST['add-to-cart'])) {
        return;
    }

    $product_id = absint($_POST['add-to-cart']);

    // Enlaces de pago PayPal por ID de producto WooCommerce.
    $paypal_links = array(

        // CONSULTAS
        26 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=2BZSZMDKWEE9W',
        28 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=6APBBBAAEV5KC',
        29 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=DKDUFNWMB7PD2',
        30 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LFRUPFE6VPS3J',

        // CURSOS Y FORMACIONES
        31 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=FPRBCRC3JG33G',
        32 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=MQGA4FNMCELV8',
        33 => 'https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=EYQJM7V3PD5VE',

    );

    // Obtener el enlace correspondiente.
    $paypal_url = $paypal_links[$product_id] ?? '';

    // Redirigir al pago.
    if (!empty($paypal_url)) {
        wp_redirect($paypal_url);
        exit;
    }
});

// ========================================
// ASTROHALL - META DESCRIPCIONES SEO
// ========================================

function astrohall_meta_description()
{

    $description = '';

    // Página de inicio
    if (is_front_page()) {

        $description = 'Descubre la astrología tradicional con Sara de AstroHall. Consultas de carta natal, revolución solar, sinastría y acompañamiento astrológico.';

    // Servicios
    } elseif (is_page_template('page-services.php')) {

        $description = 'Descubre los servicios de AstroHall: carta natal, revolución solar, sinastría y acompañamiento astrológico personalizado.';

    // Tienda
    }  elseif (is_shop() || is_page_template('page-tienda.php')) {

    $description = 'Explora la tienda de AstroHall y descubre cursos, formaciones y recursos para profundizar en el conocimiento astrológico.';

    // Formación
    } elseif (is_page_template('page-formacion.php')) {

        $description = 'Descubre las formaciones de AstroHall y profundiza en la astrología tradicional con un aprendizaje guiado y personalizado.';

    // Sobre mí
    } elseif (is_page_template('page-sobre-mi.php')) {

        $description = 'Conoce a Sara, creadora de AstroHall, y descubre su enfoque de la astrología tradicional y el acompañamiento astrológico.';

    // Contacto
    } elseif (is_page_template('page-contacto.php')) {

        $description = 'Contacta con AstroHall para resolver tus dudas o solicitar una consulta astrológica personalizada con Sara.';

    // Productos individuales
    } elseif (is_product()) {

        $description = get_the_excerpt();

    // Otras páginas
    } elseif (is_singular()) {

        $description = get_the_excerpt();
    }

    // Limpiar y limitar la descripción
    $description = wp_strip_all_tags($description);
    $description = trim($description);

    if (!empty($description)) {

        $description = wp_trim_words($description, 30, '');

        echo '<meta name="description" content="' . esc_attr($description) . '">' . "\n";
    }
}

add_action('wp_head', 'astrohall_meta_description', 1);