// Datele programelor de studii. Sursa: descrierile oficiale ale programelor și planurile de
// învățământ de pe stiinte.ulbsibiu.ro/oferta-educationala (dec. 2026).
// Pentru a actualiza un program, modificați doar acest fișier; paginile se generează automat.

export type Link = { label: string; href: string; note?: string };
export type Program = {
  slug: string;
  level: 'Licență' | 'Master';
  title: string;
  eyebrow: string;
  crumb: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  facts: { label: string; value: string }[];
  skillsTitle: string;
  skills: string[];
  curriculumNote: string;
  semesters: { s: string; c: string[] }[];
  careers: string[];
  admission: string;
  admissionCta: string;
  extra?: { text: string; links: Link[] };
  docs: Link[];
  planuri: Link[];
  info: Link[];
};

const ext = 'https://stiinte.ulbsibiu.ro/oferta-educationala';
const pdf = (label: string, href: string): Link => ({ label, href, note: 'PDF' });

export const licenta: Program = {
  slug: 'licenta',
  level: 'Licență',
  title: 'Informatică',
  eyebrow: 'Programe · Licență acreditată din 2010',
  crumb: 'Licență',
  metaTitle: 'Licență – Informatică',
  metaDescription: 'Programul de licență Informatică, ULBS: 3 ani, 180 ECTS, învățământ cu frecvență.',
  lead: 'Program de licență acreditat, care formează specialiști capabili să dezvolte aplicații informatice complexe, să lucreze în echipă și să contribuie la progresul tehnologic și economic.',
  facts: [
    { label: 'Durată', value: '3 ani' },
    { label: 'Credite', value: '180 ECTS' },
    { label: 'Formă', value: 'IF' },
    { label: 'Diplomă', value: 'Licențiat' },
  ],
  skillsTitle: 'Ce vei învăța',
  skills: [
    'Programare procedurală, orientată pe obiecte și declarativă',
    'Algoritmi, structuri de date și algoritmica grafelor',
    'Baze de date și sisteme de gestiune a bazelor de date',
    'Sisteme de operare, rețele și programare distribuită',
    'Dezvoltare web și de aplicații mobile',
    'Inteligență artificială, învățare automată și criptografie',
  ],
  curriculumNote: 'Conform planului de învățământ 2026–2029.',
  semesters: [
    { s: 'Anul I · Semestrul 1', c: ['Algoritmi fundamentali', 'Arhitectura sistemelor de calcul', 'Fundamentele programării', 'Redactare și comunicare științifică și profesională', 'Analiză matematică', 'Software computațional și de simulare', 'Limbă străină 1'] },
    { s: 'Anul I · Semestrul 2', c: ['Programare orientată obiect', 'Logică computațională', 'Tehnici avansate de programare', 'Tehnici computaționale pentru forme și suprafețe', 'Fundamentele algebrice ale informaticii', 'Complemente de analiză matematică', 'Limbă străină 2'] },
    { s: 'Anul II · Semestrul 3', c: ['Sisteme de operare', 'Structuri de date', 'Baze de date', 'Probabilități și statistică', 'Dezvoltarea aplicațiilor web', 'Rețele de calculatoare'] },
    { s: 'Anul II · Semestrul 4', c: ['Metode avansate de programare', 'Calcul diferențial și integral', 'Inteligență artificială', 'Opțional: Analiza datelor / Modelare și simulare', 'Opțional: Algoritmi numerici și aplicații computaționale / Optimizare computațională și metaheuristici', 'Opțional: Fundamente de antreprenoriat / Etică profesională și proprietate intelectuală', 'Practică de specialitate'] },
    { s: 'Anul III · Semestrul 5', c: ['Limbaje formale și compilatoare', 'Programare distribuită', 'Medii și instrumente de programare', 'Criptografie', 'Sisteme de gestiune a bazelor de date', 'Opțional: Procesarea imaginilor / Embedded Systems'] },
    { s: 'Anul III · Semestrul 6', c: ['Introducere în învățarea automată', 'Dezvoltarea aplicațiilor mobile', 'Algoritmica grafelor', 'Criminalitate cibernetică', 'Opțional: Sisteme de operare distribuite / Fundamentele sistemelor concurente', 'Opțional: Managementul proiectelor / Sisteme multimedia interactive', 'Elaborarea lucrării de licență'] },
  ],
  careers: ['Specialist în configurarea de aplicații TIC', 'Dezvoltator de aplicații TIC', 'Dezvoltator de software pentru dispozitive portabile cu utilizări industriale', 'Dezvoltator web', 'Dezvoltator de baze de date'],
  admission: 'Înscrierea se face pe baza diplomei de bacalaureat sau a unui act de studii echivalent. Nota la concursul de admitere este media de la bacalaureat. Pentru înscrierea în anul II sunt necesare minimum 30 de credite, iar pentru anul III minimum 90.',
  admissionCta: 'Admitere licență',
  extra: { text: 'După absolvire, poți continua studiile la unul dintre cele două mastere ale departamentului:', links: [{ label: 'STIA', href: '/programe/master' }, { label: 'Cybersecurity (în limba engleză)', href: '/programe/cybersecurity' }] },
  docs: [pdf('Descrierea programului (română)', '/docs/licenta/descriere-program-ro.pdf'), pdf('Program description (English)', '/docs/licenta/descriere-program-en.pdf')],
  planuri: ['2026-2029', '2025-2028', '2024-2027', '2023-2026', '2022-2025'].map((p) => pdf(`Promoția ${p.replace('-', ' – ')}`, `/docs/licenta/plan-invatamant-${p}.pdf`)),
  info: [
    { label: 'Fișele disciplinelor', href: `${ext}/fise-discipline/licenta/matematica-informatica/info2026` },
    { label: 'ANC', href: `${ext}/anc/2024/info_anc` },
    { label: 'RNCIS', href: `${ext}/rncis/2024/info_rncis` },
    { label: 'Supliment la diplomă', href: `${ext}/supliment%20diploma/2024/info` },
    { label: 'Planuri promoții mai vechi (site-ul vechi)', href: 'https://stiinte.ulbsibiu.ro/info/info/oferta_educationala/licenta/' },
  ],
};

