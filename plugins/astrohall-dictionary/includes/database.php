
<?php

if (! defined('ABSPATH')) {
    exit;
}

/**
 * Crear las tablas del diccionario al activar el plugin.
 */
function astrohall_dictionary_create_table()
{
    global $wpdb;

    $charset_collate = $wpdb->get_charset_collate();

    // Tabla de conceptos.
    $concepts_table = $wpdb->prefix . 'ah_concepts';

    $concepts_sql = "CREATE TABLE $concepts_table (
        id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
        category_id bigint(20) unsigned DEFAULT NULL,
        title varchar(255) NOT NULL,
        slug varchar(255) NOT NULL,
        definition text NOT NULL,
        content longtext NOT NULL,
        level varchar(30) NOT NULL DEFAULT 'beginner',
        status varchar(20) NOT NULL DEFAULT 'draft',
        created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY  (id),
        UNIQUE KEY slug (slug),
        KEY category_id (category_id)
    ) $charset_collate;";

    // Tabla de categorías.
    $categories_table = $wpdb->prefix . 'ah_categories';

    $categories_sql = "CREATE TABLE $categories_table (
        id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
        name varchar(255) NOT NULL,
        slug varchar(255) NOT NULL,
        description text NOT NULL,
        created_at datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY  (id),
        UNIQUE KEY slug (slug)
    ) $charset_collate;";

    // Herramientas de actualización de tablas de WordPress.
    require_once ABSPATH . 'wp-admin/includes/upgrade.php';

    dbDelta($concepts_sql);
    dbDelta($categories_sql);
}
