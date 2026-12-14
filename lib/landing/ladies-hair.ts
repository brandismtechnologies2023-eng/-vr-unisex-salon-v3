// Content for the /ladies-hair-service-package ad landing page (the "Option B:
// Conversion First" design). It promotes the Canvas Dubai salon only. Prices
// follow the V3 brochure.

export const LANDING_PATH = "/ladies-hair-service-package";
export const THANK_YOU_PATH = `${LANDING_PATH}/thank-you`;

export const landingConfig = {
  // Sent with every dataLayer event, for A/B reporting.
  variant: "option_b_conversion_first",
  salonId: "the-canvas-dubai",
  salonName: "VR Unisex Salon — The Canvas Dubai",
  phoneDisplay: "+971 55 956 6627",
  phoneE164: "+971559566627",
  whatsappNumber: "971559566627",
  whatsappDefaultMessage:
    "Hi VR Salon at The Canvas Dubai, I'd like to book a hair appointment. Is a slot available today?",
  whatsappThankYouMessage:
    "Hi, I've just requested an appointment on your website. Is a slot available today at The Canvas Dubai?",
  email: "info@vrunisexsalon.com",
  address: "The Canvas Dubai, 23 Kuwait Street, Port Rashid, Dubai, UAE",
};

export const waLink = (message: string = landingConfig.whatsappDefaultMessage) =>
  `https://wa.me/${landingConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const telHref = `tel:${landingConfig.phoneE164}`;

export const landingMeta = {
  title: "VR Unisex Salon at The Canvas Dubai | Ladies' Hair Salon, Prices from AED 199",
  description:
    "Ladies' hair salon inside The Canvas, a 5-star hotel in Dubai. Haircuts, colour, balayage, keratin and treatments with clear AED prices. WhatsApp or call to book.",
};

export const hero = {
  salon: "VR Unisex Salon",
  location: "The Canvas Dubai",
  locationNote: "Located in a 5-Star Hotel · Port Rashid",
  titleStart: "Beautiful Hair ",
  titleEmphasis: "Begins Here.",
  subtitle: "Expert haircuts, colour, highlights and professional hair treatments.",
  imageAlt: "Soft blonde waves with natural dimension",
  proof: ["5-star hotel salon", "Celebrity stylist Raju", "From AED 199"],
};

export interface LandingService {
  id: string;
  title: string;
  description: string;
  fromPrice: number;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  prices: [label: string, price: number][];
}

export const servicesSection = {
  title: "Hair Services & Pricing",
  hint: "Tap WhatsApp to ask",
  note: "Prices in AED, excluding VAT. Colour and treatments priced for hair up to 6 inches; longer hair on consultation.",
};

export const services: LandingService[] = [
  {
    id: "haircut-styling",
    title: "Haircut & Styling",
    description: "Cut, wash & style or blow-dry",
    fromPrice: 199,
    image: "/images/landing/ladies-hair/svc-styling.webp",
    imageAlt: "Long glossy brunette waves",
    whatsappMessage: "Hi, I'm interested in a haircut and styling at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Women’s haircut, wash & style", 299],
      ["Wash + blow-dry", 199],
      ["Blow-dry + curls (short)", 249],
      ["Straight or curl ironing (short)", 299],
      ["Special updo", 399],
    ],
  },
  {
    id: "hair-colour",
    title: "Hair Colour",
    description: "Root touch-up or full colour",
    fromPrice: 299,
    image: "/images/services/hair-color.webp",
    imageAlt: "Hair colour consultation",
    whatsappMessage: "Hi, I'm interested in hair colour at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Ammonia-free root touch-up", 299],
      ["Base single hair colour", 399],
    ],
  },
  {
    id: "highlights-balayage",
    title: "Highlights & Balayage",
    description: "Full-head, ombré or balayage",
    fromPrice: 499,
    image: "/images/landing/ladies-hair/svc-highlights.webp",
    imageAlt: "Blended blonde balayage",
    whatsappMessage: "Hi, I'm interested in hair highlights at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Full-head highlights", 499],
      ["Ombré highlights", 499],
      ["Balayage highlights", 499],
    ],
  },
  {
    id: "keratin-smoothing",
    title: "Keratin & Smoothing",
    description: "Keratin, Brazilian Blowout, rebonding",
    fromPrice: 399,
    image: "/images/services/hair-treatment.webp",
    imageAlt: "Hair wash before a smoothing treatment",
    whatsappMessage:
      "Hi, I'm interested in a keratin or smoothing treatment at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Keratin treatment", 399],
      ["Yoko Japanese straightening / rebonding", 399],
      ["Brazilian Blowout keratin", 499],
    ],
  },
  {
    id: "hair-repair",
    title: "Hair Repair & Treatments",
    description: "Olaplex, Botox & protein",
    fromPrice: 299,
    image: "/images/services/hair-repair-therapy.webp",
    imageAlt: "Hair repair treatment at the basin",
    whatsappMessage: "Hi, I'm interested in a hair repair treatment at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Olaplex hair strengthening", 299],
      ["Premium Botox / protein", 449],
    ],
  },
  {
    id: "hair-scalp-spa",
    title: "Hair & Scalp Spa",
    description: "Hair spa & head massage",
    fromPrice: 279,
    image: "/images/landing/ladies-hair/svc-spa.webp",
    imageAlt: "Relaxing hair and scalp treatment",
    whatsappMessage: "Hi, I'm interested in a hair and scalp spa at The Canvas Dubai. Is a slot available today?",
    prices: [
      ["Hair spa (short)", 279],
      ["Hot oil head massage, 30 min", 279],
      ["Japanese hair spa", 399],
    ],
  },
];

export interface LandingPackage {
  id: string;
  title: string;
  includes: string;
  // AED once the salon sets it; null shows "on request".
  price: number | null;
  whatsappMessage: string;
}

export const packagesSection = { title: "Signature Hair Packages", hint: "Curated for you" };

export const packages: LandingPackage[] = [
  {
    id: "colour-makeover",
    title: "The Colour Makeover",
    includes: "Colour consultation · single colour or balayage · haircut · blow-dry",
    price: null,
    whatsappMessage:
      "Hi, I'm interested in The Colour Makeover package (colour or balayage, haircut and blow-dry) at The Canvas Dubai. Could you check availability?",
  },
  {
    id: "smooth-hair",
    title: "The Smooth Hair Experience",
    includes: "Keratin or Brazilian Blowout · haircut · blow-dry",
    price: null,
    whatsappMessage:
      "Hi, I'm interested in The Smooth Hair Experience package (keratin, haircut and blow-dry) at The Canvas Dubai. Could you check availability?",
  },
  {
    id: "signature-refresh",
    title: "The Signature Refresh",
    includes: "Haircut · Olaplex strengthening treatment · blow-dry",
    price: null,
    whatsappMessage:
      "Hi, I'm interested in The Signature Refresh package (haircut, Olaplex treatment and blow-dry) at The Canvas Dubai. Could you check availability?",
  },
];

export const resultsSection = { title: "Real Hair. Real Results.", hint: "Swipe" };

// The salon's own reels from the site gallery, until before/after photos are
// supplied. Each opens its video in a player.
export const resultReels = [
  { id: "styling", label: "Styling", poster: "/images/gallery/posters/02.jpg", video: "/images/gallery/02.mp4", alt: "Blow-dry and styling at VR Salon" },
  { id: "makeover", label: "Hair makeover", poster: "/images/gallery/posters/05.jpg", video: "/images/gallery/05.mp4", alt: "Hair makeover at VR Salon" },
  { id: "client-story", label: "Client story", poster: "/images/gallery/posters/01.jpg", video: "/images/gallery/01.mp4", alt: "A client talks about her visit to VR Salon" },
  { id: "hair-spa", label: "Hair spa", poster: "/images/gallery/posters/03.jpg", video: "/images/gallery/03.mp4", alt: "Relaxing hair spa at VR Salon" },
];

// Genuine Google reviews supplied by the salon, verbatim.
export const reviews = [
  {
    name: "Athulya Asokan",
    text: "Had an amazing experience at VR Salon! ❤️ Raju did my hairstyle beautifully. The service was excellent, very professional, and the final look was exactly what I wanted. Really happy with the result. Highly recommended! 💯✨ Thank you, Raju, for the wonderful makeover!",
  },
  {
    name: "Chithra Nagaraj",
    text: "First visit to VR SALON best experience best staff good vibe got my hair cut done thanks to Mr Raju looking forward to visit again",
  },
  {
    name: "Shahithya Chandradas",
    text: "I recently got my hair coloured at VR Salon with stylist Raju, and I’m really happy with the results! He understood exactly what I wanted, was very professional, and paid great attention to detail throughout the process. My hair looks beautiful, healthy, and the colour came out perfectly. Highly recommend Raju if you’re looking for someone skilled and patient with hair colouring. Thank you for the amazing service!",
  },
];

export const finalBlock = {
  title: "Ready for Your Next Hair Day?",
  text: "Check appointment availability with our salon team.",
};

export const booking = {
  title: "Request an Appointment",
  note: "VR Unisex Salon — The Canvas Dubai. We'll contact you to confirm.",
  serviceOptions: [
    ...services.map((s) => s.title),
    ...packages.map((p) => `${p.title} package`),
    "Not sure yet, I'd like advice",
  ],
  privacy: "Used only to arrange your appointment.",
};

export const thankYou = {
  pill: "Request received · not yet confirmed",
  title: "Thank You!",
  lead: "We've received your appointment request. Our salon team will contact you shortly to confirm your appointment.",
  todayTitle: "Need an appointment today?",
  todayText: "Contact our team directly to check availability.",
  back: "Return to VR Unisex Salon",
};

export const footer = {
  copyright: "VR Unisex Salon. All rights reserved. Prices in AED, excluding VAT.",
};