export const stia: Program = {
  slug: 'master',
  level: 'Master',
  title: 'Sisteme și tehnologii informatice avansate',
  eyebrow: 'Programe · Master acreditat · STIA',
  crumb: 'Master STIA',
  metaTitle: 'Master – STIA',
  metaDescription: 'Masterul Sisteme și tehnologii informatice avansate (STIA), ULBS: 2 ani, 120 ECTS, învățământ cu frecvență.',
  lead: 'Master profesional acreditat, care continuă pregătirea absolvenților de licență cu modele, metode și tehnologii moderne pentru proiecte informatice complexe și cu implicare în cercetare.',
  facts: [
    { label: 'Durată', value: '2 ani' },
    { label: 'Credite', value: '120 ECTS' },
    { label: 'Formă', value: 'IF' },
    { label: 'Limba', value: 'Română' },
  ],
  skillsTitle: 'Ce vei învăța',
  skills: [
    'Tehnologii și platforme moderne de dezvoltare software',
    'Metode avansate de învățare automată și procesarea limbajului natural',
    'Data mining, analiza și vizualizarea volumelor mari de date',
    'Aplicații distribuite securizate, servicii web și API-uri',
    'Securitate cibernetică, criptologie și auditul sistemelor',
    'Metodologia cercetării și managementul proiectelor',
  ],
  curriculumNote: 'Conform planului de învățământ 2026–2028.',
  semesters: [
    { s: 'Anul I · Semestrul 1', c: ['Baze de date și dezvoltare software', 'Tehnologii moderne de programare', 'Metode avansate de învățare automată', 'Opțional: Procesarea limbajului natural / Metode și tehnologii distribuite avansate', 'Etică profesională și proprietate intelectuală'] },
    { s: 'Anul I · Semestrul 2', c: ['Medii și platforme de dezvoltare avansate', 'Tehnici de modelare multidimensională, analiză și vizualizare a volumelor mari de date', 'Data Mining', 'Opțional: Sisteme orientate agent / Sisteme expert', 'Practică de specialitate'] },
    { s: 'Anul II · Semestrul 3', c: ['Modelarea și implementarea proceselor de business', 'Metodologia cercetării în informatică', 'Servicii web și tehnologii middleware', 'Criptologie. Auditarea sistemelor informatice și managementul securității riscurilor', 'Opțional: Date spațiale în cloud și geoservicii web / Programare API'] },
    { s: 'Anul II · Semestrul 4', c: ['Framework-uri pentru aplicații SPA', 'Visual Computing, simulare, AI și interacțiune', 'Securitate cibernetică', 'Opțional: Metodologii moderne de dezvoltare software / Tehnici și metodologii de management al proiectelor', 'Pregătirea lucrării de disertație'] },
  ],
  careers: ['Analist de software', 'Dezvoltator de software', 'Dezvoltator interfață cu utilizatorul', 'Designer de baze de date', 'Proiectant interfețe cu utilizatorul'],
  admission: 'Pot candida absolvenții de studii de licență sau cei cu un act de studii echivalent. Admiterea constă într-o probă orală (admis/respins), iar candidații admiși sunt clasificați după nota obținută la examenul de licență.',
  admissionCta: 'Admitere master',
  extra: { text: 'Te interesează securitatea informatică? Departamentul oferă și un master predat în limba engleză:', links: [{ label: 'Cybersecurity', href: '/programe/cybersecurity' }] },
  docs: [pdf('Descrierea programului (română)', '/docs/stia/descriere-program-ro.pdf'), pdf('Program description (English)', '/docs/stia/descriere-program-en.pdf')],
  planuri: ['2026-2028', '2025-2027', '2024-2026', '2023-2025'].map((p) => pdf(`Promoția ${p.replace('-', ' – ')}`, `/docs/stia/plan-invatamant-${p}.pdf`)),
  info: [
    { label: 'Fișele disciplinelor', href: `${ext}/fise-discipline/master/matematica-informatica/stia2026` },
    { label: 'ANC', href: `${ext}/anc/2024/stia_anc` },
    { label: 'RNCIS', href: `${ext}/rncis/2024/stia_rncis` },
    { label: 'Supliment la diplomă', href: `${ext}/supliment%20diploma/2024/stia` },
  ],
};

