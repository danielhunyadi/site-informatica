// Documentele sunt găzduite în public/docs/ (copiate de pe site-ul vechi).
// Pentru a adăuga un document: puneți fișierul în public/docs/<secțiune>/ și adăugați o intrare aici.
export type Doc = { label: string; file: string; note?: string };

export const admitere2026 = {
  licenta: [
    { label: 'Calendar, criterii și locuri', file: '/docs/admitere-2026/calendar-criterii-licenta-2026.pdf', note: 'PDF' },
    { label: 'Acte necesare', file: '/docs/admitere-2026/acte-necesare-licenta.pdf', note: 'PDF' },
    { label: 'Taxe de școlarizare', file: '/docs/admitere-2026/taxa-licenta.pdf', note: 'PDF' },
  ],
  master: [
    { label: 'Calendar, criterii și locuri', file: '/docs/admitere-2026/calendar-criterii-master-2026.pdf', note: 'PDF' },
    { label: 'Acte necesare', file: '/docs/admitere-2026/acte-necesare-master.pdf', note: 'PDF' },
    { label: 'Taxe de școlarizare', file: '/docs/admitere-2026/taxa-master.pdf', note: 'PDF' },
  ],
  general: [
    { label: 'Regulamentul de admitere ULBS 2026', file: '/docs/admitere-2026/regulament-ulbs-2026.pdf', note: 'PDF' },
    { label: 'Ghid de înscriere online', file: '/docs/admitere-2026/ghid-admitere.pdf', note: 'PDF' },
    { label: 'Criterii și condiții speciale – Facultatea de Științe (Anexa 8)', file: '/docs/admitere-2026/anexa-8-2026.pdf', note: 'PDF' },
  ],
} satisfies Record<string, Doc[]>;

export const licentaDisertatie2025: Doc[] = [
  { label: 'Tematică și bibliografie – proba scrisă (Capitole fundamentale de Informatică)', file: '/docs/licenta-disertatie-2025/tematica-licenta-informatica-2025.pdf', note: 'PDF' },
  { label: 'Fișa de înscriere – licență', file: '/docs/licenta-disertatie-2025/fisa-inscriere-licenta.pdf', note: 'PDF' },
  { label: 'Fișa de înscriere – disertație', file: '/docs/licenta-disertatie-2025/fisa-inscriere-disertatie.pdf', note: 'PDF' },
  { label: 'Declarație de originalitate', file: '/docs/licenta-disertatie-2025/declaratie-originalitate.pdf', note: 'PDF' },
  { label: 'Formatul lucrării de licență', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-licenta.pdf', note: 'PDF · există și varianta DOC' },
  { label: 'Formatul lucrării de licență (Word)', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-licenta.doc', note: 'DOC' },
  { label: 'Formatul lucrării de disertație', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-disertatie.pdf', note: 'PDF · există și varianta DOC' },
  { label: 'Formatul lucrării de disertație (Word)', file: '/docs/licenta-disertatie-2025/formatul-lucrarii-de-disertatie.doc', note: 'DOC' },
  { label: 'Evaluarea lucrărilor de finalizare a studiilor', file: '/docs/licenta-disertatie-2025/evaluare-licenta-disertatie.pdf', note: 'PDF' },
  { label: 'Îndrumar pentru evaluarea lucrărilor', file: '/docs/licenta-disertatie-2025/indrumar-evaluare-lucrari.pdf', note: 'PDF' },
];

export const structuraAnului: Doc[] = [
  { label: 'Structura anului universitar 2025–2026', file: '/docs/orare/structura-anului-universitar-2025-2026.pdf', note: 'PDF' },
];

export const erasmusLinks = [
  { label: 'Erasmus+ – mobilități de studiu pentru studenți', href: 'https://international.ulbsibiu.ro/erasmus/erasmus-outgoing-students/' },
  { label: 'Programe intensive (BIP) și mobilități scurte', href: 'https://international.ulbsibiu.ro/erasmus/blended-intensive-programme-or-short-term-mobilities/erasmus-outgoing-students-bip-short-mobilities/' },
  { label: 'Mobilități SEE (Norvegia, Islanda, Liechtenstein)', href: 'https://international.ulbsibiu.ro/programmes/see-students/' },
  { label: 'Regulamentul mobilităților Erasmus+ ULBS', href: 'https://senat.ulbsibiu.ro/wp-content/uploads/260123/7_Regulament%20mobilitati%20Erasmus_Senat_ianuarie2023.pdf', note: 'PDF' },
];

export const toLinks = (docs: Doc[]) => docs.map((d) => ({ label: d.label, href: d.file, note: d.note }));

export const cybersecurity = {
  docs: [
    { label: 'Program description (English)', href: '/docs/cybersecurity/descriere-program-en.pdf', note: 'PDF' },
    { label: 'Descrierea programului (română)', href: '/docs/cybersecurity/descriere-program-ro.pdf', note: 'PDF' },
  ],
  planuri: [
    { label: 'Promoția 2026 – 2028', href: '/docs/cybersecurity/plan-invatamant-2026-2028.pdf', note: 'PDF' },
    { label: 'Promoția 2025 – 2027', href: '/docs/cybersecurity/plan-invatamant-2025-2027.pdf', note: 'PDF' },
    { label: 'Promoția 2024 – 2026', href: '/docs/cybersecurity/plan-invatamant-2024-2026.pdf', note: 'PDF' },
  ],
};
