<?php

/**
 * Template Name: Sobre mí AstroHall
 */

add_filter('body_class', function ($classes) {
  $classes[] = 'about-page';
  return $classes;
});

get_header();
?>

<main class="about-main">

  <!-- HERO -->
  <section class="about-hero">
    <div class="container about-hero__inner">
      <div class="about-hero__content">
        <p class="eyebrow">DETRÁS DE ASTROHALL</p>

        <h1>
          Soy Sara,
          <em>y esta es mi historia.</em>
        </h1>

        <p class="about-hero__description">
          Una historia de experiencias, aprendizajes y descubrimientos que
          me llevó a encontrar en la astrología tradicional una nueva forma
          de comprender la vida.
        </p>

        <a href="#historia" class="about-hero__button">
          Conoce mi historia
          <span>↓</span>
        </a>
      </div>

      <div class="about-hero__visual">
        <div class="about-hero__orbit about-hero__orbit--one"></div>
        <div class="about-hero__orbit about-hero__orbit--two"></div>

        <div class="about-hero__portrait">
          <img
            src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/sarastrologia.jpg'); ?>"
            alt="Sara, creadora de AstroHall"
            loading="lazy"
            decoding="async" />
        </div>

        <span class="about-hero__star about-hero__star--one">✦</span>
        <span class="about-hero__star about-hero__star--two">✧</span>
        <span class="about-hero__caption">SARA · ASTROHALL</span>
      </div>
    </div>

    <div class="hero-bottom-line"></div>
  </section>

  <!-- HISTORIA -->
  <section class="about-story" id="historia">
    <div class="container about-story__inner">
      <div class="about-story__heading">
        <p class="eyebrow">MI HISTORIA</p>

        <h2>
          No todos los caminos
          <em>son fáciles.</em>
        </h2>

        <div class="about-story__ornament">✧</div>
      </div>

      <div class="about-story__text">
        <p>
          Mi vida no ha sido un camino sencillo. He atravesado momentos
          difíciles, experiencias dolorosas, frustraciones y sacrificios que
          me han puesto a prueba en más de una ocasión.
        </p>

        <p>
          Pero cada una de esas experiencias también me ha enseñado algo. He
          aprendido a levantarme, a seguir adelante y a encontrar nuevas
          maneras de comprender lo que sucede a mi alrededor.
        </p>

        <p>
          Con el tiempo, todo ese recorrido personal se convirtió en una
          parte importante de mi manera de ver la vida y de la motivación
          que hoy me lleva a compartir mis conocimientos con otras personas.
        </p>
      </div>
    </div>
  </section>

  <!-- ENCUENTRO CON LA ASTROLOGÍA -->
  <section class="about-discovery">
    <div class="container about-discovery__inner">
      <div class="about-discovery__visual">
        <div class="about-discovery__circle">
          <div class="about-discovery__symbol">✧</div>
          <span>ASTROLOGÍA</span>
          <small>TRADICIONAL</small>
        </div>

        <div
          class="about-discovery__decor about-discovery__decor--one"></div>
        <div
          class="about-discovery__decor about-discovery__decor--two"></div>
      </div>

      <div class="about-discovery__content">
        <p class="eyebrow">UN NUEVO CAMINO</p>

        <h2>
          Hace cinco años
          <em>descubrí algo que cambiaría mi camino.</em>
        </h2>

        <p>
          Fue entonces cuando descubrí la astrología tradicional. Al
          principio, llegó a mi vida como una manera de buscar respuestas y
          comprenderme mejor.
        </p>

        <p>
          Poco a poco, mi curiosidad se convirtió en una verdadera
          dedicación. Empecé a estudiar sus fundamentos, a practicar sus
          técnicas y a profundizar en un conocimiento que me permitía
          observar la vida desde otra perspectiva.
        </p>

        <p>
          Lo que comenzó como una búsqueda personal terminó convirtiéndose
          en una parte esencial de mi vida.
        </p>
      </div>
    </div>
  </section>

  <!-- ESTUDIO Y EXPERIENCIA -->
  <section class="about-learning">
    <div class="container">
      <div class="about-section-heading">
        <p class="eyebrow">MI RECORRIDO</p>

        <h2>
          Un conocimiento que
          <em>se construye con dedicación.</em>
        </h2>

        <p>
          La astrología tradicional es mucho más que interpretar signos. Es
          un conocimiento que requiere estudio, práctica y constancia.
        </p>
      </div>

      <div class="about-learning__grid">
        <article class="learning-card">
          <span class="learning-card__number">01</span>
          <span class="learning-card__symbol">☾</span>

          <h3>Descubrir</h3>

          <p>
            Una búsqueda personal que despertó mi interés por la astrología
            y sus posibilidades de interpretación.
          </p>
        </article>

        <article class="learning-card">
          <span class="learning-card__number">02</span>
          <span class="learning-card__symbol">✧</span>

          <h3>Estudiar y practicar</h3>

          <p>
            Cinco años de dedicación al estudio, la práctica y la
            transmisión de los conocimientos de astrología tradicional.
          </p>
        </article>

        <article class="learning-card">
          <span class="learning-card__number">03</span>
          <span class="learning-card__symbol">✦</span>

          <h3>Compartir</h3>

          <p>
            Llevar lo aprendido a otras personas a través de lecturas,
            contenidos y espacios de formación.
          </p>
        </article>
      </div>
    </div>
  </section>

  <!-- FILOSOFÍA -->
  <section class="about-philosophy">
    <div class="container about-philosophy__inner">
      <div class="about-philosophy__content">
        <p class="eyebrow">MI FORMA DE ENTENDERLA</p>

        <h2>
          Más que predicciones,
          <em>conocimiento para comprender.</em>
        </h2>

        <p>
          No entiendo la astrología como una simple colección de
          predicciones. Para mí, es un conocimiento que merece ser estudiado
          con profundidad y compartido con responsabilidad.
        </p>

        <p>
          Mi manera de acercarme a ella nace de la experiencia, del estudio
          y de la práctica. Cada lectura es una oportunidad para explorar
          una carta y comprender mejor el lenguaje de la astrología
          tradicional.
        </p>

        <p>
          Quiero transmitir lo que he aprendido de una manera cercana, clara
          y accesible, sin perder de vista la profundidad de esta
          disciplina.
        </p>
      </div>

      <div class="about-philosophy__visual">
        <div class="philosophy-orbit philosophy-orbit--one"></div>
        <div class="philosophy-orbit philosophy-orbit--two"></div>

        <div class="philosophy-center">
          <span>✧</span>
          <p>CONOCIMIENTO</p>
          <small>EXPERIENCIA · ASTROLOGÍA</small>
        </div>
      </div>
    </div>
  </section>

  <!-- COMUNIDAD -->
  <section class="about-community">
    <div class="container about-community__inner">
      <div class="about-community__heading">
        <p class="eyebrow">UNA COMUNIDAD QUE CRECE</p>

        <h2>
          Compartir lo aprendido
          <em>con miles de personas.</em>
        </h2>

        <p>
          Con el tiempo, decidí llevar este conocimiento más allá de mi
          propio recorrido y empezar a compartirlo en redes.
        </p>
      </div>

      <div class="about-community__stat">
        <span class="about-community__number">24.000+</span>
        <span class="about-community__label">PERSONAS EN TIKTOK</span>

        <p>
          Una comunidad que ha crecido alrededor de la astrología, el
          aprendizaje y las ganas de descubrir algo más.
        </p>

        <a
          href="https://www.tiktok.com/@sarastrologia"
          target="_blank"
          rel="noopener noreferrer"
          class="about-community__button">
          Sígueme en TikTok <span>↗</span>
        </a>
      </div>
    </div>
  </section>

  <!-- NACIMIENTO DE ASTROHALL -->
  <section class="about-astrohall">
    <div class="container about-astrohall__inner">
      <div class="about-astrohall__mark">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="17"
            stroke="currentColor"
            stroke-width="1.2" />
          <circle
            cx="24"
            cy="24"
            r="9"
            stroke="currentColor"
            stroke-width="1.2" />
          <path
            d="M24 3V45M3 24H45"
            stroke="currentColor"
            stroke-width="1.2" />
          <path
            d="M24 13L27 21L35 24L27 27L24 35L21 27L13 24L21 21Z"
            fill="currentColor" />
        </svg>
      </div>

      <p class="eyebrow">EL NACIMIENTO DE ASTROHALL</p>

      <h2>
        Una historia personal
        <em>que se convirtió en un proyecto.</em>
      </h2>

      <p>
        AstroHall nace como el siguiente paso de este recorrido: un espacio
        dedicado a quienes buscan algo más que predicciones y sienten
        curiosidad por conocer la astrología tradicional.
      </p>

      <p>
        Aquí quiero compartir lo que he estudiado y aprendido, ofrecer
        lecturas astrológicas y crear formaciones que permitan a otras
        personas acercarse a este conocimiento.
      </p>

      <p>
        Mi deseo es que AstroHall sea un lugar donde descubrir, aprender y
        encontrar nuevas perspectivas a través de la astrología.
      </p>

      <div class="about-astrohall__signature">
        Con cariño, Sara
        <span>✦</span>
      </div>
    </div>
  </section>

  <!-- CTA FINAL -->
  <section class="about-cta">
    <div class="container about-cta__inner">
      <p class="eyebrow">TE DOY LA BIENVENIDA</p>

      <h2>
        Me encantará acompañarte
        <em>en tu propio descubrimiento.</em>
      </h2>

      <p>
        Explora las consultas y formaciones de AstroHall y descubre todo lo
        que la astrología tradicional puede ofrecerte.
      </p>

      <div class="about-cta__actions">
        <a href="<?php echo esc_url(home_url('/servicios/')); ?>" class="about-cta__button">
          Conoce los servicios
          <span>↗</span>
        </a>

        <a href="<?php echo esc_url(home_url('/formacion/')); ?>" class="about-cta__button">
          Explora las formaciones
        </a>
      </div>
    </div>
  </section>

</main>

<?php get_footer(); ?>