import { DICT } from './dict.js';
import { getLang, setLang } from '../state/store.js';

export function t(key, vars = {}) {
    const lang = getLang();
    const table = DICT[lang] || DICT.en;
    let str = table[key] || DICT.en[key] || key;

    Object.entries(vars).forEach(([k, v]) => {
        str = str.replaceAll(`{${k}}`, v);
    });
    return str;
}

export function applyDocumentDirection(lang = getLang()) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

export function toggleLanguage(onRerender) {
    const next = getLang() === 'en' ? 'ar' : 'en';
    setLang(next);
    applyDocumentDirection(next);
    if (typeof onRerender === 'function') {
        onRerender();
    }
}
