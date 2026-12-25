<?php

if (! defined('ABSPATH')) {
    exit;
}


/**
 * Traducir los niveles de dificultad.
 */
function astrohall_dictionary_translate_level($level)
{
    $levels = array(
        'beginner'     => 'Principiante',
        'intermediate' => 'Intermedio',
        'advanced'     => 'Avanzado',
        'expert'       => 'Experto',
    );

    return $levels[$level] ?? $level;
}


/**
 * Traducir los estados de publicación.
 */
function astrohall_dictionary_translate_status($status)
{
    $statuses = array(
        'draft'     => 'Borrador',
        'published' => 'Publicado',
    );

    return $statuses[$status] ?? $status;
}


/**
 * Añadir el menú del diccionario al escritorio de WordPress.
 */
add_action('admin_menu', 'astrohall_dictionary_admin_menu');

function astrohall_dictionary_admin_menu()
{
    add_menu_page(
        'AstroHall Dictionary',
        'Diccionario',
        'manage_options',
        'astrohall-dictionary',
        'astrohall_dictionary_render_admin_page',
        'dashicons-book-alt',
        26
    );

    add_submenu_page(
        'astrohall-dictionary',
        'Importar contenido',
        'Importar contenido',
        'manage_options',
        'astrohall-dictionary-import',
        'astrohall_dictionary_importer_page'
    );
}


/**
 * Mostrar el selector de categorías.
 */
function astrohall_dictionary_render_category_select($categories, $selected_id = null)
{
?>
    <select id="ah_category_id" name="ah_category_id">

        <option value="">Sin categoría</option>

        <?php foreach ($categories as $category) : ?>

            <option
                value="<?php echo esc_attr($category->id); ?>"
                <?php selected((int) $selected_id, (int) $category->id); ?>>

                <?php echo esc_html($category->name); ?>

            </option>

        <?php endforeach; ?>

    </select>
    <?php
}


/**
 * Mostrar los avisos del panel.
 */
function astrohall_dictionary_render_notices()
{
    // Avisos de éxito.
    $success_notices = array(
        'saved'     => 'Concepto creado correctamente.',
        'updated'   => 'Concepto actualizado correctamente.',
        'deleted'   => 'Concepto eliminado correctamente.',
        'cat_saved' => 'Categoría creada correctamente.',
    );

    foreach ($success_notices as $parameter => $message) {

        if (
            isset($_GET[$parameter]) &&
            sanitize_text_field(wp_unslash($_GET[$parameter])) === '1'
        ) {
    ?>
            <div class="notice notice-success is-dismissible">
                <p><?php echo esc_html($message); ?></p>
            </div>
    <?php
        }
    }

    // Avisos de error.
    $error_notices = array(
        'concept_invalid' =>
        'No se pudo crear el concepto. Comprueba que todos los campos sean correctos.',

        'concept_slug_exists' =>
        'No se pudo crear el concepto porque ya existe otro con ese slug.',

        'concept_save_failed' =>
        'Ha ocurrido un error al guardar el concepto. Inténtalo de nuevo.',

        'concept_update_invalid' =>
        'No se pudo actualizar el concepto. Los datos introducidos no son válidos.',

        'concept_update_slug_exists' =>
        'No se pudo actualizar el concepto porque ese slug ya pertenece a otro.',

        'concept_update_failed' =>
        'Ha ocurrido un error al actualizar el concepto. Inténtalo de nuevo.',

        'concept_delete_invalid' =>
        'No se pudo eliminar el concepto porque su identificador no es válido.',

        'concept_delete_failed' =>
        'Ha ocurrido un error al eliminar el concepto. Inténtalo de nuevo.',

        'concept_not_found' =>
        'El concepto no existe o ya ha sido eliminado.',

        'category_invalid' =>
        'Debes introducir un nombre válido para la categoría.',

        'category_exists' =>
        'Ya existe una categoría con ese nombre o slug.',

        'category_save_failed' =>
        'Ha ocurrido un error al guardar la categoría. Inténtalo de nuevo.',
    );

    if (! isset($_GET['ah_notice'])) {
        return;
    }

    $notice_code = sanitize_key(wp_unslash($_GET['ah_notice']));

    if (! isset($error_notices[$notice_code])) {
        return;
    }
    ?>

    <div class="notice notice-error is-dismissible">
        <p>
            <?php echo esc_html($error_notices[$notice_code]); ?>
        </p>
    </div>

<?php
}

