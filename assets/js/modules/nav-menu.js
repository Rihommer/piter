export function initNavMenu($) {
    const $menuToggle = $('#menuToggle');
    const $mobileMenu = $('#mobileMenu');

    if (!$menuToggle.length || !$mobileMenu.length) return;

    const ANIMATION_DURATION = 300;
    const DESKTOP_BREAKPOINT = 768;

    function updateAriaAttributes(isOpen) {
        $menuToggle
            .attr('aria-expanded', isOpen)
            .attr('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');

        $mobileMenu.attr('aria-hidden', !isOpen);
    }

    function closeMenu(returnFocus = true) {
        if (!$mobileMenu.hasClass('show')) return;

        $menuToggle.removeClass('active');
        $mobileMenu.removeClass('show');
        updateAriaAttributes(false);

        if (returnFocus) {
            $menuToggle.focus();
        }
    }

    function openMenu() {
        if ($mobileMenu.hasClass('show')) return;

        $menuToggle.addClass('active');
        $mobileMenu.addClass('show');
        updateAriaAttributes(true);

        setTimeout(() => {
            if ($mobileMenu.hasClass('show')) {
                $mobileMenu.find('.nav-link').first().focus();
            }
        }, 100);
    }

    function toggleMenu() {
        if ($mobileMenu.hasClass('show')) {
            closeMenu(true);
        } else {
            openMenu();
        }
    }

    $menuToggle.on('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });

    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && $mobileMenu.hasClass('show')) {
            closeMenu(true);
        }
    });

    $(document).on('click', function(event) {
        if (!$mobileMenu.hasClass('show')) return;
        
        const $target = $(event.target);
        if ($target.closest($menuToggle).length || $target.closest($mobileMenu).length) {
            return;
        }

        closeMenu(true);
    });

    $mobileMenu.on('click', '.nav-link', function() {
        closeMenu(true);
    });

    $(window).on('resize', function() {
        const isDesktop = $(window).width() >= DESKTOP_BREAKPOINT;

        if (isDesktop) {
            $mobileMenu
                .removeClass('show')
                .attr('aria-hidden', 'false');

            $menuToggle
                .removeClass('active')
                .attr('aria-expanded', 'false')
                .attr('aria-label', 'Открыть меню');
        }
    });

    function init() {
        const isDesktop = $(window).width() >= DESKTOP_BREAKPOINT;

        if (isDesktop) {
            $mobileMenu
                .attr('aria-hidden', 'false');
        } else {
            $mobileMenu
                .removeClass('show')
                .attr('aria-hidden', 'true');

            $menuToggle
                .attr('aria-expanded', 'false')
                .attr('aria-label', 'Открыть меню');
        }
    }
    init();
}