// Content for the "Option C: Client Concept" ad landing page. Text, CTAs and
// tracking follow the client's design; the reels reuse the salon's gallery
// videos, as on the ladies' hair page.

export const UNISEX_PATH = "/unisex-salon-dubai";

export const unisexConfig = {
  variant: "option_c_client_concept",
  phoneDisplay: "+971 55 956 6627",
  phoneE164: "+971559566627",
  whatsappNumber: "971559566627",
  whatsappDefaultMessage: "Hi VR Unisex Salon, I'd like to know about the curated package with stylist Raju.",
  whatsappCoupleMessage: "Hi VR Unisex Salon, I'd like to know about your exclusive couple deal.",
};

export const unisexWa = (message: string = unisexConfig.whatsappDefaultMessage) =>
  `https://wa.me/${unisexConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
export const unisexTel = `tel:${unisexConfig.phoneE164}`;

export const unisexMeta = {
  title: "VR Unisex Salon | A Unisex Salon in a 5-Star Hotel, Dubai",
  description:
    "A unisex salon inside a 5-star hotel in Dubai. Explore a personally curated package with celebrity hairstylist Raju, and exclusive couple deals. Chat on WhatsApp or call.",
};

export const heroVideos = [
  { src: "/images/landing/unisex/hero-aishu.mp4", poster: "/images/landing/unisex/poster-aishu.webp", label: "Video: a guest's hair styled at VR Unisex Salon" },
  { src: "/images/landing/unisex/hero-sahil.mp4", poster: "/images/landing/unisex/poster-sahil.webp", label: "Video: a guest's haircut and grooming at VR Unisex Salon" },
];

export const coupleDeals = [
  "Couple Manicure & Pedicure Session",
  "Discounted Hair & Beauty Package",
  "Relaxing Korean Scalp Care",
];

export const unisexReels = [
  { caption: "Styling", poster: "/images/gallery/posters/02.jpg", video: "/images/gallery/02.mp4" },
  { caption: "Hair makeover", poster: "/images/gallery/posters/05.jpg", video: "/images/gallery/05.mp4" },
  { caption: "Client story", poster: "/images/gallery/posters/01.jpg", video: "/images/gallery/01.mp4" },
  { caption: "Keratin Treatment", poster: "/images/gallery/posters/03.jpg", video: "/images/gallery/03.mp4" },
];

// Short excerpts of the salon's genuine Google reviews, as in the design.
export const unisexReviews = [
  { name: "Athulya Asokan", text: "Had an amazing experience at VR Salon! ❤️ Raju did my hairstyle beautifully." },
  { name: "Chithra Nagaraj", text: "First visit to VR Salon. Best experience, best staff, good vibe. Got my hair cut done, thanks to Mr Raju." },
  { name: "Shahithya Chandradas", text: "I recently got my hair coloured at VR Salon with stylist Raju, and I'm really happy with the results!" },
];
