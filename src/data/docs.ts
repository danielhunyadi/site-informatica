// Documentele sunt găzduite în public/docs/ (copiate de pe site-ul vechi).
// Pentru a adăuga un document: puneți fișierul în public/docs/<secțiune>/ și adăugați o intrare aici.
export type Doc = { label: string; file: string; note?: string; /** eticheta în engleză */ en?: string };

export const admitere2026 = {
  licenta: [
    { label: 'Calendar, criterii și locuri', en: 'Calendar, criteria and places', file: '/docs/admitere-2026/calendar-criterii-licenta-2026.pdf', note: 'PDF · 2026' },
    { label: 'Acte necesare', en: 'Required documents', file: '/docs/admitere-2026/acte-necesare-licenta.pdf', note: 'PDF · 2026' },
    { label: 'Taxe de școlarizare', en: 'Tuition fees', file: '/docs/admitere-2026/taxa-licenta.pdf', note: 'PDF · 2026' },
  ],
  master: [
    { label: 'Calendar, criterii și locuri', en: 'Calendar, criteria and places', file: '/docs/admitere-2026/calendar-criterii-master-2026.pdf', note: 'PDF · 2026' },
    { label: 'Acte necesare', en: 'Required documents', file: '/docs/admitere-2026/acte-necesare-master.pdf', note: 'PDF · 2026' },
    { label: 'Taxe de școlarizare', en: 'Tuition fees', file: '/docs/admitere-2026/taxa-master.pdf', note: 'PDF · 2026' },
  ],
  general: [
    { label: 'Regulamentul de admitere ULBS 2026', en: 'ULBS admission regulations 2026', file: '/docs/admitere-2026/regulament-ulbs-2026.pdf', note: 'PDF · 2026' },
    { label: 'Ghid de înscriere online', en: 'Online application guide', file: '/docs/admitere-2026/ghid-admitere.pdf', note: 'PDF · 2026' },
    { label: 'Criterii și condiții speciale – Facultatea de Științe (Anexa 8)', en: 'Special criteria and conditions – Faculty of Sciences (Annex 8)', file: '/docs/admitere-2026/anexa-8-2026.pdf', note: 'PDF · 2026' },
  ],
} satisfies Record<string, Doc[]>;

export const licentaDisertatie2025: Doc[] = [
  { label: 'Tematică și bibliografie – proba scrisă (Capitole fundamentale de Informatică)', en: 'Topics and bibliography – written exam (Fundamentals of Computer Science)', file: '/docs/licenta-disertatie-2025/tematica-licenta-informatica-2025.pdf', note: 'PDF · 2026' },
  { label: 'Fișa de înscriere – licență', en: 'Registration form – bachelor’s thesis', file: '/docs/licenta-disertatie-2025/fisa-inscriere-licenta.pdf', note: 'PDF · 2026' },
  { label: 'Fișa de înscriere – disertație', en: 'Registration form – master’s thesis', file: '/docs/licenta-disertatie-2025/fisa-inscriere-disertatie.pdf', note: 'PDF · 2026' },
  { label: 'Declarație de originalitate', en: 'Declaration of originality', file: '/docs/licenta-disertatie-2025/declaratie-originalitate.pdf', note: 'PDF · 2026' },
  { label: 'Formatul lucrării de licență', en: 'Bachelor’s thesis format', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-licenta.pdf', note: 'PDF · există și varianta DOC' },
  { label: 'Formatul lucrării de licență (Word)', en: 'Bachelor’s thesis format (Word)', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-licenta.doc', note: 'DOC' },
  { label: 'Formatul lucrării de disertație', en: 'Master’s thesis format', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-disertatie.pdf', note: 'PDF · există și varianta DOC' },
  { label: 'Formatul lucrării de disertație (Word)', en: 'Master’s thesis format (Word)', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-disertatie.doc', note: 'DOC' },
  { label: 'Evaluarea lucrărilor de finalizare a studiilor', en: 'Assessment of final theses', file: '/docs/licenta-disertatie-2025/evaluare-licenta-disertatie.pdf', note: 'PDF · 2026' },
  { label: 'Îndrumar pentru evaluarea lucrărilor', en: 'Thesis assessment guide', file: '/docs/licenta-disertatie-2025/indrumar-evaluare-lucrari.pdf', note: 'PDF · 2026' },
];

export const structuraAnului: Doc[] = [
  { label: 'Structura anului universitar 2026–2027', en: 'Academic year structure 2026–2027', file: '/docs/orare/structura-anului-universitar-2026-2027.pdf', note: 'PDF · 2026' },
];

export const erasmusLinks = [
  { label: 'Erasmus+ – mobilități de studiu pentru studenți', en: 'Erasmus+ – study mobilities for students', href: 'https://international.ulbsibiu.ro/erasmus/erasmus-outgoing-students/' },
  { label: 'Programe intensive (BIP) și mobilități scurte', en: 'Blended intensive programmes (BIP) and short mobilities', href: 'https://international.ulbsibiu.ro/erasmus/blended-intensive-programme-or-short-term-mobilities/erasmus-outgoing-students-bip-short-mobilities/' },
  { label: 'Mobilități SEE (Norvegia, Islanda, Liechtenstein)', en: 'EEA mobilities (Norway, Iceland, Liechtenstein)', href: 'https://international.ulbsibiu.ro/programmes/see-students/' },
  { label: 'Regulamentul mobilităților Erasmus+ ULBS', en: 'ULBS Erasmus+ mobility regulations', href: 'https://senat.ulbsibiu.ro/wp-content/uploads/260123/7_Regulament%20mobilitati%20Erasmus_Senat_ianuarie2023.pdf', note: 'PDF · 2026' },
];

const noteEn = (n?: string) => n?.replace('există și varianta DOC', 'also available as DOC');

/** Legături pentru LinkList. În engleză: eticheta `en` și mențiunea că documentul e în română. */
export const toLinks = (docs: Doc[], lang: 'ro' | 'en' = 'ro') =>
  docs.map((d) =>
    lang === 'en'
      ? { label: d.en ?? d.label, href: d.file, note: [noteEn(d.note), 'in Romanian'].filter(Boolean).join(' · ') }
      : { label: d.label, href: d.file, note: d.note },
  );

