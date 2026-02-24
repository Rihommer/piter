export function initAncorLinks($) {
    const HEADER_OFFSET = 70;

    $(document).on('click', 'a[href*="#"]:not([href="#"]):not([data-toggle="dropdown"])', function(e) {
        const targetId = this.hash;

        if (!targetId || targetId === '#') {
            return;
        }

        const $target = $(targetId);

        if ($target.length) {
            e.preventDefault();

            $('html, body').stop(true, false).animate({
                scrollTop: $target.offset().top - HEADER_OFFSET
            }, 800, 'swing', function() {
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                } else {
                    window.location.hash = targetId;
                }
            });
        }
    });
    
    function scrollToHashIfExists() {
        const hash = window.location.hash;
        if (hash) {
            const $target = $(hash);
            if ($target.length) {
                setTimeout(() => {
                    $('html, body').scrollTop($target.offset().top - HEADER_OFFSET);
                }, 100);
            }
        }
    }

    scrollToHashIfExists();
}