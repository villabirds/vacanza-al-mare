// Dati di Villa Birds.
export const SITE = {
  name: "Villa Birds",
  location: "Costa Rei, Sardegna",
  cin: "IT111042C2000S1923",
  phoneDisplay: "340 871 6889",
  phoneHref: "tel:+393408716889",
  whatsapp: "393408716889",
  email: "villabirdscostarei@gmail.com",
};

export const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;

export const euro = (n) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

const img = (n) => `/images/${n}.jpg`;

export const LOGO = "/images/logo-villa-birds-sm.png";

export const IMAGES = {
  giardino: img("giardino-prato"),
  esterno: img("esterno-giardino"),
  spiaggia: img("spiaggia-costa-rei"),
  scogli: img("mare-scogli"),
  barbecue: img("barbecue"),
  veranda: img("veranda-tavolo"),
  culla: img("camera-culla"),
};

// Galleria completa (ordine di visualizzazione; didascalie tradotte in i18n/*.js -> gallery)
export const GALLERY = [
  "esterno-giorno",
  "logo-villa-birds-costa-rei",
  "veranda-colazione",
  "salone",
  "veranda-tavolo",
  "zona-pranzo",
  "cucina",
  "camera-matrimoniale",
  "camera-bordeaux",
  "camera-culla",
  "camera-matrimoniale-2",
  "camera-doppia",
  "bagno",
  "barbecue",
  "esterno-giardino",
  "esterno-notte",
  "veranda-notte",
  "vialetto-notte",
].map((id) => ({ src: img(id), id }));
