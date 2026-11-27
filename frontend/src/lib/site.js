// Dati di Villa Birds. I valori marcati PLACEHOLDER vanno sostituiti con quelli reali.
export const SITE = {
  name: "Villa Birds",
  location: "Costa Rei, Sardegna",
  cin: "IT111042C2000S1923",
  phoneDisplay: "340 871 6889",
  phoneHref: "tel:+393408716889",
  whatsapp: "393408716889",
  email: "info@esempio.it", // PLACEHOLDER: email reale da inserire
};

export const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const whatsappLink = (text = "Ciao! Vorrei informazioni su Villa Birds a Costa Rei.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const mailLink = `mailto:${SITE.email}?subject=${encodeURIComponent("Richiesta disponibilità Villa Birds")}`;

export const euro = (n) =>
  new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR", maximumFractionDigits: n % 1 ? 2 : 0 }).format(n);

const img = (n) => `/images/${n}.jpg`;

export const LOGO = "/images/logo-villa-birds-sm.png";
export const LOGO_CIN = "/images/logo-villa-birds-cin-sm.png";

export const IMAGES = {
  giardino: img("giardino-prato"),
  esterno: img("esterno-giardino"),
  spiaggia: img("spiaggia-costa-rei"),
  scogli: img("mare-scogli"),
  barbecue: img("barbecue"),
  veranda: img("veranda-tavolo"),
  culla: img("camera-culla"),
};

// Galleria completa (ordine di visualizzazione)
export const GALLERY = [
  ["esterno-giorno", "Villa Birds, la casa gialla e rossa con veranda e prato"],
  ["veranda-colazione", "Colazione in veranda"],
  ["veranda-tavolo", "Veranda con tavolo da pranzo"],
  ["zona-pranzo", "Zona pranzo"],
  ["cucina", "Cucina attrezzata"],
  ["camera-matrimoniale", "Camera matrimoniale"],
  ["camera-bordeaux", "Camera matrimoniale con lenzuola bordeaux"],
  ["camera-culla", "Camera con culla"],
  ["camera-matrimoniale-2", "Camera matrimoniale"],
  ["camera-doppia", "Camera con due letti singoli"],
  ["bagno", "Bagno"],
  ["barbecue", "Barbecue in muratura"],
  ["esterno-giardino", "La casa vista dal giardino"],
  ["esterno-notte", "Villa Birds di sera"],
  ["veranda-notte", "Veranda illuminata di sera"],
  ["vialetto-notte", "Vialetto illuminato nel giardino"],
].map(([n, alt]) => ({ src: img(n), alt, id: n }));