/**
 * Mostrar avisos de publicación masiva.
 */
function astrohall_dictionary_render_bulk_publish_notices()
{
    if (! isset($_GET['ah_notice'])) {
        return;
    }

    $notice = sanitize_key(wp_unslash($_GET['ah_notice']));

    $notices = array(
        'concepts_bulk_published' => array(
            'notice-success',
            'Se han publicado correctamente todos los conceptos que estaban en borrador.',
        ),
        'concepts_no_drafts' => array(
            'notice-info',
            'No hay conceptos en borrador para publicar.',
        ),
        'concepts_bulk_publish_failed' => array(
            'notice-error',
            'No se pudieron publicar los borradores. Inténtalo de nuevo.',
        ),
    );

    if (! isset($notices[$notice])) {
        return;
    }

    $class   = $notices[$notice][0];
    $message = $notices[$notice][1];

?>
    <div class="notice <?php echo esc_attr($class); ?> is-dismissible">
        <p><?php echo esc_html($message); ?></p>
    </div>
<?php
}


/**
 * Mostrar el formulario de edición.
 */
function astrohall_dictionary_render_edit_form($concept)
{
    global $wpdb;

    $categories_table = $wpdb->prefix . 'ah_categories';

    $categories = $wpdb->get_results(
        "SELECT id, name
        FROM $categories_table
        ORDER BY name ASC"
    );
?>

    <div class="wrap">

        <h1>Editar concepto: <?php echo esc_html($concept->title); ?></h1>

        <form method="post">

            <?php wp_nonce_field('ah_update_concept', 'ah_update_nonce'); ?>

            <input
                type="hidden"
                name="ah_concept_id"
                value="<?php echo esc_attr($concept->id); ?>">

            <table class="form-table">

                <tr>
                    <th><label for="ah_title">Nombre</label></th>
                    <td>
                        <input
                            type="text"
                            id="ah_title"
                            name="ah_title"
                            class="regular-text"
                            value="<?php echo esc_attr($concept->title); ?>"
                            required>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_slug">Slug</label></th>
                    <td>
                        <input
                            type="text"
                            id="ah_slug"
                            name="ah_slug"
                            class="regular-text"
                            value="<?php echo esc_attr($concept->slug); ?>"
                            required>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_category_id">Categoría</label></th>
                    <td>
                        <?php
                        astrohall_dictionary_render_category_select(
                            $categories,
                            $concept->category_id
                        );
                        ?>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_definition">Definición breve</label></th>
                    <td>
                        <textarea
                            id="ah_definition"
                            name="ah_definition"
                            class="large-text"
                            rows="3"
                            required><?php echo esc_textarea($concept->definition); ?></textarea>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_content">Contenido completo</label></th>
                    <td>
                        <textarea
                            id="ah_content"
                            name="ah_content"
                            class="large-text"
                            rows="8"
                            required><?php echo esc_textarea($concept->content); ?></textarea>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_level">Nivel</label></th>
                    <td>
                        <select id="ah_level" name="ah_level">
                            <option value="beginner" <?php selected($concept->level, 'beginner'); ?>>Principiante</option>
                            <option value="intermediate" <?php selected($concept->level, 'intermediate'); ?>>Intermedio</option>
                            <option value="advanced" <?php selected($concept->level, 'advanced'); ?>>Avanzado</option>
                            <option value="expert" <?php selected($concept->level, 'expert'); ?>>Experto</option>
                        </select>
                    </td>
                </tr>

                <tr>
                    <th><label for="ah_status">Estado</label></th>
                    <td>
                        <select id="ah_status" name="ah_status">
                            <option value="draft" <?php selected($concept->status, 'draft'); ?>>Borrador</option>
                            <option value="published" <?php selected($concept->status, 'published'); ?>>Publicado</option>
                        </select>
                    </td>
                </tr>

            </table>

            <?php submit_button('Guardar cambios'); ?>

            <a href="<?php echo esc_url(admin_url('admin.php?page=astrohall-dictionary')); ?>">
                Cancelar
            </a>

        </form>

    </div>

<?php
}


/**
 * Mostrar el panel principal del diccionario.
 */
