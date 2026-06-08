(function ($) {

/*==================================
        Toggle JS Start
==================================*/
    $("#toggle").click(function () {
        $(this).toggleClass("on");
        $(".nav_wrapper").slideToggle();
    });
/*==================================
        Toggle JS End
==================================*/


/*==================================
        Search Bar JS Start
==================================*/
    // Toggle open/close on search icon click
    $(".search_menu, .search_menu a").click(function (e) {
        e.preventDefault();
        e.stopPropagation();
        $("#searchOverlay").toggleClass("active");
    });

    // Close when clicking outside search box
    $(document).click(function (e) {
        if (!$(e.target).closest(".search_box, .search_menu").length) {
            $("#searchOverlay").removeClass("active");
        }
    });
/*==================================
        Search Bar JS End
==================================*/


/*==================================
        Background Image Add Start
==================================*/
    if ($('.bg_img').length) {
        $('.bg_img').each(function () {
            const el = $(this),
                src = el.attr('src'),
                parent = el.parent();
            parent.css({
                'background-image': `url(${src})`,
                'background-size': 'cover',
                'background-position': '50% 50%',
                'background-repeat': 'no-repeat',
            });
            el.hide();
        });
    }
/*==================================
        Background Image Add End
==================================*/


/*==================================
        Homer Banner Slider JS Start
    ================================= */
    if ($(".home__banner_slider").length) {

        var thumbSwiper = new Swiper(".thumb__home_banner_slider", {
            loop: false,
            slidesPerView: 1,
            allowTouchMove: false
        });

        var mainSwiper = new Swiper(".home__banner_slider", {
            loop: false,
            speed: 2000,
            centeredSlides: true,

            navigation: {
                nextEl: ".banner_next",
                prevEl: ".banner_prev",
            },

            on: {
                init: function () {
                    updateThumb(this);
                },
                slideChange: function () {
                    updateThumb(this);
                }
            }
        });

        function updateThumb(swiper) {
            let nextIndex = swiper.activeIndex + 1;

            // last slide pe ho to kuch na dikhaye ya first dikhaye
            if (nextIndex >= swiper.slides.length) {
                nextIndex = 0; // ya return; agar blank chahiye
            }

            thumbSwiper.slideTo(nextIndex);
        }
    }
/*==================================
        Homer Banner Slider JS End
==================================*/

/*==================================================
        Leadership Section Background Image Add Start
==================================================*/
    if ($('.leadership_bg_img').length) {
        $('.leadership_bg_img').each(function () {
            const el = $(this),
                src = el.attr('src'),
                parent = el.parent();
            parent.css({
                'background-image': `url(${src})`,
                'background-size': 'cover',
                'background-position': 'top',
                'background-repeat': 'no-repeat',
            });
            el.hide();
        });
    }
/*==================================================
        Leadership Section Background Image Add End
==================================================*/


/*==================================
        Counter Slider JS Start
==================================*/
    if ($(".counter__slider").length) {
        const keypointSlider = new Swiper(".counter__slider", {
            slidesPerView: 1,
            // autoplay: {
            //     delay: 5000,
            // },
            loop: false,
            navigation: {
                prevEl: ".counter_prev-btn",
                nextEl: ".counter_next-btn",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1.15,
                },
                600: {
                    slidesPerView: 2.2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                },
            }
        });
    }
/*==================================
        Counter Slider JS End
==================================*/


/*==================================
        Testimonials Slider JS Start
==================================*/
    if ($(".testimonials__slider").length) {
        const you_may_likeSlider = new Swiper(".testimonials__slider", {
            loop: true,
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides: true,
            centeredSlidesBounds: true,

            navigation: {
                prevEl: ".prev-btn-testimonials",
                nextEl: ".next-btn-testimonials",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                600: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                    // centeredSlides: false,
                },
                992: {
                    slidesPerView: 2,
                },
                1200: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
            }
        });
    }
/*==================================
        Testimonials Slider JS End
==================================*/


/*==================================
        Leadership Active JS Start
==================================*/
    if ($('.leadership__section .single__item').length) {
        $('.leadership__section .single__item').click(function () {
            $('.single__item').removeClass('active');
            $(this).addClass('active');
        });
    }
