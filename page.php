
<?php
get_header();
?>

<main class="site-page">
    <div class="container">

        <?php while (have_posts()) : the_post(); ?>

            <?php the_content(); ?>

        <?php endwhile; ?>

    </div>
</main>

<?php
get_footer();
?>
