// Studenți Erasmus de la specializarea Informatică. Sursa (texte și fotografii):
// stiinte.ulbsibiu.ro/info/info/info_studenti/mobilitati/ (dec. 2026).
// Fotografiile sunt în public/images/erasmus/. Citatele în română sunt preluate ca atare.

type T = { ro: string; en: string };
export type ErasmusStory = {
  names: string;
  where: T;
  period: T;
  kind: T;
  photos: { src: string; caption?: T }[];
  quote?: T & { by?: string };
};

const study: T = { ro: 'mobilitate de studiu', en: 'study mobility' };

export const erasmusStories: ErasmusStory[] = [
  {
    names: 'Andrei Dăian',
    where: { ro: 'Adam Mickiewicz University of Poznan, Polonia', en: 'Adam Mickiewicz University of Poznan, Poland' },
    period: { ro: '12 februarie – 8 iulie 2024', en: '12 February – 8 July 2024' },
    kind: study,
    photos: [{ src: 'daian-andrei-esn-warsaw-adjewat-067.jpg' }],
    quote: {
      ro: 'Experiența de Mobilitate Erasmus, din Polonia, a fost una dintre cele mai frumoase pe care le-am trăit până acum. Pe lângă diversitatea culturală, dezvoltarea cunoștințelor, în general, exersarea limbii engleze și abilitatea de a te descurca singur, într-un context social nou, din afara zonei de confort, am rămas cu momente unice, pe care nu o să le uit niciodată. Dacă aș putea să retrăiesc acele momente, aș face-o de cel puțin încă 3 ori! Recomand oricui, cu căldură! Fotografia este făcută în Varșovia, cu ocazia unei excursii organizate acolo.',
      en: 'My Erasmus mobility in Poland was one of the best experiences I have had so far. Besides the cultural diversity, broadening my knowledge in general, practising my English and learning to manage on my own in a new social setting, outside my comfort zone, I came away with unique moments I will never forget. If I could relive those moments, I would do it at least three more times! I warmly recommend it to everyone! The photo was taken in Warsaw, during a trip organised there.',
      by: 'Andrei Dăian',
    },
  },
  {
    names: 'Cristian Chiratcu',
    where: { ro: 'Universitatea ABC din São Paulo, Brazilia', en: 'ABC University, São Paulo, Brazil' },
    period: { ro: 'februarie – mai 2023', en: 'February – May 2023' },
    kind: study,
    photos: [{ src: 'cristianchiratcuriodejaneiro.jpg' }, { src: 'cristianchiratcu.jpg' }],
    quote: {
      ro: 'Aceasta experienta a fost o adevarata provocare pentru mine, dat fiind ca sunt o persoana cu deficiente de auz, dar in acelasi timp m-am simtit extrem de placut surprins de sistemele lor si de colegi. Am petrecut acolo 3 luni si, in retrospectiva, aceasta perioada mi s-a parut mult mai lunga, deoarece am fost coplesit de experientele utile pe care le-am avut. Sunt extrem de incantat ca am facut alegerea de a merge acolo; a fost o calatorie frumoasa si plina de satisfactii. Prima fotografie este facuta in Rio de Janeiro, la Corcovado, langa statuia lui Hristos Mantuitorul.',
      en: 'This experience was a real challenge for me, as I am hearing impaired, but at the same time I was very pleasantly surprised by their systems and by my colleagues. I spent three months there and, looking back, it felt much longer, because I was overwhelmed by all the useful experiences I had. I am delighted that I chose to go there; it was a beautiful and rewarding journey. The first photo was taken in Rio de Janeiro, on Corcovado, next to the statue of Christ the Redeemer.',
      by: 'Cristian Chiratcu',
    },
  },
  {
    names: 'Mihai Eugen Miuță',
    where: { ro: 'IT Sligo University, Irlanda', en: 'IT Sligo University, Ireland' },
    period: { ro: 'septembrie 2019 – martie 2020', en: 'September 2019 – March 2020' },
    kind: study,
    photos: [{ src: 'mihai-miuta.jpg' }],
    quote: {
      ro: 'Am cunoscut foarte multi oameni minunati in Sligo, apartinand multor nationalitati. Nu voi uita niciodata aceasta experienta multiculturala. Recomand oricui are ocazia sa plece intr-o mobilitate Erasmus.',
      en: 'I met so many wonderful people of many nationalities in Sligo. I will never forget this multicultural experience. I recommend an Erasmus mobility to anyone who has the chance.',
      by: 'Mihai Miuță',
    },
  },
  {
    names: 'Sebastian Stoica',
    where: { ro: 'Hochschule Harz – Harz University of Applied Sciences, Germania', en: 'Hochschule Harz – Harz University of Applied Sciences, Germany' },
    period: { ro: '2018–2019', en: '2018–2019' },
    kind: study,
    photos: [
      { src: 'sebi3.jpg', caption: { ro: 'Am ajuns in Berlin cu trenul. Poza este in fata garii din Berlin, alaturi de ceilalti studenti Eramus, urmand mai apoi sa vizitam capitala pe parcursul zilei.', en: 'We arrived in Berlin by train. The photo was taken in front of the Berlin railway station with the other Erasmus students; we then spent the day visiting the capital.' } },
      { src: 'sebi1.jpg', caption: { ro: 'In spate se vede castelul din Wernigerode, aproximativ la 5 minute de mers prin padure. Eram alaturi de studentii Erasmus din Spania.', en: 'In the background is Wernigerode Castle, about a five-minute walk through the forest. I was with the Erasmus students from Spain.' } },
      { src: 'sebi2.jpg', caption: { ro: 'In ultima seara am decis sa iesim la un bar din centrul orasului cu toti studentii Erasmus prezenti.', en: 'On the last evening we decided to go out to a bar in the town centre with all the Erasmus students.' } },
    ],
  },
  {
    names: 'Răzvan Gheorghiu',
    where: { ro: 'IT Sligo University, Irlanda', en: 'IT Sligo University, Ireland' },
    period: { ro: '2016–2017', en: '2016–2017' },
    kind: study,
    photos: [{ src: 'razvan-gheorghiu.jpg', caption: { ro: 'Alaturi de toti studentii Erasmus, intr-o excursie organizata de facultate in imprejurimile orasului Sligo.', en: 'With all the Erasmus students, on a trip organised by the university around Sligo.' } }],
  },
  {
    names: 'Mihail Juravlea, Filip Andrei Taifas',
    where: { ro: 'IT Sligo University, Irlanda', en: 'IT Sligo University, Ireland' },
    period: { ro: '2015–2016', en: '2015–2016' },
    kind: { ro: 'mobilitate de practică', en: 'traineeship mobility' },
    photos: [{ src: 'mihail-filip-sligo.jpg' }],
    quote: {
      ro: 'Poza este facuta pe Benbulben in apropriere de orasul Sligo, Irlanda (octombrie 2016). Excursie de o zi cu grupul Erasmus, cei mai multi dintre ei fiind francezi.',
      en: 'The photo was taken on Benbulben, near Sligo, Ireland (October 2016). A day trip with the Erasmus group, most of them French.',
      by: 'Mihail Juravlea',
    },
  },
  {
    names: 'Paula Cojan, Anamaria Neamțu, Alex Popa',
    where: { ro: 'Karlstad University, Suedia', en: 'Karlstad University, Sweden' },
    period: { ro: '2015–2016', en: '2015–2016' },
    kind: study,
    photos: [
      { src: 'paula-cojan-suedia.jpg', caption: { ro: 'Universitatea Karlstad din Suedia – Am rămas impresionați de sistemul lor de învățământ și de structura acestuia. Noi trei am lucrat în echipă în cadrul unor proiecte practice și am rămas cu multe cunoștințe de pe urma acestora. (Paula Cojan)', en: 'Karlstad University, Sweden – We were impressed by their education system and how it is organised. The three of us worked as a team on practical projects and learned a lot from them. (Paula Cojan)' } },
      { src: 'neamtu-popa-suedia.jpg', caption: { ro: 'Poza este realizata la sfarsitul cursului de Film Animation in jurul universitatii. In poza sunt o parte din studentii inscrisi la acest curs, profesoara de laborator Stina (cea in negru de langa baiatul cu camasa rosie in carouri) si prima (cea cu un fluture tatuat pe mana) este secretara departamentului Åsa. (Anamaria Neamțu)', en: 'The photo was taken at the end of the Film Animation course, around the university. It shows some of the students on the course, lab teacher Stina (in black, next to the boy in the red checked shirt) and, first in line (with a butterfly tattoo on her hand), department secretary Åsa. (Anamaria Neamțu)' } },
      { src: 'neamtu-popa-paula-suedia.jpg', caption: { ro: 'Paula, Alex, Anamaria', en: 'Paula, Alex, Anamaria' } },
      { src: 'anamaria-neamtu-suedia.jpg', caption: { ro: 'Paula, Anamaria', en: 'Paula, Anamaria' } },
    ],
  },
  {
    names: 'Robert Gusteritean',
    where: { ro: 'Hochschule Harz – Harz University of Applied Sciences, Germania', en: 'Hochschule Harz – Harz University of Applied Sciences, Germany' },
    period: { ro: '2014–2015', en: '2014–2015' },
    kind: study,
    photos: [{ src: 'gusteritean-robert.jpg' }],
  },
];

