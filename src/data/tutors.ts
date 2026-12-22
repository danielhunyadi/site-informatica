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

// Programul de consultații cu studenții, 2026–2027 (ordinea din documentul oficial).
type Day = { ro: string; en: string };
const D = {
  luni: { ro: 'Luni', en: 'Monday' }, marti: { ro: 'Marți', en: 'Tuesday' }, miercuri: { ro: 'Miercuri', en: 'Wednesday' },
  joi: { ro: 'Joi', en: 'Thursday' }, vineri: { ro: 'Vineri', en: 'Friday' },
} satisfies Record<string, Day>;
export const officeHours: { person: Person; day: Day; time: string; room: string }[] = [
  { person: p('nicolae.constantinescu@ulbsibiu.ro'), day: D.marti, time: '8:00–10:00', room: 'A37' },
  { person: p('laura.stoica@ulbsibiu.ro'), day: D.miercuri, time: '13:00–14:30', room: 'A34' },
  { person: p('florin.stoica@ulbsibiu.ro'), day: D.joi, time: '17:00–18:30', room: 'A34' },
  { person: p('cristina.cismas@ulbsibiu.ro'), day: D.joi, time: '12:00–13:30', room: 'A38' },
  { person: p('ralf.fabian@ulbsibiu.ro'), day: D.miercuri, time: '16:00–18:00', room: 'online' },
  { person: p('daniel.hunyadi@ulbsibiu.ro'), day: D.joi, time: '13:00–14:30', room: 'A37' },
  { person: p('maria.flori@ulbsibiu.ro'), day: D.joi, time: '13:00–14:30', room: 'A38' },
  { person: p('george.maniu@ulbsibiu.ro'), day: D.vineri, time: '8:00–10:00', room: 'A39' },
  { person: p('ionela.maniu@ulbsibiu.ro'), day: D.marti, time: '9:30–11:00', room: 'A39' },
  { person: p('mircea.musan@ulbsibiu.ro'), day: D.joi, time: '15:00–16:30', room: 'A37' },
  { person: p('alina.pitic@ulbsibiu.ro'), day: D.luni, time: '13:00–14:30', room: 'A39' },
  { person: p('oana.ticleanu@ulbsibiu.ro'), day: D.joi, time: '9:40–11:10', room: 'A37' },
];
