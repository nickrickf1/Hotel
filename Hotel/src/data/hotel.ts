export const hotelInfo = {
  name: "Grand Hotel Bella Vista",
  tagline: "Un'esperienza di lusso e comfort nel cuore della città",
  description:
    "Il Grand Hotel Bella Vista è un hotel di prestigio situato nel cuore della città, con una vista mozzafiato sul mare. Offriamo camere eleganti, un ristorante gourmet e un servizio impeccabile per rendere il vostro soggiorno indimenticabile.",
  address: "Via Roma, 42 - 80100 Napoli (NA)",
  phone: "+39 081 123 4567",
  email: "info@grandhotelbellavista.it",
  checkIn: "15:00",
  checkOut: "11:00",
  features: [
    { title: "Camere Eleganti", description: "35 camere arredate con gusto e dotate di ogni comfort" },
    { title: "Ristorante Gourmet", description: "Cucina tradizionale con un tocco moderno" },
    { title: "Posizione Centrale", description: "A pochi passi dalle principali attrazioni della città" },
    { title: "Wi-Fi Gratuito", description: "Connessione ad alta velocità in tutto l'hotel" },
    { title: "Parcheggio", description: "Parcheggio privato custodito disponibile per gli ospiti" },
    { title: "Servizio in Camera", description: "Room service disponibile 24 ore su 24" },
  ],
};

export interface Room {
  id: number;
  name: string;
  description: string;
  price: number;
  capacity: number;
  amenities: string[];
  image: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Camera Singola",
    description: "Camera accogliente ideale per viaggiatori singoli, con vista sulla città.",
    price: 89,
    capacity: 1,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar"],
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Camera Doppia Classic",
    description: "Spaziosa camera doppia con arredi classici e bagno in marmo.",
    price: 139,
    capacity: 2,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar", "Cassaforte"],
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Camera Doppia Superior",
    description: "Camera doppia con balcone panoramico e vista mare.",
    price: 189,
    capacity: 2,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar", "Cassaforte", "Balcone", "Vista mare"],
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Suite Junior",
    description: "Suite con zona living separata, perfetta per soggiorni prolungati.",
    price: 259,
    capacity: 2,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar", "Cassaforte", "Salotto", "Accappatoio"],
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Suite Presidenziale",
    description: "La nostra suite più esclusiva con terrazza privata e jacuzzi.",
    price: 450,
    capacity: 2,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar", "Cassaforte", "Terrazza", "Jacuzzi", "Butler service"],
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Camera Familiare",
    description: "Ampia camera con letti aggiuntivi, ideale per famiglie con bambini.",
    price: 219,
    capacity: 4,
    amenities: ["Wi-Fi", "TV", "Aria condizionata", "Minibar", "Cassaforte", "Letti extra"],
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop",
  },
];

export interface MenuItem {
  name: string;
  description: string;
  price: number;
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    category: "Antipasti",
    items: [
      { name: "Bruschetta al Pomodoro", description: "Pane tostato con pomodorini freschi, basilico e olio EVO", price: 8 },
      { name: "Carpaccio di Manzo", description: "Fettine sottili di manzo con rucola, grana e limone", price: 14 },
      { name: "Burrata Pugliese", description: "Burrata fresca con pomodorini confit e pesto di basilico", price: 12 },
      { name: "Tagliere di Salumi e Formaggi", description: "Selezione di salumi e formaggi locali con miele e confetture", price: 16 },
    ],
  },
  {
    category: "Primi Piatti",
    items: [
      { name: "Spaghetti alle Vongole", description: "Spaghetti con vongole veraci, aglio, olio e prezzemolo", price: 16 },
      { name: "Risotto ai Funghi Porcini", description: "Riso Carnaroli mantecato con funghi porcini e parmigiano", price: 15 },
      { name: "Paccheri alla Genovese", description: "Paccheri con ragù di cipolle alla napoletana", price: 14 },
      { name: "Ravioli di Ricotta e Spinaci", description: "Ravioli fatti in casa con burro e salvia", price: 13 },
    ],
  },
  {
    category: "Secondi Piatti",
    items: [
      { name: "Filetto di Branzino", description: "Branzino al forno con patate e olive taggiasche", price: 22 },
      { name: "Tagliata di Manzo", description: "Tagliata con rucola, grana e aceto balsamico", price: 24 },
      { name: "Pollo alla Griglia", description: "Petto di pollo con verdure di stagione grigliate", price: 18 },
      { name: "Parmigiana di Melanzane", description: "Classica parmigiana con mozzarella di bufala", price: 14 },
    ],
  },
  {
    category: "Dolci",
    items: [
      { name: "Tiramisù", description: "Il classico tiramisù con mascarpone e caffè espresso", price: 8 },
      { name: "Panna Cotta", description: "Panna cotta alla vaniglia con frutti di bosco", price: 7 },
      { name: "Babà al Rum", description: "Babà napoletano imbevuto nel rum con panna montata", price: 9 },
      { name: "Delizia al Limone", description: "Soffice dolce al limone della Costiera Amalfitana", price: 9 },
    ],
  },
  {
    category: "Bevande",
    items: [
      { name: "Acqua Minerale", description: "Naturale o frizzante (75cl)", price: 3 },
      { name: "Vino della Casa", description: "Rosso o bianco (calice)", price: 6 },
      { name: "Birra Artigianale", description: "Selezione di birre artigianali locali", price: 7 },
      { name: "Caffè Espresso", description: "Caffè espresso napoletano", price: 2 },
    ],
  },
];
