// ---------------------------------------------------------------------
// Store-wide config. Edit the placeholders below with your real details —
// nothing here touches the database or requires a rebuild of any logic.
// ---------------------------------------------------------------------

export const STORE = {
  name: "Voile Atelier",
  tagline: "Soft silhouettes, liquid movement.",
  city: "Dhaka, Bangladesh",
  email: "hello@voileatelier.example",
  // TODO: replace with your real WhatsApp number, digits only, with country code (e.g. "8801XXXXXXXXX")
  whatsappNumber: "8801XXXXXXXXX",
  // TODO: replace with your real Facebook Page URL
  facebookUrl: "https://facebook.com/your-page",
  // TODO: replace with your real Instagram URL
  instagramUrl: "https://instagram.com/your-handle",
};

export function buildWhatsAppOrderLink(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE.whatsappNumber}?text=${encoded}`;
}
