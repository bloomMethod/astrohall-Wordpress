
<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Redirigir al panel mostrando un aviso.
 */
function astrohall_dictionary_redirect_notice($notice)
{
    $redirect_url = add_query_arg(
        array(
            'page'      => 'astrohall-dictionary',
            'ah_notice' => $notice,
        ),
        admin_url('admin.php')
    );

    wp_safe_redirect($redirect_url);
    exit;
}


/**
 * Validar la categoría seleccionada.
 *
 * Devuelve:
 * - NULL si no se seleccionó ninguna categoría.
 * - El ID si la categoría existe.
 * - FALSE si el ID no es válido.
 */
function astrohall_dictionary_validate_category_id($value)
{
    $value = sanitize_text_field(wp_unslash($value));

    if ($value === '') {
        return null;
    }

    $category_id = absint($value);

    if (! $category_id) {
        return false;
    }

    global $wpdb;

    $categories_table = $wpdb->prefix . 'ah_categories';

    $existing_category = $wpdb->get_var(
        $wpdb->prepare(
            "SELECT id FROM $categories_table WHERE id = %d",
            $category_id
        )
    );

    if (! $existing_category) {
        return false;
    }

    return $category_id;
}


/**
 * Procesar la creación de un concepto.
 */
add_action('admin_init', 'astrohall_dictionary_handle_form');

function astrohall_dictionary_handle_form()
{
    if (! isset($_POST['ah_concept_nonce'])) {
        return;
    }

    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta operación.');
    }

    if (
        ! wp_verify_nonce(
            sanitize_text_field(wp_unslash($_POST['ah_concept_nonce'])),
            'ah_save_concept'
        )
    ) {
        wp_die('Error de seguridad. Recarga la página e inténtalo de nuevo.');
    }

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_concepts';

    $title = sanitize_text_field(wp_unslash($_POST['ah_title'] ?? ''));

    $slug_input = isset($_POST['ah_slug'])
        ? sanitize_title(wp_unslash($_POST['ah_slug']))
        : '';

    $slug = $slug_input !== ''
        ? $slug_input
        : sanitize_title($title);

    $definition = sanitize_textarea_field(
        wp_unslash($_POST['ah_definition'] ?? '')
    );

    $content = sanitize_textarea_field(
        wp_unslash($_POST['ah_content'] ?? '')
    );

    $category_id = astrohall_dictionary_validate_category_id(
        $_POST['ah_category_id'] ?? ''
    );

    $allowed_levels = array(
        'beginner',
        'intermediate',
        'advanced',
        'expert',
    );

    $allowed_statuses = array(
        'draft',
        'published',
    );

    $level = sanitize_text_field(
        wp_unslash($_POST['ah_level'] ?? 'beginner')
    );

    $status = sanitize_text_field(
        wp_unslash($_POST['ah_status'] ?? 'draft')
    );

    if (
        $title === '' ||
        $definition === '' ||
        $content === '' ||
        $category_id === false ||
        ! in_array($level, $allowed_levels, true) ||
        ! in_array($status, $allowed_statuses, true)
    ) {
        astrohall_dictionary_redirect_notice('concept_invalid');
    }

    $existing_concept = $wpdb->get_var(
        $wpdb->prepare(
            "SELECT id FROM $table_name WHERE slug = %s",
            $slug
        )
    );

    if ($existing_concept) {
        astrohall_dictionary_redirect_notice('concept_slug_exists');
    }

    $result = $wpdb->insert(
        $table_name,
        array(
            'category_id' => $category_id,
            'title'       => $title,
            'slug'        => $slug,
            'definition'  => $definition,
            'content'     => $content,
            'level'       => $level,
            'status'      => $status,
        ),
        array(
            '%d',
            '%s',
            '%s',
            '%s',
            '%s',
            '%s',
            '%s',
        )
    );

    if ($result === false) {
        astrohall_dictionary_redirect_notice('concept_save_failed');
    }

    wp_safe_redirect(
        admin_url('admin.php?page=astrohall-dictionary&saved=1')
    );

    exit;
}


/**
 * Procesar la actualización de un concepto.
 */
add_action('admin_init', 'astrohall_dictionary_handle_update');

