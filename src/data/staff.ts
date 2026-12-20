export type Person = {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  web?: string;
  /** fișier din public/images/echipa/ */
  photo?: string;
};

// Sursa: stiinte.ulbsibiu.ro/info/info/catedra/cadre_didactice/ și
// stiinte.ulbsibiu.ro/structura/cadre didactice-nedidactice (fotografii), dec. 2026.
const team: Person[] = [
  { title: 'Lect. univ. dr.', firstName: 'Ioana-Cristina', lastName: 'Cismaș', email: 'cristina.cismas@ulbsibiu.ro', photo: 'cristina.cismas.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Nicolae', lastName: 'Constantinescu', email: 'nicolae.constantinescu@ulbsibiu.ro', photo: 'nicolae.constantinescu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ralf', lastName: 'Fabian', email: 'ralf.fabian@ulbsibiu.ro', photo: 'ralf.fabian.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Maria', lastName: 'Flori', email: 'maria.flori@ulbsibiu.ro', photo: 'maria.flori.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ioan-Daniel', lastName: 'Hunyadi', email: 'daniel.hunyadi@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/daniel.hunyadi', photo: 'daniel.hunyadi.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'George Constantin', lastName: 'Maniu', email: 'george.maniu@ulbsibiu.ro', photo: 'george.maniu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ionela', lastName: 'Maniu', email: 'ionela.maniu@ulbsibiu.ro', photo: 'ionela.maniu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Mircea-Adrian', lastName: 'Mușan', email: 'mircea.musan@ulbsibiu.ro', web: 'https://stiinte.ulbsibiu.ro/info/personal/mircea.musan', photo: 'mircea.musan.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Elena Alina', lastName: 'Pitic', email: 'alina.pitic@ulbsibiu.ro', photo: 'alina.pitic.jpg' },
  { title: 'Asist. univ. drd.', firstName: 'Cristina-Elena', lastName: 'Răulea', email: 'cristina.raulea@ulbsibiu.ro', photo: 'cristina.raulea.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Florin', lastName: 'Stoica', email: 'florin.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/florin.stoica/html', photo: 'florin.stoica.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Laura-Florentina', lastName: 'Stoica', email: 'laura.cacovean@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/laura.cacovean/html/pag_pers', photo: 'laura.stoica.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Oana-Adriana', lastName: 'Țicleanu', email: 'oana.ticleanu@ulbsibiu.ro', photo: 'oana.ticleanu.jpg' },
];

const associates: Person[] = [
  { title: 'Prof. univ. dr.', firstName: 'Dana', lastName: 'Simian', email: 'dana.simian@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/dana.simian/index.html' },
];

const byName = (a: Person, b: Person) =>
  a.lastName.localeCompare(b.lastName, 'ro') || a.firstName.localeCompare(b.firstName, 'ro');

/** Cadrele didactice, în ordine alfabetică după nume. */
export const staff = [...team].sort(byName);
/** Cadrele didactice asociate, în ordine alfabetică după nume. */
export const associateStaff = [...associates].sort(byName);

export const fullName = (p: Person) => `${p.firstName} ${p.lastName}`;
export const initials = (p: Person) => `${p.firstName[0]}${p.lastName[0]}`.toUpperCase();