/*==================================
        Leadership Active JS End
==================================*/


/*==================================
        Insights Slider JS Start
==================================*/
    if ($(".insights__slider").length) {
        const you_may_likeSlider = new Swiper(".insights__slider", {
            loop: false,
            slidesPerView: 3,
            spaceBetween: 20,
            navigation: {
                prevEl: ".prev-btn-insights",
                nextEl: ".next-btn-insights",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                600: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                    centeredSlides: false,
                },
                992: {
                    slidesPerView: 2,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
            }
        });
    }
/*==================================
        Insights Slider JS End
==================================*/


/*========================================
        Featured Project Section Start
=========================================*/
    // Thumbnail Slider
    var sliderThumbnail = new Swiper('.featured_project_slider_content', {
        slidesPerView: 1,
        spaceBetween: 10,
        freeMode: true,
        watchSlidesProgress: true,
    });

    // Main Slider
    var mainSlider = new Swiper('.featured_project_slider', {
        slidesPerView: 1.26,
        spaceBetween: 40,
        speed: 600,

        navigation: {
            prevEl: ".featured_prev",
            nextEl: ".featured_next",
        },

        thumbs: {
            swiper: sliderThumbnail
        },

        breakpoints: {
            220: {
                slidesPerView: 1,
                spaceBetween: 14,
                centeredSlides: true,
            },
            600: {
                slidesPerView: 1.1,
                spaceBetween: 16,
                centeredSlides: false,
            },
            992: {
                slidesPerView: 1.28,
                spaceBetween: 30,
            },
            1200: {
                slidesPerView: 1.26,
                spaceBetween: 40,
            },
        }
    });
/*========================================
        Featured Project Section End
=========================================*/


/*========================================
        Featured Location Accordion Start
========================================*/
    if ($(".featured_location_accordion").length) {

        // Sab content hide
        $(".featured_location_accordion .featured__location_content_area").hide();

        // First item open
        $(".featured_location_accordion .featured__location_accordion__item:first .featured__location_content_area").show();
        $(".featured_location_accordion .featured__location_accordion__item:first").addClass("active");

        // Click event
        $(".featured_location_accordion .featured__location_accordion_header").on("click", function () {

            if ($(this).next(".featured__location_content_area").is(":visible")) {

                $(this).next(".featured__location_content_area").slideUp();
                $(this).parent().removeClass("active");

            } else {

                $(".featured_location_accordion .featured__location_content_area").slideUp();
                $(".featured_location_accordion .featured__location_accordion__item").removeClass("active");

                $(this).next(".featured__location_content_area").slideDown();
                $(this).parent().addClass("active");
            }
        });
    }
/*========================================
        Featured Location Accordion End
========================================*/


/*================================
        ScrollSmooth JS Start
================================*/
    $(document).ready(function () {
        // Register GSAP Plugins
        gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

        //Smooth Scroll
        gsap.config({
            nullTargetWarn: false,
        });
        let smoother = ScrollSmoother.create({
            smooth: 2,
            effects: true,
            smoothTouch: 0.1,
            normalizeScroll: false,
            ignoreMobileResize: true,
        });
    });
/*================================
        ScrollSmooth JS End
================================*/


/*================================
        Share btn JS Start
================================*/
    $(document).ready(function () {
        $(".main__share_btn").click(function (e) {
            e.preventDefault();
            $(".share__btn").toggleClass("open");
            $(this).toggleClass("active");
        });
    });
/*================================
        Share btn JS End
================================*/


/*====================================
        Enquire Now POP-UP JS Start
====================================*/
    document.addEventListener("DOMContentLoaded", function () {
        window.openPopup = function () {
            document.getElementById("popup").style.display = "flex";
            document.body.classList.add("popup-open");
        };
        window.closePopup = function () {
            document.getElementById("popup").style.display = "none";
            document.body.classList.remove("popup-open");
        };
    });
/*====================================
        Enquire Now POP-UP JS End
====================================*/

})(jQuery);