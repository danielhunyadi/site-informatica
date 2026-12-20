export type Person = {
  title?: string;
  firstName: string;
  lastName: string;
  email: string;
  web?: string;
  /** fișier din public/images/echipa/ */
  photo?: string;
  /** domenii de interes */
  interests?: string[];
};

// Sursa: stiinte.ulbsibiu.ro/info/info/catedra/cadre_didactice/ și
// stiinte.ulbsibiu.ro/structura/cadre didactice-nedidactice (fotografii), dec. 2026.
const team: Person[] = [
  { title: 'Lect. univ. dr.', firstName: 'Ioana-Cristina', lastName: 'Cismaș', email: 'cristina.cismas@ulbsibiu.ro', photo: 'cristina.cismas.jpg', interests: ['Modelarea proceselor', 'Geometrie computațională', 'Logică computațională', 'Rețelistică', 'Birotică', 'Multimedia', 'Pagini web'] },
  { title: 'Conf. univ. dr.', firstName: 'Nicolae', lastName: 'Constantinescu', email: 'nicolae.constantinescu@ulbsibiu.ro', photo: 'nicolae.constantinescu.jpg', interests: ['Teoria algoritmilor și structuri de date', 'Modelarea și optimizarea sistemelor complexe', 'Machine learning', 'Calcul numeric', 'Analiză numerică și teoria aproximării', 'Geometrie computațională și grafică computerizată', 'Metoda elementului finit'] },
  { title: 'Lect. univ. dr.', firstName: 'Ralf', lastName: 'Fabian', email: 'ralf.fabian@ulbsibiu.ro', photo: 'ralf.fabian.jpg', interests: ['Limbaje de programare', 'Java', 'C#', 'Python', 'C/C++', 'Procesarea imaginilor', 'Grafică', 'Limbaje formale', 'Modele formale', 'Compilatoare'] },
  { title: 'Lect. univ. dr.', firstName: 'Maria', lastName: 'Flori', email: 'maria.flori@ulbsibiu.ro', photo: 'maria.flori.jpg', interests: ['Algoritmi și structuri de date', 'Algoritmica grafurilor', 'Structuri avansate de date'] },
  { title: 'Lect. univ. dr.', firstName: 'Ioan-Daniel', lastName: 'Hunyadi', email: 'daniel.hunyadi@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/daniel.hunyadi', photo: 'daniel.hunyadi.jpg', interests: ['Data mining', 'e-Learning', 'Criptografie', 'Teoria grafurilor', 'Analiza algoritmilor și complexitatea problemelor', 'Limbaje de programare', 'Structuri de date'] },
  { title: 'Lect. univ. dr.', firstName: 'George Constantin', lastName: 'Maniu', email: 'george.maniu@ulbsibiu.ro', photo: 'george.maniu.jpg', interests: ['Baze de date', 'Programare distribuită', 'Analiza datelor', 'Machine learning', 'Text mining'] },
  { title: 'Lect. univ. dr.', firstName: 'Ionela', lastName: 'Maniu', email: 'ionela.maniu@ulbsibiu.ro', photo: 'ionela.maniu.jpg', interests: ['Logică', 'Birotică', 'Algoritmi și structuri de date', 'Sisteme de recomandare'] },
  { title: 'Lect. univ. dr.', firstName: 'Mircea-Adrian', lastName: 'Mușan', email: 'mircea.musan@ulbsibiu.ro', web: 'https://stiinte.ulbsibiu.ro/info/personal/mircea.musan', photo: 'mircea.musan.jpg', interests: ['Data mining', 'Programare orientată spre obiecte', 'Programare în medii avansate', 'Criptografie', 'Baze de date și SGBD', 'Servere de baze de date', 'Analiza și proiectarea aplicațiilor informatice'] },
  { title: 'Lect. univ. dr.', firstName: 'Elena Alina', lastName: 'Pitic', email: 'alina.pitic@ulbsibiu.ro', photo: 'alina.pitic.jpg', interests: ['Limbaje formale', 'Mecanisme formale', 'Teoria automatelor', 'Birotică', 'SPSS', 'Proiectarea translatoarelor', 'Programare distribuită', 'Management'] },
  { title: 'Asist. univ. drd.', firstName: 'Cristina-Elena', lastName: 'Răulea', email: 'cristina.raulea@ulbsibiu.ro', photo: 'cristina.raulea.jpg', interests: ['Arhitectura sistemelor de calcul', 'E-learning', 'Tehnologii multimedia', 'Informatică socială', 'Tehnici de comunicare profesională'] },
  { title: 'Conf. univ. dr.', firstName: 'Florin', lastName: 'Stoica', email: 'florin.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/florin.stoica/html', photo: 'florin.stoica.jpg', interests: ['Sisteme de operare', 'Algoritmi genetici', 'Inteligență artificială', 'Programare API', 'Sisteme inteligente orientate agent', 'Reprezentarea cunoștințelor', 'Teoria învățării computaționale', 'Logici temporale', 'Sisteme expert', 'Servicii web'] },
  { title: 'Conf. univ. dr.', firstName: 'Laura-Florentina', lastName: 'Stoica', email: 'laura.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/laura.cacovean/html/pag_pers', photo: 'laura.stoica.jpg', interests: ['Sisteme de operare', 'Algoritmi', 'Tehnici de programare', 'Software computațional', 'Calcul numeric', 'Metode computaționale', 'Logici generale', 'Tehnologii web'] },
  { title: 'Lect. univ. dr.', firstName: 'Oana-Adriana', lastName: 'Țicleanu', email: 'oana.ticleanu@ulbsibiu.ro', photo: 'oana.ticleanu.jpg', interests: ['Limbaje formale', 'Mecanisme formale', 'Teoria automatelor', 'Birotică', 'SPSS', 'Proiectarea translatoarelor', 'Programare distribuită', 'Management'] },
];

