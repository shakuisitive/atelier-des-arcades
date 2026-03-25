export const SHOP_NAME = "Atelier des Arcades";
export const TAGLINE = "Où le savoir-faire parisien rencontre la précision du rasoir.";

/** Hero editorial image — arch frame */
export const HERO_IMAGE = "https://picsum.photos/seed/atelier-hero/900/1100";

export const NAV_LINKS = [
  { label: "Services", href: "/#services" },
  { label: "Barbers", href: "/#barbers" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Reviews", href: "/#reviews" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

export const STATS = [
  { label: "Master Barbers", value: 12 },
  { label: "Years of Craft", value: 18 },
  { label: "5-Star Reviews", value: 2400 },
];

export type Service = {
  id: string;
  name: string;
  duration: string;
  price: number;
  description: string;
  /** Editorial image for featured / hero treatment */
  image?: string;
  /** Short inclusion list — builds trust before booking */
  highlights?: string[];
};

export const SERVICES: Service[] = [
  {
    id: "s1",
    name: "The Classic Cut",
    duration: "45 min",
    price: 55,
    description: "Precision scissor cut with hot towel finish and styling.",
    image: "https://picsum.photos/seed/classic-cut-atelier/900/1100",
    highlights: [
      "Style consult & precision scissor work",
      "Hot towel neck finish & cool rinse",
      "Blow-dry styling with product notes to go",
    ],
  },
  {
    id: "s2",
    name: "Beard Sculpture",
    duration: "30 min",
    price: 40,
    description: "Full beard shaping, line-up, and conditioning oil treatment.",
  },
  {
    id: "s3",
    name: "Royal Shave",
    duration: "40 min",
    price: 50,
    description: "Straight razor shave with warm lather and cold towel close.",
  },
  {
    id: "s4",
    name: "Hair & Beard Combo",
    duration: "75 min",
    price: 85,
    description: "Complete haircut and beard grooming session for the full look.",
  },
  {
    id: "s5",
    name: "Skin Fade",
    duration: "50 min",
    price: 60,
    description: "Seamless gradient fade with razor-sharp lineup detailing.",
  },
  {
    id: "s6",
    name: "Junior Cut",
    duration: "30 min",
    price: 35,
    description: "Stylish cuts for the young gentlemen, ages 12 and under.",
  },
];

export const BARBERS = [
  {
    id: "b1",
    name: "Marcus Vane",
    specialty: ["Fades", "Line-ups"],
    experience: "12 years crafting tailored fades and crisp lines.",
    rating: 5,
    image: "https://picsum.photos/seed/barber1/600/750",
    bio: "A perfectionist with the clippers. Marcus turns every fade into a masterpiece.",
  },
  {
    id: "b2",
    name: "Elena Rossi",
    specialty: ["Beard Sculpting", "Hot Shaves"],
    experience: "8 years of Milan-trained blade work.",
    rating: 5,
    image: "https://picsum.photos/seed/barber2/600/750",
    bio: "Trained in Milan, Elena brings European precision to every blade stroke.",
  },
  {
    id: "b3",
    name: "Jaylen Cole",
    specialty: ["Textured Crops", "Design"],
    experience: "6 years of creative cuts and patterns.",
    rating: 4,
    image: "https://picsum.photos/seed/barber3/600/750",
    bio: "Creative and bold — Jaylen's designs are wearable art.",
  },
  {
    id: "b4",
    name: "Sofia Petrov",
    specialty: ["Classic Cuts", "Styling"],
    experience: "10 years honoring classic technique.",
    rating: 5,
    image: "https://picsum.photos/seed/barber4/600/750",
    bio: "Old-school technique meets modern style. Sofia's clients never leave unsatisfied.",
  },
];

export const GALLERY_IMAGES = [
  { id: "g1", src: "https://picsum.photos/seed/cut1/600/800", label: "The Executive Fade" },
  { id: "g2", src: "https://picsum.photos/seed/cut2/600/600", label: "Sculpted Beard" },
  { id: "g3", src: "https://picsum.photos/seed/cut3/600/900", label: "Textured Crop" },
  { id: "g4", src: "https://picsum.photos/seed/cut4/600/700", label: "Classic Pompadour" },
  { id: "g5", src: "https://picsum.photos/seed/cut5/600/650", label: "Sharp Line-Up" },
  { id: "g6", src: "https://picsum.photos/seed/cut6/600/850", label: "Royal Shave" },
  { id: "g7", src: "https://picsum.photos/seed/cut7/600/750", label: "Skin Fade" },
  { id: "g8", src: "https://picsum.photos/seed/cut8/600/680", label: "Beard Trim" },
  { id: "g9", src: "https://picsum.photos/seed/cut9/600/720", label: "Modern Quiff" },
];

export const REVIEWS = [
  {
    id: "r1",
    name: "David K.",
    rating: 5,
    text: "Marcus gave me the cleanest fade I've ever had. This place feels like a private club — I'll never go anywhere else.",
  },
  {
    id: "r2",
    name: "Amara T.",
    rating: 5,
    text: "Elena's straight razor shave is an experience. Hot towels, perfect lines, and the ambiance is unmatched.",
  },
  {
    id: "r3",
    name: "Chris M.",
    rating: 5,
    text: "Booked through the site, got my exact time, walked in and walked out looking like a million bucks.",
  },
  {
    id: "r4",
    name: "Liam P.",
    rating: 4,
    text: "Great atmosphere, skilled barbers, and they actually listen to what you want. Highly recommend the combo deal.",
  },
  {
    id: "r5",
    name: "Nina S.",
    rating: 5,
    text: "I brought my son here for his first real cut. Jaylen made him feel like a VIP. We're customers for life.",
  },
  {
    id: "r6",
    name: "Oscar R.",
    rating: 5,
    text: "The booking system is smooth, the shop is gorgeous, and Sofia absolutely nailed my classic cut.",
  },
];

export const FAQ_ITEMS = [
  {
    q: "Do I need an appointment, or do you accept walk-ins?",
    a: "We strongly recommend booking online to guarantee your preferred time and barber. Walk-ins are welcome but subject to availability.",
  },
  {
    q: "What forms of payment do you accept?",
    a: "We accept all major credit and debit cards, Apple Pay, Google Pay, and cash. Tips can be added digitally at checkout.",
  },
  {
    q: "How early should I arrive for my appointment?",
    a: "We suggest arriving 5–10 minutes early. This gives you time to settle in, enjoy a complimentary beverage, and discuss your style.",
  },
  {
    q: "Can I request a specific barber?",
    a: "Absolutely. You can select your preferred barber during the booking process. Each barber has their own specialty listed on our site.",
  },
  {
    q: "Do you offer home visit services?",
    a: "Yes, we offer premium home visit grooming services for an additional fee. You can select this option during booking.",
  },
  {
    q: "What is your cancellation policy?",
    a: "Cancellations made at least 4 hours before your appointment are free. Late cancellations or no-shows may incur a 50% service charge.",
  },
];

export const TIME_SLOTS = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM",
  "5:30 PM",
];

export const CONTACT_INFO = {
  address: "18 Rue des Marais, 75003 Paris, France",
  phone: "+33 1 42 55 01 47",
  email: "bonjour@atelierdesarcades.fr",
  hours: [
    { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
    { day: "Saturday", time: "8:00 AM – 6:00 PM" },
    { day: "Sunday", time: "10:00 AM – 4:00 PM" },
  ],
  socials: {
    instagram: "#",
    facebook: "#",
    twitter: "#",
  },
};