function astrohall_dictionary_render_admin_page()
{
    if (! current_user_can('manage_options')) {
        return;
    }

    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_concepts';
    $categories_table = $wpdb->prefix . 'ah_categories';

    // Si se ha solicitado editar un concepto, mostrar su formulario.
    if (isset($_GET['edit'])) {

        $concept_id = absint($_GET['edit']);

        $concept = $wpdb->get_row(
            $wpdb->prepare(
                "SELECT * FROM $table_name WHERE id = %d",
                $concept_id
            )
        );

        if ($concept) {
            astrohall_dictionary_render_edit_form($concept);
            return;
        }

        echo '<div class="notice notice-error"><p>Concepto no encontrado.</p></div>';
    }

    // Recuperar todos los conceptos y sus categorías.
    $concepts = $wpdb->get_results(
        "SELECT
            concepts.id,
            concepts.title,
            concepts.slug,
            concepts.level,
            concepts.status,
            concepts.created_at,
            concepts.category_id,
            categories.name AS category_name
        FROM $table_name AS concepts
        LEFT JOIN $categories_table AS categories
            ON concepts.category_id = categories.id
        ORDER BY concepts.title ASC"
    );

    // Contar conceptos publicados.
    $published_count = (int) $wpdb->get_var(
        "SELECT COUNT(*) FROM $table_name WHERE status = 'published'"
    );

    // Contar conceptos en borrador.
    $draft_count = (int) $wpdb->get_var(
        "SELECT COUNT(*) FROM $table_name WHERE status = 'draft'"
    );

    // Recuperar todas las categorías.
    $categories = $wpdb->get_results(
        "SELECT id, name, slug, description, created_at
        FROM $categories_table
        ORDER BY name ASC"
    );

?>

    <div class="wrap">

        <h1>AstroHall Dictionary</h1>

        <?php astrohall_dictionary_render_notices(); ?>
        <?php astrohall_dictionary_render_bulk_publish_notices(); ?>

        <h2>Gestionar categorías</h2>

        <form method="post">

            <?php wp_nonce_field('ah_save_category', 'ah_category_nonce'); ?>

            <table class="form-table">

                <tr>
                    <th>
                        <label for="ah_category_name">Nombre de la categoría</label>
                    </th>
                    <td>
                        <input
                            type="text"
                            id="ah_category_name"
                            name="ah_category_name"
                            class="regular-text"
                            placeholder="Ejemplo: Planetas"
                            required>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_category_description">Descripción</label>
                    </th>
                    <td>
                        <textarea
                            id="ah_category_description"
                            name="ah_category_description"
                            class="large-text"
                            rows="3"></textarea>
                    </td>
                </tr>

            </table>

            <?php submit_button('Crear categoría'); ?>

        </form>

        <hr>

        <h3>Categorías registradas</h3>

        <?php if (empty($categories)) : ?>

            <p>Todavía no hay categorías registradas.</p>

        <?php else : ?>

            <table class="widefat striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Slug</th>
                        <th>Descripción</th>
                    </tr>
                </thead>

                <tbody>

                    <?php foreach ($categories as $category) : ?>

                        <tr>
                            <td><?php echo esc_html($category->id); ?></td>

                            <td>
                                <strong><?php echo esc_html($category->name); ?></strong>
                            </td>

                            <td><?php echo esc_html($category->slug); ?></td>
                            <td><?php echo esc_html($category->description); ?></td>
                        </tr>

                    <?php endforeach; ?>

                </tbody>

            </table>

        <?php endif; ?>

        <hr>

        <h2>Añadir nuevo concepto</h2>

        <form method="post">

            <?php wp_nonce_field('ah_save_concept', 'ah_concept_nonce'); ?>

            <table class="form-table">

                <tr>
                    <th>
                        <label for="ah_title">Nombre</label>
                    </th>
                    <td>
                        <input
                            type="text"
                            id="ah_title"
                            name="ah_title"
                            class="regular-text"
                            required>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_slug">Slug</label>
                    </th>
                    <td>
                        <input
                            type="text"
                            id="ah_slug"
                            name="ah_slug"
                            class="regular-text"
                            placeholder="Ejemplo: trigono">
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_category_id">Categoría</label>
                    </th>
                    <td>
                        <?php
                        astrohall_dictionary_render_category_select(
                            $categories
                        );
                        ?>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_definition">Definición breve</label>
                    </th>
                    <td>
                        <textarea
                            id="ah_definition"
                            name="ah_definition"
                            class="large-text"
                            rows="3"
                            required></textarea>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_content">Contenido completo</label>
                    </th>
                    <td>
                        <textarea
                            id="ah_content"
                            name="ah_content"
                            class="large-text"
                            rows="8"
                            required></textarea>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_level">Nivel</label>
                    </th>
                    <td>
                        <select id="ah_level" name="ah_level">
                            <option value="beginner">Principiante</option>
                            <option value="intermediate">Intermedio</option>
                            <option value="advanced">Avanzado</option>
                            <option value="expert">Experto</option>
                        </select>
                    </td>
                </tr>

                <tr>
                    <th>
                        <label for="ah_status">Estado</label>
                    </th>
                    <td>
                        <select id="ah_status" name="ah_status">
                            <option value="draft">Borrador</option>
                            <option value="published">Publicado</option>
                        </select>
                    </td>
                </tr>

            </table>

            <?php submit_button('Guardar concepto'); ?>

        </form>

        <hr>
        <form method="post" style="margin: 16px 0;">
            <?php wp_nonce_field('ah_publish_all_drafts', 'ah_publish_all_drafts_nonce'); ?>

            <button
                type="submit"
                name="ah_publish_all_drafts"
                value="1"
                class="button button-primary"
                onclick="return confirm('¿Estás seguro de que quieres publicar todos los conceptos que están en borrador?');">
                Publicar todos los borradores
            </button>
        </form>
        <div style="display: flex; gap: 16px; margin: 20px 0; flex-wrap: wrap;">

            <div style="background: #fff; border: 1px solid #c3c4c7; border-left: 4px solid #00a32a; padding: 16px 20px; min-width: 180px;">
                <p style="margin: 0 0 6px;">Conceptos publicados</p>
                <strong style="font-size: 28px;">
                    <?php echo esc_html($published_count); ?>
                </strong>
            </div>

            <div style="background: #fff; border: 1px solid #c3c4c7; border-left: 4px solid #dba617; padding: 16px 20px; min-width: 180px;">
                <p style="margin: 0 0 6px;">Conceptos en borrador</p>
                <strong style="font-size: 28px;">
                    <?php echo esc_html($draft_count); ?>
                </strong>
            </div>

        </div>
        <h2>Conceptos registrados</h2>

        <?php if (empty($concepts)) : ?>

            <p>Todavía no hay conceptos registrados.</p>

        <?php else : ?>

            <table class="widefat striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Concepto</th>
                        <th>Slug</th>
                        <th>Categoría</th>
                        <th>Nivel</th>
                        <th>Estado</th>
                        <th>Fecha de creación</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>

                    <?php foreach ($concepts as $concept) : ?>

                        <tr>

                            <td><?php echo esc_html($concept->id); ?></td>

                            <td>
                                <strong><?php echo esc_html($concept->title); ?></strong>
                            </td>

                            <td><?php echo esc_html($concept->slug); ?></td>

                            <td>
                                <?php
                                echo $concept->category_name
                                    ? esc_html($concept->category_name)
                                    : 'Sin categoría';
                                ?>
                            </td>

                            <td>
                                <?php echo esc_html(
                                    astrohall_dictionary_translate_level($concept->level)
                                ); ?>
                            </td>

                            <td>
                                <?php echo esc_html(
                                    astrohall_dictionary_translate_status($concept->status)
                                ); ?>
                            </td>

                            <td><?php echo esc_html($concept->created_at); ?></td>

                            <td>

                                <a href="<?php echo esc_url(
                                                admin_url('admin.php?page=astrohall-dictionary&edit=' . absint($concept->id))
                                            ); ?>">
                                    Editar
                                </a>

                                |

                                <form
                                    method="post"
                                    style="display:inline;"
                                    onsubmit="return confirm('¿Estás seguro de que quieres eliminar este concepto?');">

                                    <?php wp_nonce_field('ah_delete_concept_' . $concept->id, 'ah_delete_nonce'); ?>

                                    <input
                                        type="hidden"
                                        name="ah_delete_concept_id"
                                        value="<?php echo esc_attr($concept->id); ?>">

                                    <button type="submit" class="button-link-delete">
                                        Eliminar
                                    </button>

                                </form>

                            </td>

                        </tr>

                    <?php endforeach; ?>

                </tbody>

            </table>

        <?php endif; ?>

    </div>

<?php
}
