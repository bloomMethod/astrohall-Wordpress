<?php

/**
 * Plugin Name: AstroHall Dictionary
 * Description: Biblioteca de conocimiento astrológico y buscador de conceptos para AstroHall.
 * Version: 1.0.0
 * Author: AstroHall
 */

if (! defined('ABSPATH')) {
    exit;
}

// Cargar los archivos que componen el plugin.
require_once plugin_dir_path(__FILE__) . 'includes/database.php';
require_once plugin_dir_path(__FILE__) . 'includes/admin.php';
require_once plugin_dir_path(__FILE__) . 'includes/concepts.php';
require_once plugin_dir_path(__FILE__) . 'includes/api.php';
require_once plugin_dir_path(__FILE__) . 'includes/categories.php';
require_once plugin_dir_path(__FILE__) . 'includes/frontend.php';
require_once plugin_dir_path(__FILE__) . 'includes/importer.php';

// Crear la tabla al activar el plugin.
register_activation_hook(
    __FILE__,
    'astrohall_dictionary_create_table'
);
