export function initCurrencySwitcher($) {
    const USD_RATE = 70;
    const DEFAULT_CURRENCY = 'rub';
    
    const $priceElements = $('.rate__price, .rate__price-old');
    const $currencyButtons = $('.rate__currency');
    
    if (!$priceElements.length || !$currencyButtons.length) {
        return;
    }
    
    $priceElements.each(function() {
        const $this = $(this);
        const text = $this.text();
        const rubValue = parseInt(text.replace(/[^\d-]/g, ''), 10) || 0;
        $this.data('rub', rubValue);
    });
    
    const rubFormatter = new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    const usdFormatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    function updatePrices(currency) {
        $priceElements.each(function() {
            const $this = $(this);
            const rubValue = $this.data('rub');
            
            if (typeof rubValue !== 'number' || isNaN(rubValue)) {
                return;
            }
            
            if (currency === 'usd') {
                const usdValue = Math.round(rubValue / USD_RATE);
                $this.text(usdFormatter.format(usdValue));
            } else {
                $this.text(rubFormatter.format(rubValue));
            }
        });
    }
    
    function updateActiveButtons(currency) {
        $currencyButtons.removeClass('active');
        $currencyButtons.filter(`[data-currency="${currency}"]`).addClass('active');
    }
    
    $currencyButtons.on('click', function() {
        const currency = $(this).data('currency');
        updateActiveButtons(currency);
        updatePrices(currency);
    });
    
    updatePrices(DEFAULT_CURRENCY);
    updateActiveButtons(DEFAULT_CURRENCY);
}