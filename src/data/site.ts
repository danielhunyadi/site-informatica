export const OLD = 'https://stiinte.ulbsibiu.ro/info/info';

export const site = {
  name: 'Informatică ULBS',
  fullName: 'Domeniul Informatică · Facultatea de Științe',
  university: 'Universitatea „Lucian Blaga” din Sibiu',
  description:
    'Programele de licență și master (STIA, Cybersecurity) în Informatică de la Facultatea de Științe, Universitatea „Lucian Blaga” din Sibiu.',
};

export const contact = {
  address: 'Str. Dr. Ion Rațiu nr. 5-7, 550012 Sibiu, România',
  phone: '+40 269 216 642',
  phoneHref: '+40269216642',
  fax: '+40 269 216 617',
  email: 'stiinte@ulbsibiu.ro',
  mapUrl: 'https://www.openstreetmap.org/search?query=Str.%20Dr.%20Ion%20Ratiu%205-7%20Sibiu',
};

export type NavItem = { label: string; href: string; external?: boolean; desc?: string };
export type NavGroup = { label: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    label: 'Departament',
    items: [
      { label: 'Despre noi', href: '/despre', desc: 'Cine suntem și ce oferim' },
      { label: 'Echipa', href: '/echipa', desc: 'Cadre didactice și personal' },
      { label: 'Noutăți', href: '/noutati', desc: 'Știri și anunțuri' },
      { label: 'Contact', href: '/contact', desc: 'Adresă, telefon, e-mail' },
    ],
  },
  {
    label: 'Programe',
    items: [
      { label: 'Admitere', href: '/admitere', desc: 'Calendar, acte, taxe' },
      { label: 'Licență – Informatică', href: '/programe/licenta', desc: '3 ani · 180 ECTS' },
      { label: 'Master – STIA', href: '/programe/master', desc: '2 ani · 120 ECTS' },
      { label: 'Master – Cybersecurity (EN)', href: '/programe/cybersecurity', desc: '2 ani · 120 ECTS · în limba engleză' },
    ],
  },
  {
    label: 'Studenți',
    items: [
      { label: 'Licență / Disertație', href: '/studenti#licenta-disertatie' },
      { label: 'Orare și structura anului', href: '/studenti#orare' },
      { label: 'Mobilități Erasmus+', href: '/studenti#erasmus' },
    ],
  },
  {
    label: 'Cercetare',
    items: [
      { label: 'Centrul de cercetare ITI', href: '/cercetare#centru' },
      { label: 'Conferințe', href: '/cercetare#conferinte' },
    ],
  },
];

export const externalLinks: NavItem[] = [
  { label: 'ULBS', href: 'https://www.ulbsibiu.ro', external: true },
  { label: 'Facultatea de Științe', href: 'https://stiinte.ulbsibiu.ro', external: true },
  { label: 'Centrul de cercetare', href: 'http://rc-iit.ro/', external: true },
];

export const partners = [
  { name: 'Sibiu IT Cluster', url: 'https://sibiu-it.ro/' },
  { name: 'Agile Freaks', url: 'https://www.agilefreaks.com/' },
  { name: 'Agile Network Technologies', url: 'https://agilenetworks.tech/' },
  { name: 'Aumovio', url: 'https://www.aumovio.com/en' },
  { name: 'GSD', url: 'https://gsdgroup.net/' },
  { name: 'IT Perspective', url: 'https://www.itperspectives.ro/' },
  { name: 'Marquardt', url: 'https://www.marquardt.com/' },
  { name: 'Nagarro', url: 'https://www.nagarro.com/en/' },
  { name: 'NXP Semiconductors', url: 'https://www.nxp.com/' },
  { name: 'ProIT', url: 'https://in-tech.com/en/proit/' },
  { name: 'RoPardo', url: 'https://ropardo.ro/' },
  { name: 'Visma', url: 'https://www.visma.com/' },
];

export const conferences = [
  {
    short: 'ICDD',
    url: 'https://conferences.ulbsibiu.ro/icdd/',
    name: 'Imagination, Creativity, Design, Development',
    freq: 'Anual · mai',
    desc: 'Conferință internațională de informatică aplicată dedicată tinerilor cercetători: prezentări, sesiuni ale firmelor IT și masă rotundă.',
  },
  {
    short: 'MDIS',
    url: 'https://conferences.ulbsibiu.ro/mdis',
    name: 'Modelling and Development of Intelligent Systems',
    freq: 'Bianual · octombrie',
    desc: 'Conferință internațională care reunește cercetători și studenți în domeniul sistemelor inteligente.',
  },
  {
    short: 'PCID',
    url: 'https://infopapers.ro/pcid/',
    name: 'Programare, Comunicare, Imaginație, Design',
    freq: 'Anual · primăvara',
    desc: 'Conferința națională de informatică pentru elevi de liceu, cu proiecte originale din toată țara.',
  },
];
