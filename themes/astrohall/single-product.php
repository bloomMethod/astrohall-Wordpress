    <?php

    /**
     * Plantilla individual de productos WooCommerce.
     *
     * @package AstroHall
     */

    defined('ABSPATH') || exit;

    get_header();
    ?>

    <main class="product-page">

        <?php while (have_posts()) : the_post(); ?>

            <?php
            global $product;

            $product = wc_get_product(get_the_ID());

            if (!$product) {
                continue;
            }
            ?>

            <section class="product-detail">

                <div class="product-detail__container">

                    <div class="product-detail__gallery">

                        <?php
                        if ($product->get_image_id()) {
                            echo wp_kses_post(
                                $product->get_image('woocommerce_single')
                            );
                        } else {
                            echo wp_kses_post(
                                wc_placeholder_img('woocommerce_single')
                            );
                        }
                        ?>

                    </div>

                    <div class="product-detail__content">

                        <span class="product-detail__eyebrow">
                            ESPACIO ASTROHALL
                        </span>

                        <h1 class="product-detail__title">
                            <?php the_title(); ?>
                        </h1>

                        <div class="product-detail__price">
                            <?php echo wp_kses_post($product->get_price_html()); ?>
                        </div>

                        <div class="product-detail__description">
                            <?php
                            echo wp_kses_post(
                                wpautop($product->get_short_description())
                            );
                            ?>
                        </div>

                        <div class="product-detail__cart">

                            <?php
                            ob_start();

                            woocommerce_template_single_add_to_cart();

                            $add_to_cart_form = ob_get_clean();

                            $add_to_cart_form = preg_replace(
                                '/<form\b/',
                                '<form target="_blank"',
                                $add_to_cart_form,
                                1
                            );

                            echo $add_to_cart_form;
                            ?>

                        </div>

                    </div>

                </div>
            </section>

        <?php endwhile; ?>

    </main>

    <?php get_footer(); ?>