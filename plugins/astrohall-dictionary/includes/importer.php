<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Registrar el procesador de importaciones.
 */
add_action(
    'admin_post_ah_dictionary_import',
    'astrohall_dictionary_process_import'
);


/**
 * Mostrar la página de importación.
 */
function astrohall_dictionary_importer_page()
{
    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para acceder a esta sección.');
    }
    // Recuperar el resultado de la última importación.
    $result_data = get_transient(
        'ah_dictionary_import_' . get_current_user_id()
    );

    if ($result_data) {
        delete_transient(
            'ah_dictionary_import_' . get_current_user_id()
        );
    }
?>

    <div class="wrap">
        <?php if ($result_data) : ?>

            <div class="notice notice-success is-dismissible">
                <p><strong>Importación finalizada.</strong></p>

                <ul>
                    <li>
                        Conceptos importados:
                        <?php echo esc_html($result_data['imported']); ?>
                    </li>

                    <li>
                        Conceptos omitidos:
                        <?php echo esc_html($result_data['skipped']); ?>
                    </li>

                    <li>
                        Errores:
                        <?php echo esc_html($result_data['errors']); ?>
                    </li>
                </ul>
            </div>

        <?php endif; ?>
        <h1>Importar contenido</h1>

        <p>
            Importa múltiples conceptos del diccionario
            mediante un archivo JSON.
        </p>

        <form
            method="post"
            action="<?php echo esc_url(admin_url('admin-post.php')); ?>"
            enctype="multipart/form-data">

            <input
                type="hidden"
                name="action"
                value="ah_dictionary_import">

            <?php
            wp_nonce_field(
                'ah_dictionary_import',
                'ah_dictionary_import_nonce'
            );
            ?>

            <table class="form-table">
                <tr>
                    <th>
                        <label for="ah_dictionary_json">
                            Archivo JSON
                        </label>
                    </th>

                    <td>
                        <input
                            type="file"
                            name="dictionary_json"
                            id="ah_dictionary_json"
                            accept=".json,application/json"
                            required>
                    </td>
                </tr>
            </table>

            <?php submit_button('Importar conceptos'); ?>

        </form>
    </div>

<?php
}


/**
 * Procesar el archivo JSON.
 */
function astrohall_dictionary_process_import()
{
    if (! current_user_can('manage_options')) {
        wp_die('No tienes permisos para realizar esta acción.');
    }

    check_admin_referer(
        'ah_dictionary_import',
        'ah_dictionary_import_nonce'
    );

    if (
        empty($_FILES['dictionary_json']) ||
        ! isset($_FILES['dictionary_json']['tmp_name'])
    ) {
        wp_die('No se ha seleccionado ningún archivo.');
    }

    $file = $_FILES['dictionary_json'];

    if (
        ! empty($file['error']) ||
        ! is_uploaded_file($file['tmp_name'])
    ) {
        wp_die('No se pudo recibir el archivo.');
    }

    if (
        strtolower(pathinfo($file['name'], PATHINFO_EXTENSION))
        !== 'json'
    ) {
        wp_die('El archivo debe tener extensión JSON.');
    }

    if ($file['size'] > 5 * MB_IN_BYTES) {
        wp_die('El archivo supera el límite de 5 MB.');
    }

    $json_content = file_get_contents($file['tmp_name']);

    if ($json_content === false) {
        wp_die('No se pudo leer el archivo.');
    }

    $data = json_decode($json_content, true);

    if (
        json_last_error() !== JSON_ERROR_NONE ||
        ! is_array($data)
    ) {
        wp_die('El archivo JSON no tiene un formato válido.');
    }

    $concepts = $data['concepts'] ?? null;

    if (! is_array($concepts) || empty($concepts)) {
        wp_die('El archivo no contiene conceptos para importar.');
    }

    global $wpdb;

    $concepts_table = $wpdb->prefix . 'ah_concepts';
    $categories_table = $wpdb->prefix . 'ah_categories';

    $valid_levels = array(
        'beginner',
        'intermediate',
        'advanced',
        'expert',
    );

    $valid_statuses = array(
        'draft',
        'published',
    );

    $imported = 0;
    $skipped = 0;
    $errors = 0;

    foreach ($concepts as $concept) {

        if (! is_array($concept)) {
            $errors++;
            continue;
        }

        $title = sanitize_text_field(
            $concept['title'] ?? ''
        );

        $slug = sanitize_title(
            $concept['slug'] ?? ''
        );

        $definition = sanitize_textarea_field(
            $concept['definition'] ?? ''
        );

        $content = wp_kses_post(
            $concept['content'] ?? ''
        );

        $level = sanitize_key(
            $concept['level'] ?? 'beginner'
        );

        $status = sanitize_key(
            $concept['status'] ?? 'draft'
        );

        $category_slug = sanitize_title(
            $concept['category_slug']
                ?? $concept['category']
                ?? ''
        );

        if (
            empty($title) ||
            empty($slug) ||
            empty($definition) ||
            empty($content) ||
            empty($category_slug) ||
            ! in_array($level, $valid_levels, true) ||
            ! in_array($status, $valid_statuses, true)
        ) {
            $errors++;
            continue;
        }

        // Comprobar si el concepto ya existe.
        $existing = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$concepts_table} WHERE slug = %s LIMIT 1",
                $slug
            )
        );

        if ($existing) {
            $skipped++;
            continue;
        }

        // Buscar la categoría existente.
        $category_id = $wpdb->get_var(
            $wpdb->prepare(
                "SELECT id FROM {$categories_table} WHERE slug = %s LIMIT 1",
                $category_slug
            )
        );

        if (! $category_id) {
            $errors++;
            continue;
        }

        // Insertar el concepto.
        $result = $wpdb->insert(
            $concepts_table,
            array(
                'category_id' => absint($category_id),
                'title'       => $title,
                'slug'        => $slug,
                'definition'  => $definition,
                'content'     => $content,
                'level'       => $level,
                'status'      => $status,
                'created_at'  => current_time('mysql'),
            ),
            array(
                '%d',
                '%s',
                '%s',
                '%s',
                '%s',
                '%s',
                '%s',
                '%s',
            )
        );

        if ($result) {
            $imported++;
        } else {
            $errors++;
        }
    }

    // Guardar el resultado temporalmente.
    $result_data = array(
        'imported' => $imported,
        'skipped'  => $skipped,
        'errors'   => $errors,
    );

    set_transient(
        'ah_dictionary_import_' . get_current_user_id(),
        $result_data,
        60
    );

    $redirect = wp_get_referer();

    if (! $redirect) {
        $redirect = admin_url();
    }

    wp_safe_redirect(
        add_query_arg(
            'ah_import',
            'completed',
            $redirect
        )
    );

    exit;
}
