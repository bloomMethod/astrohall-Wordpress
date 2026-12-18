<?php

/**
 * Template Name: Servicios AstroHall
 */

add_filter('body_class', function ($classes) {
  $classes[] = 'services-page';
  return $classes;
});

get_header();
?>

<main class="services-page">

  <section class="services-hero">
    <div class="container services-hero__container">
      <div class="services-hero__content">
        <p class="services-hero__eyebrow">CONSULTAS ASTROLÓGICAS</p>

        <h1 class="services-hero__title">
          Conoce lo que los astros
          <span>pueden revelar.</span>
        </h1>

        <p class="services-hero__description">
          Cada carta cuenta una historia. Descubre nuestros servicios de
          astrología y encuentra la consulta que mejor acompaña el momento
          en el que estás.
        </p>

        <a href="#servicios" class="services-hero__button">
          Descubrir los servicios
          <span aria-hidden="true">↓</span>
        </a>

        <div class="services-hero__ornament" aria-hidden="true">
          <span></span>
          ✧
          <span></span>
        </div>
      </div>
    </div>
  </section>

  <section class="services-list" id="servicios">
    <div class="container">
      <div class="services-list__header">
        <p class="services-list__eyebrow">ASTROHALL · SERVICIOS</p>

        <h2 class="services-list__title">
          Una mirada más profunda
          <span>a tu historia.</span>
        </h2>

        <p class="services-list__description">
          Cuatro formas de acercarte a la astrología tradicional, comprender
          tus ciclos y explorar tus relaciones.
        </p>
      </div>

      <div class="service-grid">

        <article class="service-card">
          <div class="service-card__visual">
            <span class="service-card__symbol" aria-hidden="true">☉</span>
          </div>

          <div class="service-card__body">
            <span class="service-card__number">01 / CONÓCETE</span>
            <h3 class="service-card__title">Carta natal</h3>

            <p class="service-card__description">
              Una lectura de tu mapa natal para explorar los principales
              elementos de tu configuración astrológica.
            </p>

            <div class="service-card__bottom">
              <span class="service-card__price">80 €</span>
              <a class="service-card__link" href="#carta">
                Ver detalles <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <article class="service-card">
          <div class="service-card__visual">
            <span class="service-card__symbol" aria-hidden="true">☼</span>
          </div>

          <div class="service-card__body">
            <span class="service-card__number">02 / TU NUEVO CICLO</span>
            <h3 class="service-card__title">Revolución solar</h3>

            <p class="service-card__description">
              Una lectura centrada en el ciclo que comienza alrededor de tu
              cumpleaños.
            </p>

            <div class="service-card__bottom">
              <span class="service-card__price">100 €</span>
              <a class="service-card__link" href="#revolucion">
                Ver detalles <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <article class="service-card">
          <div class="service-card__visual">
            <span class="service-card__symbol" aria-hidden="true">☾</span>
          </div>

          <div class="service-card__body">
            <span class="service-card__number">03 / TUS VÍNCULOS</span>
            <h3 class="service-card__title">Sinastría</h3>

            <p class="service-card__description">
              Una comparación astrológica de dos cartas para explorar la
              dinámica de una relación.
            </p>

            <div class="service-card__bottom">
              <span class="service-card__price">120 €</span>
              <a class="service-card__link" href="#sinastria">
                Ver detalles <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <article class="service-card">
          <div class="service-card__visual">
            <span class="service-card__symbol" aria-hidden="true">✧</span>
          </div>

          <div class="service-card__body">
            <span class="service-card__number">04 / A TU LADO</span>
            <h3 class="service-card__title">Acompañamiento</h3>

            <p class="service-card__description">
              Un espacio de orientación individual para abordar los temas
              que quieras trabajar.
            </p>

            <div class="service-card__bottom">
              <span class="service-card__price">120 €</span>
              <a class="service-card__link" href="#acompanamiento">
                Ver detalles <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

      </div>
    </div>
  </section>

  <section class="service-details">
    <div class="container">
      <div class="service-details__header">
        <p class="service-details__eyebrow">ELIGE TU CONSULTA</p>

        <h2 class="service-details__title">
          ¿Qué te gustaría <span>explorar?</span>
        </h2>

        <p class="service-details__description">
          Conoce un poco más sobre cada servicio antes de dar el siguiente
          paso.
        </p>
      </div>

      <div class="service-details__list">

        <!-- CARTA NATAL -->
        <article class="service-detail" id="carta">
          <div class="service-detail__mark" aria-hidden="true">☉</div>

          <div class="service-detail__content">
            <p class="service-detail__eyebrow">01 · CONÓCETE</p>
            <h3 class="service-detail__title">Carta natal</h3>

            <p class="service-detail__description">
              Tu carta natal representa la configuración del cielo en el
              momento de tu nacimiento. Una lectura personalizada para
              explorar sus símbolos y comprender mejor los distintos
              aspectos de tu vida.
            </p>

            <div class="service-detail__information">
              <h4>¿Qué podrás explorar?</h4>
              <ul>
                <li>Tu personalidad, talentos y principales desafíos.</li>
                <li>Tus relaciones, vocación y forma de desenvolverte.</li>
                <li>Los temas más importantes de tu configuración natal.</li>
              </ul>

              <h4>¿Qué incluye?</h4>
              <ul>
                <li>Consulta individual de 60 minutos.</li>
                <li>Sesión por videollamada.</li>
              </ul>

              <h4>¿Qué necesitas para la consulta?</h4>
              <p>Tu fecha, hora exacta y lugar de nacimiento.</p>
            </div>

            <div class="service-detail__action">
              <span class="service-detail__price">80 €</span>

              <!-- <button
                class="service-detail__button products__add"
                type="button"
                data-product-id="26"
              >
                Añadir al carrito
                <span aria-hidden="true">↗</span>
              </button> -->
              <a
                class="service-detail__button"
                href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=2BZSZMDKWEE9Ws"
                target="_blank"
                rel="noopener noreferrer">
                Añadir al carrito
                <span aria-hidden="true">↗</span>
              </a>

            </div>
          </div>
        </article>

        <!-- REVOLUCIÓN SOLAR -->
        <article class="service-detail" id="revolucion">
          <div class="service-detail__mark" aria-hidden="true">☼</div>

          <div class="service-detail__content">
            <p class="service-detail__eyebrow">02 · TU NUEVO CICLO</p>
            <h3 class="service-detail__title">Revolución solar</h3>

            <p class="service-detail__description">
              Tu revolución solar representa el ciclo que comienza alrededor
              de tu cumpleaños y se extiende hasta el siguiente. Una lectura
              personalizada para comprender las áreas que cobran
              protagonismo durante tu nuevo año y prepararte para sus
              oportunidades y desafíos.
            </p>

            <div class="service-detail__information">
              <h4>¿Qué podrás explorar?</h4>
              <ul>
                <li>Las oportunidades y desafíos de tu nuevo año personal.</li>
                <li>Las áreas clave de amor, trabajo, dinero y crecimiento.</li>
                <li>Los temas y movimientos que marcarán tu ciclo.</li>
                <li>Orientación para afrontar decisiones importantes.</li>
              </ul>

              <h4>¿Qué incluye?</h4>
              <ul>
                <li>Sesión privada individual de 60 minutos por videollamada.</li>
                <li>Análisis completo de tu carta anual.</li>
                <li>Espacio para preguntas específicas.</li>
                <li>Opción de grabación de la sesión, si lo deseas.</li>
              </ul>
            </div>

            <div class="service-detail__action">
              <span class="service-detail__price">100 €</span>

              <a
                class="service-detail__button"
                href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=6APBBBAAEV5KC"
                target="_blank"
                rel="noopener noreferrer">
                Añadir al carrito
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <!-- SINASTRÍA -->
        <article class="service-detail" id="sinastria">
          <div class="service-detail__mark" aria-hidden="true">☾</div>

          <div class="service-detail__content">
            <p class="service-detail__eyebrow">03 · TUS VÍNCULOS</p>
            <h3 class="service-detail__title">Sinastría</h3>

            <p class="service-detail__description">
              La sinastría compara dos cartas natales para comprender la
              dinámica de una relación. Una lectura personalizada para
              descubrir qué os une, dónde pueden surgir los desafíos y qué
              podéis aprender de vuestro vínculo.
            </p>

            <div class="service-detail__information">
              <h4>¿Qué podrás explorar?</h4>
              <ul>
                <li>La dinámica emocional y los puntos de conexión entre ambos.</li>
                <li>La comunicación, la atracción y los posibles desafíos.</li>
                <li>Los aprendizajes que pueden surgir de la relación.</li>
                <li>Formas de comprender y fortalecer vuestro vínculo.</li>
              </ul>

              <h4>¿Qué incluye?</h4>
              <ul>
                <li>Sesión privada individual de 60 minutos por videollamada.</li>
                <li>Análisis comparativo de ambas cartas natales.</li>
                <li>Espacio para preguntas específicas sobre la relación.</li>
                <li>Opción de grabación de la sesión, si lo deseas.</li>
              </ul>
            </div>

            <div class="service-detail__action">
              <span class="service-detail__price">120 €</span>

              <a
                class="service-detail__button"
                href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=DKDUFNWMB7PD2"
                target="_blank"
                rel="noopener noreferrer">
                Añadir al carrito
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

        <!-- ACOMPAÑAMIENTO -->
        <article class="service-detail" id="acompanamiento">
          <div class="service-detail__mark" aria-hidden="true">✧</div>

          <div class="service-detail__content">
            <p class="service-detail__eyebrow">04 · A TU LADO</p>
            <h3 class="service-detail__title">Acompañamiento</h3>

            <p class="service-detail__description">
              Un espacio personalizado para profundizar, resolver dudas y
              aplicar la astrología a tu vida real. Una orientación
              individual para acompañarte en momentos importantes,
              comprender tus procesos y trabajar paso a paso sobre las
              cuestiones que más te preocupan.
            </p>

            <div class="service-detail__information">
              <h4>¿Qué podrás explorar?</h4>
              <ul>
                <li>Orientación sobre decisiones y situaciones actuales.</li>
                <li>Profundización en procesos personales y relacionales.</li>
                <li>Seguimiento de ciclos, tránsitos y momentos clave.</li>
                <li>Un espacio para resolver preguntas concretas.</li>
              </ul>

              <h4>¿Qué incluye?</h4>
              <ul>
                <li>Sesión privada individual de 60 minutos por videollamada.</li>
                <li>Análisis astrológico aplicado a tu situación actual.</li>
                <li>Integración de Carta natal, Revolución solar o Sinastría, si ya tienes estas lecturas.</li>
                <li>Opción de grabación de la sesión, si lo deseas.</li>
              </ul>
            </div>

            <div class="service-detail__action">
              <span class="service-detail__price">120 €</span>

              <a
                class="service-detail__button"
                href="https://www.paypal.com/cgi-bin/webscr?cmd=_s-xclick&hosted_button_id=LFRUPFE6VPS3J"
                target="_blank"
                rel="noopener noreferrer">
                Añadir al carrito
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>

      </div>
    </div>
  </section>

  <!-- PROCESO -->
  <section class="service-process" id="proceso">
    <div class="container">
      <header class="service-process__header">
        <span class="service-process__eyebrow">
          TU CONSULTA, PASO A PASO
        </span>

        <h2 class="service-process__title">¿Cómo <span>funciona?</span></h2>

        <p class="service-process__description">
          Un proceso sencillo y personalizado para que puedas aprovechar al
          máximo tu experiencia astrológica.
        </p>
      </header>

      <div class="service-process__steps">
        <article class="process-step">
          <span class="process-step__number">01</span>
          <div class="process-step__icon">✧</div>
          <h3 class="process-step__title">Elige tu consulta</h3>
          <p class="process-step__description">
            Explora los servicios y selecciona la consulta que mejor
            responda a lo que estás buscando.
          </p>
        </article>

        <article class="process-step">
          <span class="process-step__number">02</span>
          <div class="process-step__icon">☽</div>
          <h3 class="process-step__title">Reserva tu sesión</h3>
          <p class="process-step__description">
            Contacta para coordinar la fecha y el horario de tu encuentro y
            recibir las indicaciones necesarias.
          </p>
        </article>

        <article class="process-step">
          <span class="process-step__number">03</span>
          <div class="process-step__icon">☉</div>
          <h3 class="process-step__title">Vive tu experiencia</h3>
          <p class="process-step__description">
            Conéctate a tu sesión privada por videollamada y descubre una
            interpretación centrada en ti.
          </p>
        </article>
      </div>
    </div>
  </section>

  <!-- TESTIMONIOS -->
  <section class="service-testimonials">
    <div class="container">
      <header class="service-testimonials__header">
        <span class="service-testimonials__eyebrow">
          EXPERIENCIAS REALES
        </span>

        <h2 class="service-testimonials__title">
          Lo que dicen quienes <span>ya vivieron</span> la experiencia
        </h2>

        <p class="service-testimonials__description">
          Cada consulta es un encuentro único. Estas son algunas de las
          experiencias compartidas por quienes confiaron en Sara.
        </p>
      </header>

      <div class="service-testimonials__grid">
        <article class="testimonial-card">
          <div class="testimonial-card__stars">★★★★★</div>
          <p class="testimonial-card__text">
            La verdad muy contento con el servicio de lectura carta natal.
            Lo recomiendo al 100%, no se arrepentirán se los aseguro. Sara
            me permitiste gracias a tu conocimiento entender mi ansiedad que
            no podía controlar y gracias a tus consejos hoy en día voy mucho
            mejor. Un abrazo siempre la mejor. Esperando con ansias mi
            próxima consulta !!!
          </p>
          <span class="testimonial-card__author">Consulta de carta natal</span>
        </article>

        <article class="testimonial-card">
          <div class="testimonial-card__stars">★★★★★</div>
          <p class="testimonial-card__text">
            Contacté a Sara por medio de su cuenta de TikTok por razones
            personales y de salud. Me quedé asombrada con el nivel de
            detalle y precisión con el que Sara me dijo lo que tenía y por
            qué. Lo que más me está ayudando a equilibrar mi falta de aire
            son los consejos que me dió sobre la meditación y los
            estiramientos junto con los paseos al aire libre por las
            mañanas. Gracias Sara, te quiero y admiro tu trabajo.
          </p>
          <span class="testimonial-card__author">Consulta personal</span>
        </article>

        <article class="testimonial-card">
          <div class="testimonial-card__stars">★★★★★</div>
          <p class="testimonial-card__text">
            Que pasada la verdad. Me encantó. Quiero más. Me convenció tanto
            que ahora estoy tomando uno de sus cursos para principiantes. La
            recomiendo sin lugar a duda. Un abrazo Sara, besos y
            felicidades. Desde Toledo, España. Sandra.
          </p>
          <span class="testimonial-card__author">Sandra · Toledo, España</span>
        </article>

        <article class="testimonial-card">
          <div class="testimonial-card__stars">★★★★★</div>
          <p class="testimonial-card__text">
            Increíble. La verdad satisfecho totalmente porque este regalo
            salió como quería. Le regalé una consulta como sinastría y
            revolución solar a mi hermana y le encantó. Me dijo sobretodo
            que la Doctora Sara es muy acertada y muy paciente. Lo cual
            considero esencial en este mundo tan sutil y poderoso de la
            astrología. Un millón de gracias, un abrazo. Roberto.
          </p>
          <span class="testimonial-card__author">Roberto</span>
        </article>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="services-cta">
    <div class="container">
      <div class="services-cta__content">
        <span class="services-cta__eyebrow">¿EMPEZAMOS?</span>

        <h2 class="services-cta__title">
          Tu próxima consulta
          <span>comienza aquí.</span>
        </h2>

        <p class="services-cta__description">
          Si tienes dudas sobre qué servicio elegir, ponte en contacto con
          Sara. Estará encantada de orientarte.
        </p>

        <a
          href="<?php echo esc_url(home_url('/contacto/')); ?>"
          class="services-cta__button">
          Contactar para reservar
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </section>

</main>

<?php get_footer(); ?>