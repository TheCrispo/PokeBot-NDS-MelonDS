const uiLanguage = (() => {
    const storageKey = 'pokebot-nds.uiLanguage';
    const chineseText = new WeakMap();
    let current = 'zh-Hans';

    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === 'en' || saved === 'zh-Hans') current = saved;
    } catch {
        // Keep language selection usable when browser storage is unavailable.
    }

    function apply(root = document) {
        for (const option of root.querySelectorAll('#language-options button')) {
            option.setAttribute('aria-pressed', option.value === current);
        }
        const elements = [...root.querySelectorAll('[data-i18n-en]')];
        if (root.matches?.('[data-i18n-en]')) elements.unshift(root);

        for (const element of elements) {
            const property = element.tagName === 'OPTGROUP' ? 'label' : 'textContent';
            if (!chineseText.has(element)) chineseText.set(element, element[property]);
            element[property] = current === 'en'
                ? element.getAttribute('data-i18n-en')
                : chineseText.get(element);
        }
    }

    function set(language) {
        if (language !== 'en' && language !== 'zh-Hans') return;
        current = language;
        try {
            localStorage.setItem(storageKey, language);
        } catch {
            // The current page still changes language without persistence.
        }
        document.documentElement.lang = current;
        apply();
    }

    document.documentElement.lang = current;
    apply();

    return {
        apply,
        set,
        get: () => current,
        text: (chinese, english) => current === 'en' ? english : chinese
    };
})();
