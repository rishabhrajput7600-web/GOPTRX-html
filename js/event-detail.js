(function ($) {

/*======================================
    Event Listing Tabbing JS Start
======================================*/
    $('.event__detail_slider').slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        fade: true,
        asNavFor: '.event__detail_thumb_slider',

        prevArrow: $('.event_detail_prev-btn'),
        nextArrow: $('.event_detail_next-btn')
    });

    $('.event__detail_thumb_slider').slick({
        slidesToShow: 5,
        slidesToScroll: 1,
        asNavFor: '.event__detail_slider',
        dots: false,
        centerMode: true,
        centerPadding: '0px',
        focusOnSelect: true
    });
/*======================================
    Event Listing Tabbing JS End
=======================================*/

}) (jQuery);