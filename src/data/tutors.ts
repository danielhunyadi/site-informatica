// Tutorii de an, Domeniul Informatică. Actualizați anual (aici și în nav din site.ts, dacă se schimbă anul).
import { staff, type Person } from './staff';

export const tutorsYear = '2026–2027';

const p = (email: string): Person => {
  const x = staff.find((s) => s.email === email);
  if (!x) throw new Error(`Tutor necunoscut: ${email}`);
  return x;
};

export const tutors: { program: { ro: string; en: string }; years: Person[][] }[] = [
  {
    program: { ro: 'Licență – Informatică', en: 'Bachelor – Computer Science' },
    years: [
      [p('maria.flori@ulbsibiu.ro'), p('cristina.raulea@ulbsibiu.ro')],
      [p('laura.stoica@ulbsibiu.ro'), p('mircea.musan@ulbsibiu.ro')],
      [p('alina.pitic@ulbsibiu.ro'), p('cristina.cismas@ulbsibiu.ro')],
    ],
  },
  {
    program: { ro: 'Master – STIA', en: 'Master – STIA' },
    years: [[p('daniel.hunyadi@ulbsibiu.ro')], [p('florin.stoica@ulbsibiu.ro')]],
  },
  {
    program: { ro: 'Master – Cybersecurity', en: 'Master – Cybersecurity' },
    years: [[p('nicolae.constantinescu@ulbsibiu.ro')], [p('oana.ticleanu@ulbsibiu.ro')]],
  },
];

// Coordonatorii de practică (stagiul de practică de specialitate), 2026–2027.
export const internship: { program: { ro: string; en: string }; year: number; people: Person[] }[] = [
  { program: { ro: 'Licență – Informatică', en: 'Bachelor – Computer Science' }, year: 2, people: [p('mircea.musan@ulbsibiu.ro')] },
  { program: { ro: 'Master – STIA', en: 'Master – STIA' }, year: 1, people: [p('mircea.musan@ulbsibiu.ro')] },
  { program: { ro: 'Master – Cybersecurity', en: 'Master – Cybersecurity' }, year: 1, people: [p('cristina.cismas@ulbsibiu.ro')] },
];
