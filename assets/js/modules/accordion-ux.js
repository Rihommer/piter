export function initAccordion($) {
    $(document).on('click', '.accordion__item', function(e) {
        const $target = $(e.target);
        if (!$target.closest('button, a, [data-toggle="collapse"]').length) {
            $(this).find('.accordion__button').trigger('click');
        }
    });
}