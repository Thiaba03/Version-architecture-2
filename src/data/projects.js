const imageBase = `${import.meta.env.BASE_URL}images/`;

const projects = [
  {
    id: 7,
    slug: "femafoot",
    title: "FEMAFOOT",
    category: "Institutionnel",
    buildingType: "Bureaux et sièges",
    location: "Bamako, Mali",
    mission: "Proposition architecturale pour un concours",
    status: "Concours",
    detailTitle: "Concours pour le nouveau siège de la Fédération malienne de football",
    description: "Une proposition de concours pour le nouveau siège de la Fédération malienne de football à Bamako.",
    homeSummary: "La composition, inspirée des ailes d’un aigle, s’organise autour d’une entrée centrale. Un parvis planté guide les visiteurs jusqu’à l’entrée du nouveau siège proposé pour la Fédération malienne de football.",
    narrative: [
      "Le projet de concours s’inspire des ailes de l’aigle. Deux volumes latéraux encadrent une entrée centrale, signalée par un porche et des terrasses superposées.",
      "Depuis la rue, le parvis planté ouvre une vue sur l’ensemble de la façade. Les bassins et les espaces plantés accompagnent le chemin vers l’entrée, où le porche marque le passage de la place au bâtiment.",
      "Les perspectives latérales montrent comment les ailes se prolongent vers le jardin. La façade alterne des pans clairs, de larges surfaces vitrées et des lames verticales qui donnent une trame aux élévations.",
    ],
    cover: imageBase + "femafoot-facade.webp",
    coverCaption: "Perspective 3D : vue d’ensemble depuis le parvis.",
    images: [
      imageBase + "femafoot-entree.webp",
      imageBase + "femafoot-aile.webp",
      imageBase + "femafoot-jardin.webp",
    ],
    imageCaptions: [
      "Perspective 3D : entrée principale.",
      "Perspective 3D : accès latéral et façade.",
      "Perspective 3D : vue depuis le jardin.",
    ],
    preserveImageRatio: true,
    model: null,
  },
  {
    id: 8,
    slug: "villa-contemporaine",
    title: "Villa contemporaine",
    category: "Résidentiel",
    buildingType: "Résidences et logements",
    coverCaption: "Façade principale de la villa.",
    description: "Une villa contemporaine organisée autour d’un séjour en double hauteur, ouvert sur le jardin.",
    homeSummary: "Le séjour en double hauteur donne son échelle à la maison. Les grandes baies prolongent les pièces de vie vers l’extérieur, tandis que le bois et la pierre claire relient le salon à la cuisine.",
    narrative: [
      "Le séjour en double hauteur relie visuellement le rez-de-chaussée à l’étage. Une grande baie accompagne toute la hauteur du volume et prolonge le regard vers l’extérieur.",
      "La cuisine et la salle à manger s’inscrivent dans le prolongement du salon. Les finitions en bois et en pierre claire se retrouvent d’une pièce à l’autre, tandis que l’éclairage intégré marque les plans de travail et les niches.",
    ],
    cover: imageBase + "villa-contemporaine-facade.webp",
    images: [
      imageBase + "villa-contemporaine-sejour.webp",
      imageBase + "villa-contemporaine-salon.webp",
      imageBase + "villa-contemporaine-cuisine.webp",
      imageBase + "villa-contemporaine-salle-a-manger.webp",
    ],
    imageCaptions: ["Séjour en double hauteur.", "Détail du salon.", "Cuisine et îlot central.", "Salle à manger ouverte sur le séjour."],
    preserveImageRatio: true,
    model: null,
  },
  {
    id: 1, slug: "maison-minerale", title: "Maison Minérale",
    category: "Résidentiel", buildingType: "Résidences et logements", clientType: "Particuliers", location: "Provence, France", year: "2025",
    surface: "240 m²",
    description: "Une résidence contemporaine pensée autour de la lumière, de la matière et du paysage.",
    cover: imageBase + "projet-minerale-facade.webp",
    coverCaption: "Illustration générée d’une façade en pierre claire, vue depuis la cour.",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600"
    ],
    status: "Démonstration", model: null
  },
  {
    id: 2, slug: "villa-horizon", title: "Villa Horizon",
    category: "Résidentiel", buildingType: "Résidences et logements", clientType: "Particuliers", location: "Côte d'Azur, France", year: "2024",
    surface: "320 m²",
    description: "Une architecture ouverte sur l'extérieur, où les volumes dialoguent avec la nature.",
    cover: imageBase + "projet-horizon-facade.webp",
    coverCaption: "Illustration générée de la villa, de sa terrasse et du bassin face à la mer.",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
    ],
    status: "Démonstration", model: null
  },
  {
    id: 3, slug: "espace-nomade", title: "Espace Nomade",
    category: "Commercial", buildingType: "Bureaux et sièges", clientType: "Entreprises et organismes privés", location: "Paris, France", year: "2025",
    surface: "180 m²",
    description: "Un espace professionnel chaleureux aux lignes sobres et aux matériaux naturels.",
    cover: `${import.meta.env.BASE_URL}images/projet-nomade.webp`,
    images: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600"
    ],
    status: "Démonstration", model: null
  },
  {
    id: 4, slug: "maison-des-pins", title: "Maison des Pins",
    category: "Résidentiel", buildingType: "Résidences et logements", clientType: "Particuliers", location: "Les Landes, France",
    year: "—", surface: "185 m²",
    description: "Une maison de bois et de verre, ouverte sur le sous-bois.",
    cover: imageBase + "projet-pins-facade.webp",
    coverCaption: "Illustration générée de la maison ouverte sur un jardin de pins.",
    images: [], illustrative: true, model: null
  },
  {
    id: 5, slug: "la-verriere", title: "La Verrière",
    category: "Commercial", buildingType: "Bureaux et sièges", clientType: "Entreprises et organismes privés", location: "Lyon, France",
    year: "—", surface: "290 m²",
    description: "Un ancien atelier de briques repensé autour d’une grande verrière.",
    cover: `${import.meta.env.BASE_URL}images/projet-verriere.webp`,
    images: [], illustrative: true, model: null
  },
  {
    id: 6, slug: "maison-patio", title: "Maison Patio",
    category: "Résidentiel", buildingType: "Résidences et logements", clientType: "Particuliers", location: "Montpellier, France",
    year: "—", surface: "210 m²",
    description: "Des volumes en pierre claire autour d’une cour plantée et d’un bassin.",
    cover: imageBase + "projet-patio-facade.webp",
    coverCaption: "Illustration générée de la cour et de son bassin, encadrés de pierre claire.",
    images: [], illustrative: true, model: null
  }
];
export default projects;
