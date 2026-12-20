export type Person = {
  title: string;
  name: string;
  email: string;
  web?: string;
};

// Sursa: stiinte.ulbsibiu.ro/info/info/catedra/cadre_didactice/ (dec. 2026)
export const staff: Person[] = [
  { title: 'Prof. univ. dr.', name: 'Dana Simian', email: 'dana.simian@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/dana.simian/index.html' },
  { title: 'Conf. univ. dr.', name: 'Nicolae Constantinescu', email: 'nicolae.constantinescu@ulbsibiu.ro' },
  { title: 'Conf. univ. dr.', name: 'Florin Stoica', email: 'florin.stoica@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/florin.stoica/html' },
  { title: 'Conf. univ. dr.', name: 'Laura-Florentina Stoica', email: 'laura.cacovean@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/laura.cacovean/html/pag_pers' },
  { title: 'Lect. univ. dr.', name: 'Ioana-Cristina Cismaș', email: 'cristina.cismas@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'Ralf Fabian', email: 'ralf.fabian@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'Ioan-Daniel Hunyadi', email: 'daniel.hunyadi@ulbsibiu.ro', web: 'https://web.ulbsibiu.ro/daniel.hunyadi' },
  { title: 'Lect. univ. dr.', name: 'Ionela Maniu', email: 'ionela.maniua@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'George Constantin Maniu', email: 'george.maniu@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'Mircea-Adrian Mușan', email: 'mircea.musan@ulbsibiu.ro', web: 'https://stiinte.ulbsibiu.ro/info/personal/mircea.musan' },
  { title: 'Lect. univ. dr.', name: 'Elena Alina Pitic', email: 'alina.pitic@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'Oana-Adriana Țicleanu', email: 'oana.ticleanu@ulbsibiu.ro' },
  { title: 'Lect. univ. dr.', name: 'Maria Flori', email: 'maria.flori@ulbsibiu.ro' },
  { title: 'Asist. univ. drd.', name: 'Cristina-Elena Răulea', email: 'cristina.raulea@ulbsibiu.ro' },
];

export const initials = (name: string) =>
  name.split(/[\s-]+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
