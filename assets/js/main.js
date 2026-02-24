import { initNavMenu } from './modules/nav-menu.js';
import { initAncorLinks } from './modules/ancor-links.js';
import { initDropdown } from './modules/dropdown.js';
import { initCurrencySwitcher } from './modules/currency-switcher.js';
import { initAccordion } from './modules/accordion-ux.js';

document.addEventListener('DOMContentLoaded', function() {
    if (typeof window.$ === 'undefined') {
        console.error('jQuery не загружен!');
        return;
    }
    
    const $ = window.$;
    const isDev = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    const modules = [
        { name: 'nav-menu', fn: initNavMenu, selector: '#menuToggle' },
        { name: 'ancor-links', fn: initAncorLinks, selector: 'a[href*="#"]' },
        { name: 'dropdown', fn: initDropdown, selector: '.custom-dropdown' },
        { name: 'currency-switcher', fn: initCurrencySwitcher, selector: '.rate__currency' },
        { name: 'accordion', fn: initAccordion, selector: '.accordion__item' }
    ];

    modules.forEach(module => {
        if ($(module.selector).length) {
            try {
                module.fn($);
                if (isDev) console.log(`✅ Модуль ${module.name} инициализирован`);
            } catch (error) {
                console.error(`❌ Ошибка в модуле ${module.name}:`, error);
            }
        } else {
            if (isDev) console.log(`ℹ️ Модуль ${module.name} пропущен (нет элементов)`);
        }
    });
});