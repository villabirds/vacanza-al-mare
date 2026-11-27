// Recensioni reali fornite dal proprietario. Testo originale + traduzioni fedeli.
// Non aggiungere né completare testi.
export const REVIEWS = [
  {
    id: "andrea",
    name: "Andrea",
    country: "uk",
    group: "youngCouple",
    date: "2026-09",
    score: 10,
    lang: "en",
    title: {
      en: "It was the perfect property for our stay, we loved it and we will definitely be back. Thank you to our Host Antonio again",
      it: "Era la struttura perfetta per il nostro soggiorno, ci è piaciuta tantissimo e torneremo sicuramente. Grazie ancora al nostro host Antonio",
      de: "Es war die perfekte Unterkunft für unseren Aufenthalt, wir haben sie geliebt und kommen auf jeden Fall wieder. Nochmals danke an unseren Gastgeber Antonio",
      es: "Era el alojamiento perfecto para nuestra estancia, nos encantó y sin duda volveremos. Gracias de nuevo a nuestro anfitrión Antonio",
      fr: "C'était le logement parfait pour notre séjour, nous l'avons adoré et nous reviendrons sans aucun doute. Merci encore à notre hôte Antonio",
    },
    text: {
      en: "The property was well maintained and it was in the perfect location, just a very short walk from bars, restaurant, beaches and super market. The host, Antonio, was absolutely superb. He was always available for anything we needed.",
      it: "La struttura era ben tenuta e in una posizione perfetta, a pochissimi passi da bar, ristoranti, spiagge e supermercato. L'host, Antonio, è stato davvero eccezionale. È sempre stato disponibile per qualsiasi cosa ci servisse.",
      de: "Die Unterkunft war gut gepflegt und in perfekter Lage, nur einen sehr kurzen Fußweg von Bars, Restaurants, Stränden und Supermarkt entfernt. Der Gastgeber, Antonio, war absolut großartig. Er war immer für alles erreichbar, was wir brauchten.",
      es: "El alojamiento estaba bien cuidado y en la ubicación perfecta, a un paseo muy corto de bares, restaurantes, playas y supermercado. El anfitrión, Antonio, fue absolutamente magnífico. Siempre estuvo disponible para cualquier cosa que necesitáramos.",
      fr: "Le logement était bien entretenu et parfaitement situé, à quelques pas seulement des bars, restaurants, plages et supermarché. L'hôte, Antonio, a été absolument formidable. Il était toujours disponible pour tout ce dont nous avions besoin.",
    },
    scores: null,
  },
  {
    id: "ingo",
    name: "Ingo S.",
    country: "de",
    group: "traveller",
    date: "2026-06",
    score: 10,
    lang: "de",
    title: {
      de: "Absolut Empfehlenswert",
      it: "Assolutamente consigliato",
      en: "Absolutely recommended",
      es: "Absolutamente recomendable",
      fr: "Absolument recommandé",
    },
    text: {
      de: "Wir hatten einen rundum gelungenen Aufenthalt und können diese Unterkunft uneingeschränkt weiterempfehlen. Es gibt wirklich nichts zu bemängeln. Besonders begeistert hat uns die Küche, die direkt von der Veranda aus zugänglich ist. Mit einem Kind ist das äußerst praktisch, da man den Garten jederzeit gut im Blick hat und auch akustisch alles mitbekommt. Die großzügige Veranda selbst ist ebenfalls ein echtes Highlight: Sie bietet zu jeder Tageszeit angenehmen Schatten und lädt zum Entspannen ein. Das Bett ist sehr bequem und hat zu erholsamen Nächten beigetragen.",
      it: "Abbiamo trascorso un soggiorno riuscito sotto ogni aspetto e possiamo consigliare questo alloggio senza riserve. Non c'è davvero nulla da criticare. Ci ha entusiasmato soprattutto la cucina, accessibile direttamente dalla veranda. Con un bambino è estremamente pratico, perché si ha sempre il giardino sotto controllo e si sente anche tutto. Anche l'ampia veranda è un vero punto forte: offre un'ombra piacevole a ogni ora del giorno e invita al relax. Il letto è molto comodo e ha contribuito a notti riposanti.",
      en: "We had an all-round successful stay and can recommend this accommodation without reservation. There is really nothing to criticise. We were particularly delighted by the kitchen, which can be accessed directly from the veranda. With a child this is extremely practical, as you can always keep a good eye on the garden and also hear everything. The spacious veranda itself is also a real highlight: it offers pleasant shade at any time of day and invites you to relax. The bed is very comfortable and contributed to restful nights.",
      es: "Tuvimos una estancia redonda y podemos recomendar este alojamiento sin reservas. Realmente no hay nada que objetar. Nos entusiasmó especialmente la cocina, a la que se accede directamente desde el porche. Con un niño es sumamente práctico, porque se tiene el jardín siempre a la vista y también se oye todo. El amplio porche es también un auténtico punto fuerte: ofrece una sombra agradable a cualquier hora del día e invita a relajarse. La cama es muy cómoda y contribuyó a noches reparadoras.",
      fr: "Nous avons passé un séjour réussi à tous points de vue et pouvons recommander ce logement sans réserve. Il n'y a vraiment rien à redire. Nous avons particulièrement apprécié la cuisine, accessible directement depuis la véranda. Avec un enfant, c'est extrêmement pratique, car on garde toujours un œil sur le jardin et on entend aussi tout. La grande véranda est elle aussi un vrai point fort : elle offre une ombre agréable à toute heure de la journée et invite à la détente. Le lit est très confortable et a contribué à des nuits reposantes.",
    },
    scores: null,
  },
  {
    id: "adam",
    name: "Adam",
    country: "pl",
    group: null,
    date: null,
    score: 10,
    lang: "en",
    title: null,
    text: {
      en: "A great place to relax – very clean, with everything you need to recharge your batteries.",
      it: "Un ottimo posto per rilassarsi – molto pulito, con tutto ciò che serve per ricaricare le batterie.",
      de: "Ein großartiger Ort zum Entspannen – sehr sauber, mit allem, was man braucht, um die Batterien wieder aufzuladen.",
      es: "Un lugar estupendo para relajarse – muy limpio, con todo lo necesario para recargar las pilas.",
      fr: "Un endroit idéal pour se détendre – très propre, avec tout ce qu'il faut pour recharger les batteries.",
    },
    scores: { staff: 10, value: 10 },
  },
  {
    id: "gianfranco",
    name: "Gianfranco",
    country: "it",
    group: "friends",
    date: "2025-08",
    score: 10,
    lang: "it",
    title: { it: "Eccezionale", en: "Exceptional", de: "Außergewöhnlich", es: "Excepcional", fr: "Exceptionnel" },
    text: null,
    scores: { cleanliness: 10, comfort: 10, location: 10, facilities: 10, staff: 10, value: 10 },
  },
];

export const CATEGORIES = ["cleanliness", "comfort", "location", "facilities", "staff", "value"];

// Media per categoria calcolata SOLO dai punteggi forniti
export const categoryAverages = () =>
  CATEGORIES.map((c) => {
    const vals = REVIEWS.map((r) => r.scores?.[c]).filter((v) => v !== undefined);
    return [c, vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null];
  }).filter(([, v]) => v !== null);

export const overallAverage = () => REVIEWS.reduce((a, r) => a + r.score, 0) / REVIEWS.length;
