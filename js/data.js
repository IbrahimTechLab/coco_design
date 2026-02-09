/* =========================
   COCO DESIGN – DATA
   ========================= */

export const siteInfo = {
  nom: "COCO DESIGN",
  fondateur: "Aziz Kouka Hassane",
  localisation: "Niamey, Niger",
  slogan: "Rendre visibles les choses les mieux cachées",
  description:
    "COCO DESIGN est une galerie et un atelier de création où l’art, le bois, la matière et l’espace dialoguent pour produire des œuvres uniques."
};

/* -------- VISITE GUIDÉE -------- */
export const scenes = [
  {
    id: "hall",
    titre: "Entrée de la galerie",
    panorama: "https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&w=2400&q=80",
    narration:
      "Bienvenue dans l’univers de COCO DESIGN. Ici, chaque espace est une invitation à ralentir et à regarder autrement."
  },
  {
    id: "tableaux",
    titre: "Salle des tableaux",
    panorama: "https://images.unsplash.com/photo-1529421306624-43e1f9bdb1f4?auto=format&fit=crop&w=2400&q=80",
    narration:
      "La peinture est le point de départ. Couleurs, textures et silences se rencontrent pour raconter l’invisible."
  },
  {
    id: "mobilier",
    titre: "Mobilier & aménagement",
    panorama: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=2400&q=80",
    narration:
      "Chez COCO DESIGN, l’art quitte le mur. Le bois devient forme, usage et émotion."
  }
];

/* -------- ŒUVRES -------- */
export const oeuvres = [
  {
    id: 1,
    titre: "Composition abstraite I",
    categorie: "Tableau",
    image: "https://picsum.photos/600/800?random=11",
    description:
      "Exploration libre de la couleur et du mouvement, où chaque couche révèle une intention."
  },
  {
    id: 2,
    titre: "Silence chromatique",
    categorie: "Tableau",
    image: "https://picsum.photos/600/800?random=12",
    description:
      "Un dialogue intérieur entre matière, lumière et émotion retenue."
  },
  {
    id: 3,
    titre: "Mémoire du geste",
    categorie: "Tableau",
    image: "https://picsum.photos/600/800?random=13",
    description:
      "Une œuvre marquée par la répétition du geste et la profondeur du temps."
  }
];

/* -------- MOBILIER -------- */
export const mobilier = [
  {
    id: 1,
    nom: "Fauteuil sculpté",
    materiau: "Bois massif",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    description:
      "Pièce unique, sculptée à la main, pensée pour le confort et la présence."
  },
  {
    id: 2,
    nom: "Table basse organique",
    materiau: "Bois & résine",
    image: "https://images.unsplash.com/photo-1549187774-b4e9b0445b41?auto=format&fit=crop&w=1200&q=80",
    description:
      "Une table qui épouse la forme naturelle du bois, entre stabilité et mouvement."
  }
];

/* -------- PARTENAIRES -------- */
export const partenaires = [
  {
    nom: "Ambassade Culturelle",
    logo: "https://dummyimage.com/300x150/000/fff&text=Partenaire+1"
  },
  {
    nom: "Fondation Artistique",
    logo: "https://dummyimage.com/300x150/333/fff&text=Partenaire+2"
  },
  {
    nom: "Organisation Créative",
    logo: "https://dummyimage.com/300x150/555/fff&text=Partenaire+3"
  }
];

/* -------- LE SAVIEZ-VOUS -------- */
export const anecdotes = [
  {
    titre: "Visite d’ambassadeurs",
    texte:
      "Des ambassadeurs et hautes personnalités ont visité les locaux de COCO DESIGN, saluant l’originalité et la vision artistique du lieu."
  },
  {
    titre: "Créations sur mesure",
    texte:
      "Chaque pièce de mobilier peut être conçue sur mesure selon l’espace et la sensibilité du client."
  }
];