const associates: Person[] = [
  { firstName: 'Dana', lastName: 'Simian', email: 'dana.simian@ulbsibiu.ro', title: 'Prof. univ. dr.', web: 'https://web.ulbsibiu.ro/dana.simian/index.html' },
  { firstName: 'Alin', lastName: 'Pepenar', email: 'alin.pepenar@ulbsibiu.ro' },
  { firstName: 'Valentina', lastName: 'Lazăr', email: 'valentinalazar.dev@gmail.com' },
  { firstName: 'Sergiu', lastName: 'Dilimoț', email: 'sergiu-valentin.dilimot@visma.com' },
  { firstName: 'Marius', lastName: 'Amza', email: 'mariusamza@gmail.com' },
  { firstName: 'Cătălin', lastName: 'Mihacea', email: 'catalin.mihacea@agilenetworks.tech' },
  { firstName: 'Alexandru', lastName: 'Romaniuc', email: 'romaniuc_alexandrugabriel@yahoo.com' },
  { firstName: 'Dan', lastName: 'Candea', email: 'dan.candea@gmail.com' },
  { firstName: 'Ovidiu', lastName: 'Bernaschi', email: 'ovidiu.bernaschi@inovitec.eu' },
  { firstName: 'Adrian', lastName: 'Marcu', email: 'adrian.marcu8@gmail.com' },
  { firstName: 'Felix', lastName: 'Husac', email: 'husacfelix@gmail.com' },
  { firstName: 'George', lastName: 'Zamfir', email: 'georgemadalin.zamfir@ulbsibiu.ro' },
  { firstName: 'Gabriel', lastName: 'Babă', email: 'gabriel.baba@nagarro.com' },
  { firstName: 'Valentin', lastName: 'Ogrean', email: 'valentin.ogrean@gmail.com' },
  { firstName: 'Alin', lastName: 'Golumbeanu', email: 'golumbeanualin@gmail.com' },
  { firstName: 'Viorel', lastName: 'Porumbescu', email: 'viorelporumbescu@outlook.com' },
];

const byName = (a: Person, b: Person) =>
  a.lastName.localeCompare(b.lastName, 'ro') || a.firstName.localeCompare(b.firstName, 'ro');

/** Cadrele didactice, în ordine alfabetică după nume. */
export const staff = [...team].sort(byName);
/** Cadrele didactice asociate: Dana Simian prima, apoi ceilalți în ordine alfabetică după nume. */
const first = (p: Person) => (p.email === 'dana.simian@ulbsibiu.ro' ? 0 : 1);
export const associateStaff = [...associates].sort((a, b) => first(a) - first(b) || byName(a, b));

export const fullName = (p: Person) => `${p.firstName} ${p.lastName}`;
export const initials = (p: Person) => `${p.firstName[0]}${p.lastName[0]}`.toUpperCase();
