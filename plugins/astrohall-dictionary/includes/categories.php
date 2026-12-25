
<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Procesar la creación de una categoría.
 */
add_action('admin_init', 'astrohall_dictionary_handle_category_form');

function astrohall_dictionary_handle_category_form()
{
    if (! isset($_POST['ah_category_nonce'])) {
        return;
    }

    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta acción.');
    }

    check_admin_referer(
        'ah_save_category',
        'ah_category_nonce'
    );

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_categories';

    $name = sanitize_text_field(
        wp_unslash($_POST['ah_category_name'] ?? '')
    );

    $description = sanitize_textarea_field(
        wp_unslash($_POST['ah_category_description'] ?? '')
    );

    // Generar el slug automáticamente a partir del nombre.
    $slug = sanitize_title($name);

    if (empty($name) || empty($slug)) {
        astrohall_dictionary_redirect_notice('category_invalid');
    }

    // Comprobar que el slug no exista ya.
    $existing_category = $wpdb->get_var(
        $wpdb->prepare(
            "SELECT id FROM $table_name WHERE slug = %s",
            $slug
        )
    );

    if ($existing_category) {
        astrohall_dictionary_redirect_notice('category_exists');
    }

    // Guardar la categoría.
    $result = $wpdb->insert(
        $table_name,
        array(
            'name'        => $name,
            'slug'        => $slug,
            'description' => $description,
        ),
        array(
            '%s',
            '%s',
            '%s',
        )
    );

    if ($result === false) {
        astrohall_dictionary_redirect_notice('category_save_failed');
    }

    // Volver al panel del diccionario mostrando el éxito.
    $redirect_url = add_query_arg(
        array(
            'page'      => 'astrohall-dictionary',
            'cat_saved' => '1',
        ),
        admin_url('admin.php')
    );

    wp_safe_redirect($redirect_url);
    exit;
}
