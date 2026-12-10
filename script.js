$(document).ready(function () {

    // Smooth entrance animation
    $(".page-heading").hide().fadeIn(1000);

    // Scroll reveal
    function revealElements() {
        $(".reveal").each(function () {
            let position = $(this).offset().top;
            let screenBottom = $(window).scrollTop() +
                               $(window).height() - 50;

            if (screenBottom > position) {
                $(this).addClass("visible");
            }
        });
    }

    revealElements();

    $(window).on("scroll", revealElements);

    // Navigation hover effect
    $(".navbar nav a").hover(
        function () {
            $(this).stop().animate({ opacity: 0.7 }, 150);
        },
        function () {
            $(this).stop().animate({ opacity: 1 }, 150);
        }
    );

    // Project card hover
    $(".project-item, .section-card").hover(
        function () {
            $(this).css("border-color", "#23bea9");
        },
        function () {
            $(this).css("border-color", "#e5ebf1");
        }
    );

});