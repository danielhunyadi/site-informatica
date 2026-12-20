export type Person = {
  title?: string;
  firstName: string;
  lastName: string;
  email: string;
  web?: string;
  /** fișier din public/images/echipa/ */
  photo?: string;
  /** CV și listă de lucrări (PDF în public/docs/cv/) */
  cv?: string;
  lucrari?: string;
  /** variantele în engleză, afișate pe pagina /en/team (dacă lipsesc, se folosesc cele românești) */
  cvEn?: string;
  lucrariEn?: string;
};

// Sursa: stiinte.ulbsibiu.ro/info/info/catedra/cadre_didactice/ și
// stiinte.ulbsibiu.ro/structura/cadre didactice-nedidactice (fotografii), dec. 2026.
const team: Person[] = [
  { title: 'Lect. univ. dr.', firstName: 'Ioana-Cristina', lastName: 'Cismaș', email: 'cristina.cismas@ulbsibiu.ro', photo: 'cristina.cismas.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Nicolae', lastName: 'Constantinescu', email: 'nicolae.constantinescu@ulbsibiu.ro', photo: 'nicolae.constantinescu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ralf', lastName: 'Fabian', email: 'ralf.fabian@ulbsibiu.ro', photo: 'ralf.fabian.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Maria', lastName: 'Flori', email: 'maria.flori@ulbsibiu.ro', photo: 'maria.flori.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ioan-Daniel', lastName: 'Hunyadi', email: 'daniel.hunyadi@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/daniel.hunyadi', photo: 'daniel.hunyadi.jpg', cvEn: '/docs/cv/daniel.hunyadi-cv-en.pdf', lucrariEn: '/docs/cv/daniel.hunyadi-lucrari-en.pdf' },
  { title: 'Lect. univ. dr.', firstName: 'George Constantin', lastName: 'Maniu', email: 'george.maniu@ulbsibiu.ro', photo: 'george.maniu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Ionela', lastName: 'Maniu', email: 'ionela.maniu@ulbsibiu.ro', photo: 'ionela.maniu.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Mircea-Adrian', lastName: 'Mușan', email: 'mircea.musan@ulbsibiu.ro', web: 'https://stiinte.ulbsibiu.ro/info/personal/mircea.musan', photo: 'mircea.musan.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Elena Alina', lastName: 'Pitic', email: 'alina.pitic@ulbsibiu.ro', photo: 'alina.pitic.jpg' },
  { title: 'Asist. univ. drd.', firstName: 'Cristina-Elena', lastName: 'Răulea', email: 'cristina.raulea@ulbsibiu.ro', photo: 'cristina.raulea.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Florin', lastName: 'Stoica', email: 'florin.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/florin.stoica/html', photo: 'florin.stoica.jpg' },
  { title: 'Conf. univ. dr.', firstName: 'Laura-Florentina', lastName: 'Stoica', email: 'laura.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/laura.cacovean/html/pag_pers', photo: 'laura.stoica.jpg' },
  { title: 'Lect. univ. dr.', firstName: 'Oana-Adriana', lastName: 'Țicleanu', email: 'oana.ticleanu@ulbsibiu.ro', photo: 'oana.ticleanu.jpg' },
];

const associates: Person[] = [
  { firstName: 'Dana', lastName: 'Simian', email: 'dana.simian@ulbsibiu.ro', title: 'Prof. univ. dr.', web: 'https://web.ulbsibiu.ro/dana.simian/index.html', cv: '/docs/cv/dana.simian-cv.pdf', lucrari: '/docs/cv/dana.simian-lucrari.pdf' },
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
// CV-urile și listele de lucrări: public/docs/cv/<prefix email>-cv.pdf și -lucrari.pdf
const withDocs = (p: Person): Person => {
  const id = p.email.split('@')[0];
  return { ...p, cv: `/docs/cv/${id}-cv.pdf`, lucrari: `/docs/cv/${id}-lucrari.pdf` };
};
export const staff = team.map(withDocs).sort(byName);
/** Cadrele didactice asociate: Dana Simian prima, apoi ceilalți în ordine alfabetică după nume. */
const first = (p: Person) => (p.email === 'dana.simian@ulbsibiu.ro' ? 0 : 1);
export const associateStaff = [...associates].sort((a, b) => first(a) - first(b) || byName(a, b));

export const fullName = (p: Person) => `${p.firstName} ${p.lastName}`;
export const initials = (p: Person) => `${p.firstName[0]}${p.lastName[0]}`.toUpperCase();
