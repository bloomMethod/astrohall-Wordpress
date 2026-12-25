<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Registrar las rutas REST del diccionario.
 */
add_action('rest_api_init', 'astrohall_dictionary_register_routes');

function astrohall_dictionary_register_routes()
{
    // Ruta para recuperar conceptos.
    register_rest_route(
        'astrohall-dictionary/v1',
        '/concepts',
        array(
            'methods'             => 'GET',
            'callback'            => 'astrohall_dictionary_get_concepts',
            'permission_callback' => '__return_true',
            'args'                => array(
                'search' => array(
                    'required'          => false,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
                'page' => array(
                    'required'          => false,
                    'default'           => 1,
                    'sanitize_callback' => 'absint',
                ),
                'per_page' => array(
                    'required'          => false,
                    'default'           => 10,
                    'sanitize_callback' => 'absint',
                ),
                'level' => array(
                    'required'          => false,
                    'sanitize_callback' => 'sanitize_text_field',
                ),
                'category_id' => array(
                    'required'          => false,
                    'sanitize_callback' => 'absint',
                ),
            ),
        )
    );

    // Ruta para recuperar un concepto individual.
    register_rest_route(
        'astrohall-dictionary/v1',
        '/concepts/(?P<slug>[a-zA-Z0-9-]+)',
        array(
            'methods'             => 'GET',
            'callback'            => 'astrohall_dictionary_get_single_concept',
            'permission_callback' => '__return_true',
            'args'                => array(
                'slug' => array(
                    'required'          => true,
                    'sanitize_callback' => 'sanitize_title',
                ),
            ),
        )
    );

    // Ruta para recuperar categorías.
    register_rest_route(
        'astrohall-dictionary/v1',
        '/categories',
        array(
            'methods'             => 'GET',
            'callback'            => 'astrohall_dictionary_get_categories',
            'permission_callback' => '__return_true',
        )
    );
}

/**
 * Recuperar conceptos publicados con búsqueda,
 * paginación y filtros por nivel y categoría.
 */
function astrohall_dictionary_get_concepts($request)
{
    global $wpdb;

    $concepts_table = $wpdb->prefix . 'ah_concepts';
    $categories_table = $wpdb->prefix . 'ah_categories';

    // Obtener parámetros.
    $search = sanitize_text_field(
        $request->get_param('search') ?? ''
    );

    $page = max(1, absint($request->get_param('page')));

    $per_page = absint($request->get_param('per_page'));

    $level = sanitize_text_field(
        $request->get_param('level') ?? ''
    );

    $category_id = absint(
        $request->get_param('category_id')
    );

    // Limitar resultados por página.
    $per_page = max(1, min(200, $per_page ?: 200));

    // Niveles permitidos.
    $allowed_levels = array(
        'beginner',
        'intermediate',
        'advanced',
        'expert',
    );

    // Calcular desplazamiento.
    $offset = ($page - 1) * $per_page;

    // Condición inicial.
    $where = "WHERE concepts.status = %s";

    $params = array('published');

    // Aplicar búsqueda.
    if (! empty($search)) {

        $search_term = '%' . $wpdb->esc_like($search) . '%';

        $where .= "
            AND (
                concepts.title LIKE %s
                OR concepts.definition LIKE %s
                OR concepts.content LIKE %s
            )
        ";

        $params[] = $search_term;
        $params[] = $search_term;
        $params[] = $search_term;
    }

    // Aplicar filtro por nivel.
    if (
        ! empty($level) &&
        in_array($level, $allowed_levels, true)
    ) {
        $where .= " AND concepts.level = %s";
        $params[] = $level;
    }

    // Aplicar filtro por categoría.
    if ($category_id > 0) {
        $where .= " AND concepts.category_id = %d";
        $params[] = $category_id;
    }

    // Contar resultados.
    $count_query = $wpdb->prepare(
        "SELECT COUNT(*)
        FROM $concepts_table AS concepts
        $where",
        $params
    );

    $total = (int) $wpdb->get_var($count_query);

    if ($wpdb->last_error) {
        return new WP_Error(
            'dictionary_database_error',
            'No se pudieron contar los conceptos.',
            array('status' => 500)
        );
    }

    // Parámetros de la consulta principal.
    $query_params = array_merge(
        $params,
        array($per_page, $offset)
    );

    // Recuperar conceptos y sus categorías.
    $query = $wpdb->prepare(
        "SELECT
            concepts.id,
            concepts.title,
            concepts.slug,
            concepts.definition,
            concepts.content,
            concepts.level,
            concepts.category_id,
            categories.name AS category_name

        FROM $concepts_table AS concepts

        LEFT JOIN $categories_table AS categories
            ON concepts.category_id = categories.id

        $where

        ORDER BY concepts.title ASC

        LIMIT %d OFFSET %d",
        $query_params
    );

    $concepts = $wpdb->get_results($query, ARRAY_A);

    if ($wpdb->last_error) {
        return new WP_Error(
            'dictionary_database_error',
            'No se pudieron recuperar los conceptos.',
            array('status' => 500)
        );
    }

    // Calcular páginas.
    $total_pages = (int) ceil($total / $per_page);

    // Respuesta JSON.
    return rest_ensure_response(
        array(
            'results'      => $concepts,
            'total'        => $total,
            'total_pages'  => $total_pages,
            'current_page' => $page,
            'per_page'     => $per_page,
        )
    );
}

/**
 * Recuperar un concepto individual mediante su slug.
 */
function astrohall_dictionary_get_single_concept($request)
{
    global $wpdb;

    $concepts_table = $wpdb->prefix . 'ah_concepts';
    $categories_table = $wpdb->prefix . 'ah_categories';

    // Obtener y limpiar el slug.
    $slug = sanitize_title(
        $request->get_param('slug')
    );

    // Consultar el concepto en MySQL.
    $query = $wpdb->prepare(
        "SELECT
            concepts.id,
            concepts.title,
            concepts.slug,
            concepts.definition,
            concepts.content,
            concepts.level,
            concepts.category_id,
            categories.name AS category_name

        FROM $concepts_table AS concepts

        LEFT JOIN $categories_table AS categories
            ON concepts.category_id = categories.id

        WHERE concepts.slug = %s
        AND concepts.status = %s

        LIMIT 1",
        $slug,
        'published'
    );

    $concept = $wpdb->get_row($query, ARRAY_A);

    if ($wpdb->last_error) {
        return new WP_Error(
            'dictionary_database_error',
            'No se pudo recuperar el concepto.',
            array('status' => 500)
        );
    }

    // Comprobar si existe el concepto.
    if (! $concept) {
        return new WP_Error(
            'concept_not_found',
            'No se encontró el concepto solicitado.',
            array('status' => 404)
        );
    }

    return rest_ensure_response($concept);
}

/**
 * Recuperar todas las categorías del diccionario.
 */
function astrohall_dictionary_get_categories()
{
    global $wpdb;

    $table_name = $wpdb->prefix . 'ah_categories';

    $query = "
        SELECT
            id,
            name,
            slug,
            description
        FROM $table_name
        ORDER BY name ASC
    ";

    $categories = $wpdb->get_results($query, ARRAY_A);

    if ($wpdb->last_error) {
        return new WP_Error(
            'dictionary_database_error',
            'No se pudieron recuperar las categorías.',
            array('status' => 500)
        );
    }

    return rest_ensure_response($categories);
}
