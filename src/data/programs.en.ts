// English version of the study programmes. Same documents and links as in programs.ts;
// only the texts are translated. Keep in sync with programs.ts.
import { licenta, stia, cybersecurity, type Program, type Link } from './programs';

const pdfEn = (l: Link, label: string): Link => ({ ...l, label });
const promo = (l: Link) => ({ ...l, label: l.label.replace('Promoția', 'Cohort'), note: 'PDF · in Romanian' });
const info = (links: Link[]) =>
  links.map((l) => ({
    ...l,
    label: ({
      'Fișele disciplinelor': 'Course syllabi (in Romanian)',
      ANC: 'ANC – qualification description',
      RNCIS: 'RNCIS – national qualifications register',
      'Supliment la diplomă': 'Diploma supplement',
      'Planuri promoții mai vechi (site-ul vechi)': 'Curricula of older cohorts (old website)',
    } as Record<string, string>)[l.label] ?? l.label,
  }));

export const licentaEn: Program = {
  ...licenta,
  level: 'Bachelor',
  title: 'Computer Science',
  eyebrow: 'Programmes · Bachelor’s, accredited since 2010',
  crumb: 'Bachelor',
  metaTitle: 'Bachelor – Computer Science',
  metaDescription: 'Computer Science bachelor’s programme, ULBS: 3 years, 180 ECTS, full-time, taught in Romanian.',
  lead: 'An accredited bachelor’s programme that trains specialists able to develop complex software applications, work in teams and contribute to technological and economic progress. Teaching language: Romanian.',
  facts: [
    { label: 'Duration', value: '3 years' },
    { label: 'Credits', value: '180 ECTS' },
    { label: 'Mode', value: 'Full-time' },
    { label: 'Language', value: 'Romanian' },
  ],
  skillsTitle: 'What you will learn',
  skills: [
    'Procedural, object-oriented and declarative programming',
    'Algorithms, data structures and graph algorithms',
    'Databases and database management systems',
    'Operating systems, networks and distributed programming',
    'Web and mobile application development',
    'Artificial intelligence, machine learning and cryptography',
  ],
  curriculumNote: 'According to the 2026–2029 curriculum.',
  semesters: [
    { s: 'Year 1 · Semester 1', c: ['Fundamental Algorithms', 'Computer Systems Architecture', 'Programming Fundamentals', 'Scientific and Professional Writing and Communication', 'Mathematical Analysis', 'Computational and Simulation Software', 'Foreign Language 1'] },
    { s: 'Year 1 · Semester 2', c: ['Object-Oriented Programming', 'Computational Logic', 'Advanced Programming Techniques', 'Computational Techniques for Curves and Surfaces', 'Algebraic Foundations of Computer Science', 'Further Mathematical Analysis', 'Foreign Language 2'] },
    { s: 'Year 2 · Semester 3', c: ['Operating Systems', 'Data Structures', 'Databases', 'Probability and Statistics', 'Web Application Development', 'Computer Networks'] },
    { s: 'Year 2 · Semester 4', c: ['Advanced Programming Methods', 'Differential and Integral Calculus', 'Artificial Intelligence', 'Elective: Data Analysis / Modelling and Simulation', 'Elective: Numerical Algorithms and Computational Applications / Computational Optimisation and Metaheuristics', 'Elective: Entrepreneurship Fundamentals / Professional Ethics and Intellectual Property', 'Specialised Internship'] },
    { s: 'Year 3 · Semester 5', c: ['Formal Languages and Compilers', 'Distributed Programming', 'Programming Environments and Tools', 'Cryptography', 'Database Management Systems', 'Elective: Image Processing / Embedded Systems'] },
    { s: 'Year 3 · Semester 6', c: ['Introduction to Machine Learning', 'Mobile Application Development', 'Graph Algorithms', 'Cybercrime', 'Elective: Distributed Operating Systems / Fundamentals of Concurrent Systems', 'Elective: Project Management / Interactive Multimedia Systems', 'Bachelor’s Thesis'] },
  ],
  careers: ['ICT application configuration specialist', 'ICT application developer', 'Software developer for industrial portable devices', 'Web developer', 'Database developer'],
  admission: 'Admission is based on the baccalaureate diploma or an equivalent qualification; the admission grade is the baccalaureate average. Enrolment in year 2 requires at least 30 credits, and in year 3 at least 90.',
  admissionCta: 'Bachelor’s admission',
  extra: { text: 'After graduation, you can continue with one of the department’s two master’s programmes:', links: [{ label: 'STIA', href: '/en/programmes/master' }, { label: 'Cybersecurity (taught in English)', href: '/en/programmes/cybersecurity' }] },
  docs: [pdfEn(licenta.docs[1], 'Programme description (English)'), pdfEn(licenta.docs[0], 'Programme description (Romanian)')],
  planuri: licenta.planuri.map(promo),
  info: info(licenta.info),
};

