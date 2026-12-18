
<?php

// ========================================
// ASTROHALL - API DEL FORMULARIO DE CONTACTO
// ========================================


// ========================================
// REGISTRAR RUTA REST
// ========================================

function astrohall_register_contact_route()
{
    register_rest_route('astrohall/v1', '/contact', array(
        'methods' => 'POST',
        'callback' => 'astrohall_send_contact_email',
        'permission_callback' => '__return_true',
    ));
}

add_action('rest_api_init', 'astrohall_register_contact_route');


// ========================================
// VALIDAR LONGITUD DE LOS CAMPOS
// ========================================

function astrohall_valid_contact_length($value, $max_length)
{
    return mb_strlen($value) <= $max_length;
}


// ========================================
// PROCESAR FORMULARIO
// ========================================

function astrohall_send_contact_email(WP_REST_Request $request)
{
    // ========================================
    // PROTECCIÓN HONEYPOT ANTISPAM
    // ========================================

    $honeypot = $request->get_param('website');

    if (!empty($honeypot)) {
        return rest_ensure_response(array(
            'success' => true,
            'message' => '¡Mensaje enviado correctamente!'
        ));
    }


    // ========================================
    // SANITIZAR DATOS
    // ========================================

    $name = sanitize_text_field($request->get_param('name'));
    $email = sanitize_email($request->get_param('email'));
    $message = sanitize_textarea_field($request->get_param('message'));
    $privacy = $request->get_param('privacy');

    $service = sanitize_text_field($request->get_param('service'));
    $is_booking = !empty($service);


    // ========================================
    // VALIDACIONES COMUNES
    // ========================================

    if (
        empty($name) ||
        empty($email) ||
        !is_email($email) ||
        empty($message) ||
        $privacy !== true
    ) {
        return new WP_Error(
            'invalid_contact_data',
            'Por favor, comprueba los datos del formulario.',
            array('status' => 400)
        );
    }

    if (
        !astrohall_valid_contact_length($name, 100) ||
        !astrohall_valid_contact_length($email, 254) ||
        !astrohall_valid_contact_length($message, 5000)
    ) {
        return new WP_Error(
            'contact_data_too_long',
            'Alguno de los campos supera la longitud permitida.',
            array('status' => 400)
        );
    }


    // ========================================
    // CONFIGURAR CORREO SEGÚN EL FORMULARIO
    // ========================================

    if ($is_booking) {

        // SERVICIOS PERMITIDOS
        $allowed_services = array(
            'Carta Natal',
            'Revolución Solar',
            'Sinastría',
            'Acompañamiento',
            'Programa Iniciación 1:1'
        );

        if (!in_array($service, $allowed_services, true)) {
            return new WP_Error(
                'invalid_contact_service',
                'El servicio seleccionado no es válido.',
                array('status' => 400)
            );
        }

        $timezone = sanitize_text_field($request->get_param('timezone'));
        $availability = sanitize_text_field($request->get_param('availability'));

        if (empty($timezone) || empty($availability)) {
            return new WP_Error(
                'invalid_booking_data',
                'Por favor, completa tu zona horaria y disponibilidad.',
                array('status' => 400)
            );
        }

        if (
            !astrohall_valid_contact_length($timezone, 100) ||
            !astrohall_valid_contact_length($availability, 300)
        ) {
            return new WP_Error(
                'booking_data_too_long',
                'Alguno de los campos supera la longitud permitida.',
                array('status' => 400)
            );
        }

        $email_subject = 'Nueva solicitud AstroHall: ' . $service;

        $email_body = "
Nueva solicitud recibida desde AstroHall.

Nombre: {$name}

Correo electrónico: {$email}

Servicio solicitado: {$service}

Zona horaria / país: {$timezone}

Disponibilidad: {$availability}

Mensaje:

{$message}
";

    } else {

        $subject = sanitize_text_field($request->get_param('subject'));

        if (empty($subject)) {
            return new WP_Error(
                'invalid_contact_subject',
                'Por favor, indica el asunto de tu mensaje.',
                array('status' => 400)
            );
        }

        if (!astrohall_valid_contact_length($subject, 150)) {
            return new WP_Error(
                'invalid_contact_subject',
                'El asunto supera la longitud permitida.',
                array('status' => 400)
            );
        }

        $email_subject = 'Nuevo mensaje desde AstroHall: ' . $subject;

        $email_body = "
Nuevo mensaje recibido desde la página de inicio de AstroHall.

Nombre: {$name}

Correo electrónico: {$email}

Asunto: {$subject}

Mensaje:

{$message}
";
    }


    // ========================================
    // PROTECCIÓN RATE LIMIT
    // ========================================

    $ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
    $transient_key = 'astrohall_contact_' . md5($ip);

    $attempts = (int) get_transient($transient_key);

    if ($attempts >= 3) {
        return new WP_Error(
            'too_many_requests',
            'Has enviado demasiadas solicitudes. Inténtalo más tarde.',
            array('status' => 429)
        );
    }

    set_transient(
        $transient_key,
        $attempts + 1,
        10 * MINUTE_IN_SECONDS
    );


    // ========================================
    // DESTINATARIO
    // ========================================

    $to = 'aras_5177@hotmail.com';


    // ========================================
    // CABECERAS
    // ========================================

    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'Reply-To: ' . $name . ' <' . $email . '>'
    );


    // ========================================
    // ENVIAR CORREO
    // ========================================

    $sent = wp_mail($to, $email_subject, $email_body, $headers);

    if (!$sent) {
        return new WP_Error(
            'contact_email_failed',
            'No se pudo enviar el mensaje. Inténtalo más tarde.',
            array('status' => 500)
        );
    }


    // ========================================
    // RESPUESTA
    // ========================================

    return rest_ensure_response(array(
        'success' => true,
        'message' => $is_booking
            ? '¡Solicitud enviada correctamente! Gracias por contactar con AstroHall.'
            : '¡Mensaje enviado correctamente! Gracias por contactar con AstroHall.'
    ));
}
