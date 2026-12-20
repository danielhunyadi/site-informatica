// Versiunea în limba engleză: paginile sunt în src/pages/en/, cu slug-uri în engleză.
// `routes` leagă fiecare pagină românească de corespondenta ei engleză (folosit de comutatorul RO/EN).
export type Lang = 'ro' | 'en';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const routes: [ro: string, en: string][] = [
  ['/', '/en/'],
  ['/despre', '/en/about'],
  ['/echipa', '/en/team'],
  ['/noutati', '/en/news'],
  ['/contact', '/en/contact'],
  ['/admitere', '/en/admission'],
  ['/programe/licenta', '/en/programmes/bachelor'],
  ['/programe/master', '/en/programmes/master'],
  ['/programe/cybersecurity', '/en/programmes/cybersecurity'],
  ['/studenti', '/en/students'],
  ['/cercetare', '/en/research'],
];

const strip = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

/** Calea paginii curente, fără `base` și fără slash final. */
export const pagePath = (url: URL) => strip(url.pathname.slice(base.length) || '/');

export const getLang = (url: URL): Lang => (/^\/en(\/|$)/.test(pagePath(url)) ? 'en' : 'ro');

/** Pagina corespondentă în cealaltă limbă (sau pagina principală, dacă nu există). */
export const altPath = (url: URL): string => {
  const p = pagePath(url);
  const lang = getLang(url);
  const norm = (x: string) => strip(x);
  // știrile au același id în ambele limbi
  const news = p.match(/^(?:\/en)?\/(?:noutati|news)\/(.+)$/);
  if (news) return lang === 'ro' ? `/en/news/${news[1]}` : `/noutati/${news[1]}`;
  const hit = routes.find(([ro, en]) => norm(lang === 'ro' ? ro : en) === p);
  if (hit) return lang === 'ro' ? hit[1] : hit[0];
  return lang === 'ro' ? '/en/' : '/';
};

const titles: Record<string, string> = {
  'Prof. univ. dr.': 'Professor, PhD',
  'Conf. univ. dr.': 'Associate Professor, PhD',
  'Lect. univ. dr.': 'Lecturer, PhD',
  'Asist. univ. drd.': 'Teaching Assistant, PhD candidate',
};
export const academicTitle = (t: string | undefined, lang: Lang) => (t && lang === 'en' ? titles[t] ?? t : t);

export const ui = {
  ro: {
    skip: 'Sari la conținut',
    home: 'Acasă',
    external: 'Legături externe',
    mainNav: 'Navigare principală',
    theme: 'Comută tema luminoasă / întunecată',
    menu: 'Deschide meniul',
    admissionCta: 'Admitere 2027',
    switchLabel: 'English version',
    switchShort: 'EN',
    copyright: 'Domeniul Informatică, ULBS',
    personalPage: 'Pagină personală ↗',
    cv: 'CV',
    publications: 'Listă de lucrări',
    photo: 'Fotografie',
    dateLocale: 'ro-RO',
  },
  en: {
    skip: 'Skip to content',
    home: 'Home',
    external: 'External links',
    mainNav: 'Main navigation',
    theme: 'Toggle light / dark theme',
    menu: 'Open menu',
    admissionCta: 'Admission 2027',
    switchLabel: 'Versiunea în limba română',
    switchShort: 'RO',
    copyright: 'Computer Science, ULBS',
    personalPage: 'Personal page ↗',
    cv: 'CV',
    publications: 'Publications',
    photo: 'Photo of',
    dateLocale: 'en-GB',
  },
} as const;