function astrohall_dictionary_handle_update()
{
    if (! isset($_POST['ah_concept_id'])) {
        return;
    }

    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta operación.');
    }

    if (
        ! isset($_POST['ah_update_nonce']) ||
        ! wp_verify_nonce(
            sanitize_text_field(wp_unslash($_POST['ah_update_nonce'])),
            'ah_update_concept'
        )
    ) {
        wp_die('Error de seguridad. Recarga la página.');
    }

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_concepts';

    $id = absint($_POST['ah_concept_id']);

    $title = sanitize_text_field(wp_unslash($_POST['ah_title'] ?? ''));
    $slug = sanitize_title(wp_unslash($_POST['ah_slug'] ?? ''));

    $definition = sanitize_textarea_field(
        wp_unslash($_POST['ah_definition'] ?? '')
    );

    $content = sanitize_textarea_field(
        wp_unslash($_POST['ah_content'] ?? '')
    );

    $category_id = astrohall_dictionary_validate_category_id(
        $_POST['ah_category_id'] ?? ''
    );

    $level = sanitize_text_field(wp_unslash($_POST['ah_level'] ?? ''));
    $status = sanitize_text_field(wp_unslash($_POST['ah_status'] ?? ''));

    $allowed_levels = array(
        'beginner',
        'intermediate',
        'advanced',
        'expert',
    );

    $allowed_statuses = array(
        'draft',
        'published',
    );

    if (
        ! $id ||
        $title === '' ||
        $slug === '' ||
        $definition === '' ||
        $content === '' ||
        $category_id === false ||
        ! in_array($level, $allowed_levels, true) ||
        ! in_array($status, $allowed_statuses, true)
    ) {
        astrohall_dictionary_redirect_notice('concept_update_invalid');
    }

    $existing_slug = $wpdb->get_var(
        $wpdb->prepare(
            "SELECT id FROM $table_name WHERE slug = %s AND id != %d",
            $slug,
            $id
        )
    );

    if ($existing_slug) {
        astrohall_dictionary_redirect_notice('concept_update_slug_exists');
    }

    $result = $wpdb->update(
        $table_name,
        array(
            'category_id' => $category_id,
            'title'       => $title,
            'slug'        => $slug,
            'definition'  => $definition,
            'content'     => $content,
            'level'       => $level,
            'status'      => $status,
        ),
        array(
            'id' => $id,
        ),
        array(
            '%d',
            '%s',
            '%s',
            '%s',
            '%s',
            '%s',
            '%s',
        ),
        array('%d')
    );

    if ($result === false) {
        astrohall_dictionary_redirect_notice('concept_update_failed');
    }

    wp_safe_redirect(
        admin_url('admin.php?page=astrohall-dictionary&updated=1')
    );

    exit;
}


/**
 * Procesar la eliminación de un concepto.
 */
add_action('admin_init', 'astrohall_dictionary_handle_delete');

function astrohall_dictionary_handle_delete()
{
    if (! isset($_POST['ah_delete_concept_id'])) {
        return;
    }

    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta operación.');
    }

    $id = absint($_POST['ah_delete_concept_id']);

    if (! $id) {
        astrohall_dictionary_redirect_notice('concept_delete_invalid');
    }

    if (
        ! isset($_POST['ah_delete_nonce']) ||
        ! wp_verify_nonce(
            sanitize_text_field(wp_unslash($_POST['ah_delete_nonce'])),
            'ah_delete_concept_' . $id
        )
    ) {
        wp_die('Error de seguridad. Recarga la página e inténtalo de nuevo.');
    }

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_concepts';

    $result = $wpdb->delete(
        $table_name,
        array(
            'id' => $id,
        ),
        array('%d')
    );

    if ($result === false) {
        astrohall_dictionary_redirect_notice('concept_delete_failed');
    }

    if ($result === 0) {
        astrohall_dictionary_redirect_notice('concept_not_found');
    }

    wp_safe_redirect(
        admin_url('admin.php?page=astrohall-dictionary&deleted=1')
    );

    exit;
}


/**
 * Publicar todos los conceptos que están en borrador.
 */
add_action('admin_init', 'astrohall_dictionary_handle_publish_all_drafts');

function astrohall_dictionary_handle_publish_all_drafts()
{
    if (! isset($_POST['ah_publish_all_drafts'])) {
        return;
    }

    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta operación.');
    }

    check_admin_referer(
        'ah_publish_all_drafts',
        'ah_publish_all_drafts_nonce'
    );

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_concepts';

    // Contar los conceptos que están en borrador.
    $draft_count = (int) $wpdb->get_var(
        "SELECT COUNT(*) FROM $table_name WHERE status = 'draft'"
    );

    if ($draft_count === 0) {
        astrohall_dictionary_redirect_notice('concepts_no_drafts');
    }

    // Publicar todos los conceptos en borrador.
    $result = $wpdb->update(
        $table_name,
        array(
            'status' => 'published',
        ),
        array(
            'status' => 'draft',
        ),
        array('%s'),
        array('%s')
    );

    if ($result === false) {
        astrohall_dictionary_redirect_notice('concepts_bulk_publish_failed');
    }

    astrohall_dictionary_redirect_notice('concepts_bulk_published');
}