export const stiaEn: Program = {
  ...stia,
  level: 'Master',
  title: 'Advanced Computer Systems and Technologies (STIA)',
  eyebrow: 'Programmes · Accredited master’s · STIA',
  crumb: 'Master STIA',
  metaTitle: 'Master – STIA',
  metaDescription: 'Advanced Computer Systems and Technologies (STIA) master’s programme, ULBS: 2 years, 120 ECTS, full-time, taught in Romanian.',
  lead: 'An accredited professional master’s programme that builds on the bachelor’s degree with modern models, methods and technologies for complex software projects, with involvement in research. Teaching language: Romanian.',
  facts: [
    { label: 'Duration', value: '2 years' },
    { label: 'Credits', value: '120 ECTS' },
    { label: 'Mode', value: 'Full-time' },
    { label: 'Language', value: 'Romanian' },
  ],
  skillsTitle: 'What you will learn',
  skills: [
    'Modern software development technologies and platforms',
    'Advanced machine learning and natural language processing',
    'Data mining, big data analysis and visualisation',
    'Secure distributed applications, web services and APIs',
    'Cybersecurity, cryptology and information systems audit',
    'Research methodology and project management',
  ],
  curriculumNote: 'According to the 2026–2028 curriculum.',
  semesters: [
    { s: 'Year 1 · Semester 1', c: ['Databases and Software Development', 'Modern Programming Technologies', 'Advanced Machine Learning Methods', 'Elective: Natural Language Processing / Advanced Distributed Methods and Technologies', 'Professional Ethics and Intellectual Property'] },
    { s: 'Year 1 · Semester 2', c: ['Advanced Development Environments and Platforms', 'Multidimensional Modelling, Analysis and Visualisation of Big Data', 'Data Mining', 'Elective: Agent-Oriented Systems / Expert Systems', 'Specialised Internship'] },
    { s: 'Year 2 · Semester 3', c: ['Business Process Modelling and Implementation', 'Research Methodology in Computer Science', 'Web Services and Middleware Technologies', 'Cryptology. Information Systems Audit and Security Risk Management', 'Elective: Spatial Data in the Cloud and Web Geoservices / API Programming'] },
    { s: 'Year 2 · Semester 4', c: ['Frameworks for SPA Applications', 'Visual Computing, Simulation, AI and Interaction', 'Cybersecurity', 'Elective: Modern Software Development Methodologies / Project Management Techniques and Methodologies', 'Master’s Thesis Preparation'] },
  ],
  careers: ['Software analyst', 'Software developer', 'User interface developer', 'Database designer', 'User interface designer'],
  admission: 'Graduates of a bachelor’s programme or holders of an equivalent qualification may apply. Admission consists of an oral examination (pass/fail); admitted candidates are ranked by their bachelor’s examination grade.',
  admissionCta: 'Master’s admission',
  extra: { text: 'Interested in information security? The department also offers a master’s programme taught in English:', links: [{ label: 'Cybersecurity', href: '/en/programmes/cybersecurity' }] },
  docs: [pdfEn(stia.docs[1], 'Programme description (English)'), pdfEn(stia.docs[0], 'Programme description (Romanian)')],
  planuri: stia.planuri.map(promo),
  info: info(stia.info),
};

export const cybersecurityEn: Program = {
  ...cybersecurity,
  level: 'Master',
  title: 'Cybersecurity',
  eyebrow: 'Programmes · Accredited master’s · taught in English',
  crumb: 'Master Cybersecurity',
  metaTitle: 'Master – Cybersecurity',
  metaDescription: 'Cybersecurity master’s programme taught in English, ULBS: 2 years, 120 ECTS, full-time.',
  lead: 'An accredited professional master’s programme, taught in English, that trains specialists able to protect the systems and information of organisations and public institutions against cyber threats.',
  facts: [
    { label: 'Duration', value: '2 years' },
    { label: 'Credits', value: '120 ECTS' },
    { label: 'Mode', value: 'Full-time' },
    { label: 'Language', value: 'English' },
  ],
  skillsTitle: 'What you will learn',
  skills: ['Cyber risk analysis and management', 'Cryptography, authentication and access control', 'Network, application and cloud security', 'Detecting and preventing attacks (malware, phishing, DDoS)', 'Incident response and digital crime investigation', 'Standards and regulations: GDPR, NIST, ISO/IEC 27001'],
  curriculumNote: 'According to the 2026–2028 curriculum. All courses are taught in English.',
  semesters: cybersecurity.semesters.map((x) => ({
    s: x.s.replace('Anul II', 'Year 2').replace('Anul I', 'Year 1').replace('Semestrul', 'Semester'),
    c: x.c.map((c) => c.replace('Opțional:', 'Elective:')),
  })),
  careers: ['Computer forensics expert', 'ICT security administrator', 'ICT systems security consultant', 'ICT systems security manager', 'Semantic technologies engineer'],
  admission: 'Graduates of a bachelor’s programme or holders of an equivalent qualification may apply. Admission consists of an oral examination and an English language proficiency test (both pass/fail). Candidates who pass are ranked by their bachelor’s examination average.',
  admissionCta: 'Master’s admission',
  docs: [pdfEn(cybersecurity.docs[0], 'Programme description (English)'), pdfEn(cybersecurity.docs[1], 'Programme description (Romanian)')],
  planuri: cybersecurity.planuri.map(promo),
  info: info(cybersecurity.info).map((l) => (l.label.startsWith('Course syllabi') ? { ...l, label: 'Course syllabi' } : l)),
};
