export const siteConfig = {
  name: 'Macelleria Greco',
  tagline: 'Dal 1970 a Palermo',
  description:
    'Carni fresche, gastronomia tradizionale e salumi artigianali dal 1970. Tre generazioni di passione nel cuore di Palermo.',
  url: 'https://www.macelleriagreco.it',
  email: 'info@macelleriagreco.it',
  phone: '091 XXX XXXX',
  phoneLink: '+39091XXXXXXX',
  whatsapp: 'https://wa.me/39091XXXXXXX',
  piva: 'XXXXXXXXXXX',
  address: {
    street: 'Via Villagrazia 246',
    city: 'Palermo',
    zip: '90124',
    province: 'PA',
    country: 'IT',
    full: 'Via Villagrazia 246, 90124 Palermo (PA)',
  },
  geo: { lat: 38.0982, lng: 13.3137 },
  social: {
    facebook: '#',
    instagram: '#',
  },
};

export const navLinks = [
  { href: '#servizi', label: 'Servizi' },
  { href: '#menu', label: 'Menu' },
  { href: '#galleria', label: 'Galleria' },
  { href: '#chi-siamo', label: 'Chi Siamo' },
  { href: '#contatti', label: 'Contatti' },
];

export const orari = {
  giorni: 'Lunedi - Sabato',
  mattina: { apertura: '8:00', chiusura: '13:30' },
  pomeriggio: { apertura: '16:00', chiusura: '20:00' },
  chiusura: 'Domenica chiuso',
  note: 'Orari provvisori durante la ristrutturazione',
};

export const menuItems = {
  primi: [
    {
      nome: 'Pasta al forno siciliana',
      desc: 'Ragu, melanzane, uova sode e caciocavallo',
      prezzo: '8,00',
    },
    {
      nome: 'Arancine classiche',
      desc: 'Ragu, burro o spinaci',
      prezzo: '5,00',
      note: '2 pz',
    },
    {
      nome: 'Timballo di anelletti',
      desc: 'Al ragu con piselli e caciocavallo',
      prezzo: '7,50',
    },
  ],
  secondi: [
    {
      nome: 'Involtini di carne alla palermitana',
      desc: 'Con pangrattato, uvetta, pinoli e alloro',
      prezzo: '12,00',
    },
    {
      nome: 'Polpette al sugo',
      desc: 'Ricetta della tradizione con pomodoro fresco',
      prezzo: '9,00',
    },
    {
      nome: 'Caponata siciliana',
      desc: 'Melanzane, pomodoro, olive e capperi',
      prezzo: '6,00',
    },
  ],
  rosticceria: [
    { nome: 'Panelle', prezzo: '3,00' },
    { nome: 'Crocche', prezzo: '1,50' },
    { nome: 'Sfincione', prezzo: '3,50' },
    { nome: 'Ravazzata', prezzo: '4,00' },
  ],
};

export const testimonials = [
  {
    nome: 'Marco R.',
    iniziali: 'MR',
    testo:
      'La carne migliore di Palermo, senza discussione. Vado da Greco da quando ero bambino e la qualita non e mai cambiata. Anzi, e migliorata!',
    clienteDal: '1992',
    colore: 'verde' as const,
    variant: 'light' as const,
  },
  {
    nome: 'Anna G.',
    iniziali: 'AG',
    testo:
      "Ho scoperto Macelleria Greco grazie a un'amica e non ho piu cambiato. Le arancine poi sono spettacolari, non vedo l'ora che riaprano con la gastronomia!",
    clienteDal: '2018',
    colore: 'salvia' as const,
    variant: 'dark' as const,
  },
  {
    nome: 'Salvatore L.',
    iniziali: 'SL',
    testo:
      'Professionalita e cortesia al top. Ti consigliano sempre il taglio giusto per ogni ricetta. Dopo 30 anni sono ancora clienti soddisfatti. Bravi!',
    clienteDal: '1995',
    colore: 'rosso' as const,
    variant: 'light' as const,
  },
];

export const timeline = [
  {
    anno: '1970',
    titolo: 'Apertura',
    desc: 'Nasce la macelleria in Via Villagrazia',
    style: 'salvia',
  },
  {
    anno: '1995',
    titolo: 'Seconda generazione',
    desc: 'I figli portano avanti la tradizione',
    style: 'cream',
  },
  {
    anno: '2026',
    titolo: 'Ristrutturazione',
    desc: 'Nuovo look e reparto gastronomia',
    style: 'rosso',
  },
];

export const mapEmbedUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3044.5!2d13.3137!3d38.0982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1319ef5a8e7e7b7d%3A0x0!2sVia+Villagrazia+246%2C+90124+Palermo+PA!5e0!3m2!1sit!2sit!4v1700000000000!5m2!1sit!2sit';