export const cybersecurity: Program = {
  slug: 'cybersecurity',
  level: 'Master',
  title: 'Cybersecurity',
  eyebrow: 'Programe · Master acreditat · predare în limba engleză',
  crumb: 'Master Cybersecurity',
  metaTitle: 'Master – Cybersecurity (EN)',
  metaDescription: 'Masterul Cybersecurity, predat în limba engleză, ULBS: 2 ani, 120 ECTS, învățământ cu frecvență.',
  lead: 'Master profesional acreditat, care formează specialiști capabili să protejeze sistemele și informațiile organizațiilor și instituțiilor publice împotriva amenințărilor cibernetice.',
  facts: [
    { label: 'Durată', value: '2 ani' },
    { label: 'Credite', value: '120 ECTS' },
    { label: 'Formă', value: 'IF' },
    { label: 'Limba', value: 'Engleză' },
  ],
  skillsTitle: 'Ce vei învăța',
  skills: ['Analiza și managementul riscurilor cibernetice', 'Criptografie, autentificare și control al accesului', 'Securitatea rețelelor, a aplicațiilor și a cloud-ului', 'Detectarea și prevenirea atacurilor (malware, phishing, DDoS)', 'Răspuns la incidente și criminalistică digitală', 'Standarde și reglementări: GDPR, NIST, ISO/IEC 27001'],
  curriculumNote: 'Conform planului de învățământ 2026–2028. Disciplinele se predau în limba engleză.',
  semesters: [
    { s: 'Anul I · Semestrul 1', c: ['Cybersecurity Introduction', 'Security of Information Systems', 'Open Source Intelligence (OSINT)', 'Security in Cloud'] },
    { s: 'Anul I · Semestrul 2', c: ['Programming Cryptographic Systems', 'Intelligent Systems in Risk Analysis', 'CyberSecurity and Cyber Warfare', 'Opțional: Vulnerability Analysis of Computer Systems / Design of Governmental Security Systems', 'Practical Activity'] },
    { s: 'Anul II · Semestrul 3', c: ['Computer Network Defence', 'AI/ML for Offensive and Defensive Cyber Security Operations', 'Risk and Damage Management. Organizational Resilience', 'Professional Ethics and Intellectual Property', 'Opțional: Security of Distributed Databases / Security and Privacy'] },
    { s: 'Anul II · Semestrul 4', c: ['IT Systems Audit and Security Risk Management', 'Web Applications Security', 'Digital Forensics', 'Opțional: Security Management / Project Management in Cybersecurity', 'Dissertation Preparation'] },
  ],
  careers: ['Expert în criminalistică informatică (computer forensics)', 'Administrator de securitate ICT', 'Consultant în securitatea sistemelor ICT', 'Manager de securitate a sistemelor ICT', 'Inginer de tehnologii semantice'],
  admission: 'Pot candida absolvenții de studii de licență sau cei cu o calificare echivalentă. Admiterea constă într-o probă orală și un test de competență lingvistică (ambele cu rezultat admis/respins). Candidații admiși la proba orală sunt clasificați după media examenului de licență.',
  admissionCta: 'Admitere master',
  docs: [pdf('Program description (English)', '/docs/cybersecurity/descriere-program-en.pdf'), pdf('Descrierea programului (română)', '/docs/cybersecurity/descriere-program-ro.pdf')],
  planuri: ['2026-2028', '2025-2027', '2024-2026'].map((p) => pdf(`Promoția ${p.replace('-', ' – ')}`, `/docs/cybersecurity/plan-invatamant-${p}.pdf`)),
  info: [
    { label: 'Fișele disciplinelor', href: `${ext}/fise-discipline/master/matematica-informatica/cyber-en2026.php` },
    { label: 'ANC', href: `${ext}/anc/2024/cyber_anc` },
    { label: 'RNCIS', href: `${ext}/rncis/2024/cyber_rncis` },
    { label: 'Supliment la diplomă', href: `${ext}/supliment%20diploma/2024/cyber-en2024` },
  ],
};
