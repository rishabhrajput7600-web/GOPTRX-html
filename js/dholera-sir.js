(function ($) {

      $('.tab-menu li').on('click', function(){
		   	var target = $(this).attr('data-rel');
			$('.tab-menu li').removeClass('active');
		   	$(this).addClass('active');
		   	$("#"+target).fadeIn('slow').siblings(".tab-box").hide();
		   	return false;
  });

  
if ($(".logo_slider").length) {
  const swiper = new Swiper(".logo_slider", {
  speed: 10000,
  direction: "horizontal",
  loop: true,
  slidesPerView: 2,
  freeMode: true,
  zoom: true,
  keyboard: true,
  pagination: false,
  navigation: false,
spaceBetween: 30,

  autoplay: {
    delay: 0
  },

  breakpoints: {
    767: {
      slidesPerView: 4,
    },
    1000: {
      slidesPerView: 5,
    },
    1200: {
      slidesPerView: 7,
    }
  },

});
}

 

    if($(".insights_slider").length) {
        const you_may_likeSlider = new Swiper(".insights_slider", {
            loop: false,
            slidesPerView: 3,
            spaceBetween: 20,
             navigation: {
                 prevEl: ".insights_prev",
                 nextEl: ".insights_next",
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

    
}) (jQuery);