(function ($) {

/*======================================
    Event Listing Tabbing JS Start
======================================*/
    if ($('.event__listing_tab').length) {

        function activateTab(tabId) {
            $('.event__listing_tab').removeClass('active');
            $('.event__listing_tab[data-id="' + tabId + '"]').addClass('active');

            $('.event__listing_details')
                .removeClass('tab-active')
                .hide();

            var activeTab = $('.event__listing_details[data-id="' + tabId + '"]');

            activeTab
                .css('display', 'flex')
                .hide()
                .fadeIn(300)
                .addClass('tab-active');

            setTimeout(function () {
                if (typeof splideInstances !== "undefined") {
                    splideInstances.forEach(function (splide) {
                        splide.refresh();
                    });
                }
            }, 300);
        }

        // Click event
        $('.event__listing_tab').on('click', function () {
            var tabId = $(this).data('id');
            activateTab(tabId);
        });

        // Page load par default active tab show karega
        var defaultTab = $('.event__listing_tab.active').data('id');

        if (!defaultTab) {
            defaultTab = $('.event__listing_tab').first().data('id');
        }

        activateTab(defaultTab);
    }
/*======================================
    Event Listing Tabbing JS End
=======================================*/

}) (jQuery);