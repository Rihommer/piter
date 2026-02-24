export function initDropdown($) {
    function positionMenu($btn, $menu) {
        const btnOffset = $btn.offset();
        if (!btnOffset) return;

        const btnWidth = $btn.outerWidth();
        const menuWidth = $menu.outerWidth();
        const windowWidth = $(window).width();

        if (btnOffset.left + menuWidth > windowWidth) {
            $menu.addClass('custom-dropdown-menu-center');
        } else {
            $menu.removeClass('custom-dropdown-menu-center');
        }
    }

    $('.custom-dropdown').each(function() {
        const $dropdown = $(this);
        const $btn = $dropdown.find('.custom-dropdown-btn');
        const $menu = $dropdown.find('.custom-dropdown-menu');

        if (!$btn.length || !$menu.length) return;

        $btn.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            if ($menu.hasClass('show')) {
                $menu.removeClass('show');
            } else {
                $('.custom-dropdown-menu').removeClass('show');
                positionMenu($btn, $menu);
                $menu.addClass('show');
            }
        });
    });

    $(document).on('click', function(e) {
        $('.custom-dropdown-menu.show').each(function() {
            const $menu = $(this);
            const $btn = $menu.closest('.custom-dropdown').find('.custom-dropdown-btn');

            if (!$btn.is(e.target) && !$btn.has(e.target).length &&
                !$menu.is(e.target) && !$menu.has(e.target).length) {
                $menu.removeClass('show');
            }
        });
    });

    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' || e.keyCode === 27) {
            $('.custom-dropdown-menu.show').removeClass('show');
        }
    });

    $(window).on('resize', function() {
        $('.custom-dropdown-menu.show').each(function() {
            const $menu = $(this);
            const $btn = $menu.closest('.custom-dropdown').find('.custom-dropdown-btn');
            positionMenu($btn, $menu);
        });
    });
}