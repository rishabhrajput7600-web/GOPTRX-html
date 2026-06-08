(function ($) {

/*==================================
    Leadership Section Start
==================================*/
    if ($(".about__us_leadership_slider").length) {
        const about__us_leadership_slider = new Swiper(".about__us_leadership_slider", {
            loop: false,
            slidesPerView: 4,
            spaceBetween: 20,
            // centeredSlides: true,
            // centeredSlidesBounds: true,

            navigation: {
                prevEl: ".leadership-prev",
                nextEl: ".leadership-next",
            },

            observer: true,
            observeParents: true,

            speed: 600,

            breakpoints: {
                220: {
                    slidesPerView: 1,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                767: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 16,
                },
                1200: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
            }
        });
    }
/*==================================
    Leadership Section End
==================================*/


/*==========================================
    Awards & Recognitions Section Start
========================================== */
    if($(".awards__recognitions_brand_slider").length) {
        const awards__recognitions_brand_slider = new Swiper(".awards__recognitions_brand_slider", {
            loop: false,
            slidesPerView: 3,
            spaceBetween: 50,
            centeredSlides: true,
            centeredSlidesBounds: true,
        
            navigation: {
                prevEl: ".trusted-brand-prev",
                nextEl: ".trusted-brand-next",
            },
            speed: 600,
            breakpoints: {
                220: {
                    slidesPerView: 1,
                    spaceBetween: 14,
                    centeredSlides: true,
                },
                767: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                    centeredSlides: false,

                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 3,
                    spaceBetween: 50,
                },
            }
        });
    }
/*==========================================
    Awards & Recognitions Section End
========================================== */

}) (jQuery);