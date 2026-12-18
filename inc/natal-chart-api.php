
<?php

// ========================================
// ASTROHALL - API DE CARTA NATAL
// ========================================

function astrohall_register_natal_chart_route()
{
    register_rest_route('astrohall/v1', '/natal-chart', array(
        'methods'  => 'POST',
        'callback' => 'astrohall_calculate_natal_chart',
        'permission_callback' => '__return_true',
    ));
}

add_action('rest_api_init', 'astrohall_register_natal_chart_route');


// ========================================
// OBTENER SIGNO ZODIACAL
// ========================================

function astrohall_get_zodiac_sign(float $longitude): array
{
    $signs = array(
        'Aries',
        'Taurus',
        'Gemini',
        'Cancer',
        'Leo',
        'Virgo',
        'Libra',
        'Scorpio',
        'Sagittarius',
        'Capricorn',
        'Aquarius',
        'Pisces'
    );

    $longitude = fmod($longitude, 360);

    if ($longitude < 0) {
        $longitude += 360;
    }

    $index = (int) floor($longitude / 30);

    return array(
        'sign' => $signs[$index],
        'degreeInSign' => $longitude - ($index * 30)
    );
}


// ========================================
// VALIDAR LONGITUDES ZODIACALES
// ========================================

function astrohall_is_valid_longitude($value): bool
{
    return is_numeric($value)
        && is_finite((float) $value)
        && (float) $value >= 0
        && (float) $value <= 360;
}


// ========================================
// PROCESAR LA SOLICITUD
// ========================================