// Blended Intensive Program (BIP) – L'Aquila, iulie 2025. Titlurile proiectelor și echipele sunt în engleză în sursă.
export const bip = {
  title: {
    ro: 'Imagini cu studenții de la domeniul Informatică (Licență și Master)',
    en: 'Photos of Computer Science students (Bachelor’s and Master’s)',
  },
  intro: {
    ro: 'Printre studenții câștigători care au participat la <b>Blended Intensive Program (BIP) – Work und AI: new jobs and careers in the Digital Age (Project Challenge 2025)</b>, găzduit de Universitatea din L’Aquila, Italia, se numără și studenți de la domeniul Informatică, de la Facultatea de Științe: Moldovan Lucian, Ciobanu Sorina (Informatică), Smaranda Aida (Sisteme și Tehnologii Informatice Avansate – STIA) și Husac Felix (Cybersecurity). <b>Perioada mobilității: 7–11 iulie 2025.</b>',
    en: 'Among the winning students of the <b>Blended Intensive Program (BIP) – Work und AI: new jobs and careers in the Digital Age (Project Challenge 2025)</b>, hosted by the University of L’Aquila, Italy, are Computer Science students from the Faculty of Sciences: Lucian Moldovan, Sorina Ciobanu (Computer Science), Aida Smaranda (Advanced Computer Systems and Technologies – STIA) and Felix Husac (Cybersecurity). <b>Mobility period: 7–11 July 2025.</b>',
  },
  photos: ['bip-laquila-locul-1.jpg', 'bip-laquila-locul-2.jpg'],
  places: [
    {
      place: { ro: 'Locul 1', en: '1st place' },
      project: 'Analysis on the Use of AI in Rainforest Connection and Its Impact',
      desc: 'This project explored how AI supports biodiversity conservation and environmental monitoring through acoustic analysis in rainforest ecosystems.',
      team: ['Victoria Zueva – Czech University of Life Sciences, Nature Conservation / Environmental Engineering', '**Felix Husac – Lucian Blaga University of Sibiu, Cybersecurity**', 'Elmar Hatamov – Czech University of Life Sciences, Environmental Data Science', 'Jacobo José Guijarro Villalba – University of Extremadura, Industrial Engineering'],
    },
    {
      place: { ro: 'Locul 2', en: '2nd place' },
      project: 'Kaufland’s Digital AI Transformation',
      desc: 'An analysis of how AI technologies are driving operational excellence, supply chain efficiency, and customer engagement in retail.',
      team: ['Mihail Neagu – Lucian Blaga University of Sibiu, Mathematics-Informatics', '**Ciobanu Sorina – Lucian Blaga University of Sibiu, Informatics**', 'Ciro Fernando Diaz T. – Czech University of Life Sciences, Data Science', 'Dorisena Begaj – Czech University of Life Sciences, Data Science', '**Moldovan Lucian – Lucian Blaga University of Sibiu, Informatics**'],
    },
    {
      place: { ro: 'Locul 3', en: '3rd place' },
      project: 'Toyota’s AI-Driven Transformation',
      desc: 'A strategic and technical review of how Toyota integrates AI into robotics, manufacturing, and digital transformation.',
      team: ['Peteleaza Denisa-Andreea – Lucian Blaga University of Sibiu, Smart Manufacturing Systems and Technologies', 'Dincă Sergiu Deliano Alexandru – Lucian Blaga University of Sibiu, Robotics', '**Smaranda Aida-Maria – Lucian Blaga University of Sibiu, Advanced Informatic Technologies and Systems**', 'Manuel Medina Parra – University of Extremadura, Electronic'],
    },
  ],
};
