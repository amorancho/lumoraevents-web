export interface Festival {
  id: string;
  name: string;
  image?: string;
}

export interface Judge {
  id: string;
  name: string;
  image?: string;
}

// Names intentionally preserve the owner's supplied spelling. Existing images
// and logos supplied by the owner are used unchanged; no external assets are fetched.
export const festivals: readonly Festival[] = [
  {
    id: "etoiles",
    name: "Etoiles d'Oriente Fest",
    image: "/images/events/event-01.webp",
  },
  {
    id: "hips",
    name: "Hips Don't Lie",
    image: "/images/events/hips dont lie.png",
  },
  {
    id: "weekined",
    name: "Weekined Experience",
    image: "/images/events/event-09.webp",
  },
  {
    id: "leyla",
    name: "Leyla Raqs BCN",
    image: "/images/events/event-04.webp",
  },
  {
    id: "star",
    name: "Star Shine",
    image: "/images/events/Logotipo_cósmico_StarShine_Festival_xq2x7f.jpg",
  },
  {
    id: "london",
    name: "London Raks Intensive",
    image: "/images/events/logo-london-raks-2026_w8f6n4.jpg",
  },
  {
    id: "alraqs",
    name: "Alraqs Festival",
    image: "/images/events/alraqs.avif",
  },
  {
    id: "gold",
    name: "Gold Festival",
    image: "/images/events/Gold_fest_Logo_ovykue.jpg",
  },
];

export const judges: readonly Judge[] = [
  { id: "diva-darina", name: "Diva Darina" },
  { id: "diana-gnatchenco", name: "Diana Gnatchenco" },
  { id: "pablo-acosta", name: "Pablo Acosta" },
  { id: "alex-delora", name: "Alex Delora" },
  { id: "aliah", name: "Aliah" },
  { id: "anna-chepets", name: "Anna Chepets" },
  { id: "polina-ostrovska", name: "Polina Ostrovska" },
  { id: "leandro-ferreyra", name: "Leandro Ferreyra" },
  { id: "ariel-khalih", name: "Ariel Khalih" },
  { id: "dariya-mitschevich", name: "Dariya Mitschevich" },
  { id: "dariya-babak", name: "Dariya Babak" },
];
