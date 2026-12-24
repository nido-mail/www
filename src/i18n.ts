export const langs = ['en', 'es'] as const;
export type Lang = (typeof langs)[number];

/** Both languages sit side by side, so a text can't be left untranslated. */
export const useT =
  (lang: Lang) =>
  (en: string, es: string): string =>
    lang === 'es' ? es : en;

export const langPaths = () => langs.map((lang) => ({ params: { lang } }));