function astrohall_calculate_natal_chart(WP_REST_Request $request)
{
    $input = $request->get_json_params();

    if (!is_array($input)) {
        return new WP_Error(
            'invalid_data',
            'Los datos recibidos no son válidos.',
            array('status' => 400)
        );
    }


    // ========================================
    // RECIBIR LOS DATOS
    // ========================================

    $date = sanitize_text_field($input['date'] ?? '');
    $time = sanitize_text_field($input['time'] ?? '');
    $place = sanitize_text_field($input['place'] ?? '');

    $latitude = filter_var(
        $input['latitude'] ?? null,
        FILTER_VALIDATE_FLOAT
    );

    $longitude = filter_var(
        $input['longitude'] ?? null,
        FILTER_VALIDATE_FLOAT
    );


    // ========================================
    // VALIDAR FECHA
    // ========================================

    $valid_date = false;

    if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
        $date_parts = explode('-', $date);

        $year = (int) $date_parts[0];
        $month = (int) $date_parts[1];
        $day = (int) $date_parts[2];

        $valid_date =
            checkdate($month, $day, $year) &&
            $year >= 1800 &&
            $year <= 2399 &&
            $date <= current_time('Y-m-d');
    }


    // ========================================
    // VALIDAR HORA
    // ========================================

    $valid_time = preg_match(
        '/^(?:[01]\d|2[0-3]):[0-5]\d$/',
        $time
    );


    // ========================================
    // VALIDAR COORDENADAS Y LUGAR
    // ========================================

    if (
        !$valid_date ||
        !$valid_time ||
        empty($place) ||
        $latitude === false ||
        $longitude === false ||
        $latitude === null ||
        $longitude === null ||
        !is_finite((float) $latitude) ||
        !is_finite((float) $longitude) ||
        $latitude < -90 ||
        $latitude > 90 ||
        $longitude < -180 ||
        $longitude > 180
    ) {
        return new WP_Error(
            'invalid_birth_data',
            'Los datos de nacimiento no son válidos.',
            array('status' => 400)
        );
    }


    // ========================================
    // PREPARAR LOS DATOS PARA COSMYDAY
    // ========================================

    $date_parts = explode('-', $date);
    $time_parts = explode(':', $time);

    $birth_data = array(
        'year' => (int) $date_parts[0],
        'month' => (int) $date_parts[1],
        'day' => (int) $date_parts[2],
        'hour' => (int) $time_parts[0],
        'minute' => (int) $time_parts[1],
        'lat' => $latitude,
        'lon' => $longitude
    );


    // ========================================
    // ENVIAR SOLICITUD A COSMYDAY
    // ========================================

    $response = wp_remote_post(
        'https://api.cosmyday.com/natal',
        array(
            'method' => 'POST',
            'timeout' => 30,
            'headers' => array(
                'Content-Type' => 'application/json'
            ),
            'body' => wp_json_encode($birth_data)
        )
    );


    // ========================================
    // COMPROBAR ERRORES DE CONEXIÓN
    // ========================================

    if (is_wp_error($response)) {
        return new WP_Error(
            'cosmyday_connection_error',
            'No se pudo establecer comunicación con CosmyDay.',
            array('status' => 502)
        );
    }

    $status_code = wp_remote_retrieve_response_code($response);
    $response_body = wp_remote_retrieve_body($response);
    $chart = json_decode($response_body, true);


    // ========================================
    // COMPROBAR RESPUESTA DE COSMYDAY
    // ========================================

    if ($status_code < 200 || $status_code >= 300) {
        return new WP_Error(
            'cosmyday_api_error',
            'La API no pudo calcular la carta natal.',
            array('status' => 502)
        );
    }

    if (!is_array($chart)) {
        return new WP_Error(
            'invalid_cosmyday_response',
            'La respuesta de CosmyDay no tiene un formato válido.',
            array('status' => 502)
        );
    }


    // ========================================
    // VALIDAR ESTRUCTURA DE LA CARTA
    // ========================================

    if (
        !isset($chart['planets']) ||
        !is_array($chart['planets']) ||
        !isset($chart['cusps']) ||
        !is_array($chart['cusps']) ||
        count($chart['cusps']) !== 12 ||
        !isset($chart['aspects']) ||
        !is_array($chart['aspects']) ||
        !isset($chart['ascendant'], $chart['midheaven'])
    ) {
        return new WP_Error(
            'incomplete_chart',
            'CosmyDay devolvió una carta natal incompleta.',
            array('status' => 502)
        );
    }


    // ========================================
    // VALIDAR LONGITUDES DE LA CARTA
    // ========================================

    if (
        !astrohall_is_valid_longitude($chart['ascendant']) ||
        !astrohall_is_valid_longitude($chart['midheaven'])
    ) {
        return new WP_Error(
            'invalid_chart_angles',
            'CosmyDay devolvió posiciones angulares inválidas.',
            array('status' => 502)
        );
    }

    foreach ($chart['cusps'] as $cusp) {
        if (!astrohall_is_valid_longitude($cusp)) {
            return new WP_Error(
                'invalid_chart_houses',
                'CosmyDay devolvió posiciones de casas inválidas.',
                array('status' => 502)
            );
        }
    }


    // ========================================
    // NORMALIZAR PLANETAS
    // ========================================

    $normalized_planets = array();

    foreach ($chart['planets'] as $name => $planet) {
        if (
            !is_array($planet) ||
            !isset(
                $planet['lon'],
                $planet['sign'],
                $planet['degInSign'],
                $planet['speed_lon'],
                $planet['retrograde'],
                $planet['house']
            )
        ) {
            continue;
        }

        if (
            !astrohall_is_valid_longitude($planet['lon']) ||
            !is_numeric($planet['degInSign']) ||
            !is_finite((float) $planet['degInSign']) ||
            (float) $planet['degInSign'] < 0 ||
            (float) $planet['degInSign'] >= 30 ||
            !is_numeric($planet['speed_lon']) ||
            !is_finite((float) $planet['speed_lon']) ||
            !is_numeric($planet['house']) ||
            (int) $planet['house'] < 1 ||
            (int) $planet['house'] > 12
        ) {
            continue;
        }

        $normalized_planets[] = array(
            'name' => $name,
            'longitude' => $planet['lon'],
            'sign' => $planet['sign'],
            'degreeInSign' => $planet['degInSign'],
            'speed' => $planet['speed_lon'],
            'retrograde' => $planet['retrograde'],
            'house' => $planet['house']
        );
    }


    // ========================================
    // COMPROBAR PLANETAS ESENCIALES
    // ========================================

    $normalized_planet_names = array_column(
        $normalized_planets,
        'name'
    );

    if (
        !in_array('Sun', $normalized_planet_names, true) ||
        !in_array('Moon', $normalized_planet_names, true)
    ) {
        return new WP_Error(
            'incomplete_chart_planets',
            'CosmyDay no devolvió las posiciones necesarias del Sol y la Luna.',
            array('status' => 502)
        );
    }


    // ========================================
    // NORMALIZAR ASCENDENTE Y MEDIO CIELO
    // ========================================

    $ascendant = astrohall_get_zodiac_sign(
        (float) $chart['ascendant']
    );

    $midheaven = astrohall_get_zodiac_sign(
        (float) $chart['midheaven']
    );

    $normalized_angles = array(
        'ascendant' => array(
            'longitude' => $chart['ascendant'],
            'sign' => $ascendant['sign']
        ),
        'midheaven' => array(
            'longitude' => $chart['midheaven'],
            'sign' => $midheaven['sign']
        )
    );


    // ========================================
    // NORMALIZAR LAS 12 CASAS
    // ========================================

    $normalized_houses = array();

    foreach ($chart['cusps'] as $index => $cusp) {
        $house_sign = astrohall_get_zodiac_sign(
            (float) $cusp
        );

        $normalized_houses[] = array(
            'number' => $index + 1,
            'sign' => $house_sign['sign'],
            'cusp' => (float) $cusp
        );
    }


    // ========================================
    // NORMALIZAR LOS ASPECTOS
    // ========================================

    $normalized_aspects = array();

    foreach ($chart['aspects'] as $aspect) {
        if (
            !is_array($aspect) ||
            !isset(
                $aspect['a'],
                $aspect['b'],
                $aspect['type'],
                $aspect['angle'],
                $aspect['delta'],
                $aspect['applying']
            )
        ) {
            continue;
        }

        $normalized_aspects[] = array(
            'planet1' => $aspect['a'],
            'planet2' => $aspect['b'],
            'aspect' => $aspect['type'],
            'angle' => $aspect['angle'],
            'orb' => $aspect['delta'],
            'phase' => $aspect['applying']
                ? 'applying'
                : 'separating'
        );
    }


    // ========================================
    // CALCULAR ELEMENTOS Y CUALIDADES
    // ========================================

    $element_map = array(
        'Aries' => 'Fire',
        'Leo' => 'Fire',
        'Sagittarius' => 'Fire',
        'Taurus' => 'Earth',
        'Virgo' => 'Earth',
        'Capricorn' => 'Earth',
        'Gemini' => 'Air',
        'Libra' => 'Air',
        'Aquarius' => 'Air',
        'Cancer' => 'Water',
        'Scorpio' => 'Water',
        'Pisces' => 'Water'
    );

    $quality_map = array(
        'Aries' => 'Cardinal',
        'Cancer' => 'Cardinal',
        'Libra' => 'Cardinal',
        'Capricorn' => 'Cardinal',
        'Taurus' => 'Fixed',
        'Leo' => 'Fixed',
        'Scorpio' => 'Fixed',
        'Aquarius' => 'Fixed',
        'Gemini' => 'Mutable',
        'Virgo' => 'Mutable',
        'Sagittarius' => 'Mutable',
        'Pisces' => 'Mutable'
    );

    $normalized_elements = array(
        'Fire' => 0,
        'Earth' => 0,
        'Air' => 0,
        'Water' => 0
    );

    $normalized_qualities = array(
        'Cardinal' => 0,
        'Fixed' => 0,
        'Mutable' => 0
    );

    $main_planets = array(
        'Sun',
        'Moon',
        'Mercury',
        'Venus',
        'Mars',
        'Jupiter',
        'Saturn',
        'Uranus',
        'Neptune',
        'Pluto'
    );

    foreach ($normalized_planets as $planet) {
        if (!in_array($planet['name'], $main_planets, true)) {
            continue;
        }

        $sign = $planet['sign'];

        if (isset($element_map[$sign])) {
            $normalized_elements[$element_map[$sign]]++;
        }

        if (isset($quality_map[$sign])) {
            $normalized_qualities[$quality_map[$sign]]++;
        }
    }


    // ========================================
    // DEVOLVER CARTA NATAL NORMALIZADA
    // ========================================

    return rest_ensure_response(array(
        'success' => true,
        'message' => 'Carta natal calculada correctamente.',
        'received' => array(
            'date' => $date,
            'time' => $time,
            'place' => $place,
            'latitude' => $latitude,
            'longitude' => $longitude
        ),
        'chart' => array(
            'planets' => $normalized_planets,
            'angles' => $normalized_angles,
            'houses' => $normalized_houses,
            'aspects' => $normalized_aspects,
            'elements' => $normalized_elements,
            'qualities' => $normalized_qualities
        )
    ));
}
