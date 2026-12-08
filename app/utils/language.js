export const LANGUAGE = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'uk';

export const byLanguage = (texts) => texts[LANGUAGE];
