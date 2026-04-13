export const WHATSAPP_NUMBER = "237600000000"; // Replace with actual WhatsApp number

export const PRODUCTS_DATA = [
  {
    name: "Savon Beurre de Cacao",
    slug: "savon-beurre-de-cacao",
    description:
      "Un savon riche et nourrissant au beurre de cacao pur. Il hydrate en profondeur, laisse la peau douce et soyeuse avec un délicat parfum chocolaté. Idéal pour les peaux sèches.",
    benefits: JSON.stringify(["Hydratation intense", "Effet anti-âge", "Peau soyeuse"]),
    price: 3500,
    imageUrl:
      "https://assets.kiloapps.io/user_fb775175-ee2e-40bc-bf47-be48d5278e5e/353272e4-e8dd-4e9e-a5ad-1d9b601ba53a/34b92708-adac-47de-a379-81594e5cbcc4.jpg",
    stock: 100,
    active: true,
  },
  {
    name: "Savon Bave d'Escargot",
    slug: "savon-bave-escargot",
    description:
      "Un savon réparateur à la bave d'escargot. Il régénère les cellules cutanées, atténue les cicatrices et révèle une peau éclatante de santé. C'est le produit premium de la gamme.",
    benefits: JSON.stringify(["Régénérant", "Anti-cicatrices", "Éclat naturel"]),
    price: 3500,
    imageUrl:
      "https://assets.kiloapps.io/user_fb775175-ee2e-40bc-bf47-be48d5278e5e/353272e4-e8dd-4e9e-a5ad-1d9b601ba53a/dcd0e2f8-e9f9-4885-bc2e-19265593fa9f.jpg",
    stock: 100,
    active: true,
  },
  {
    name: "Savon Curcuma",
    slug: "savon-curcuma",
    description:
      "Un savon purifiant au curcuma naturel. Il éclaircit le teint, combat les imperfections et offre un éclat doré à la peau. Le plus accessible de la gamme.",
    benefits: JSON.stringify(["Teint unifié", "Anti-taches", "Purifiant"]),
    price: 3500,
    imageUrl:
      "https://assets.kiloapps.io/user_fb775175-ee2e-40bc-bf47-be48d5278e5e/353272e4-e8dd-4e9e-a5ad-1d9b601ba53a/8b2741b4-6d29-41ce-b9b1-38227f5b5762.jpg",
    stock: 100,
    active: true,
  },
];

export const LOGO_URL =
  "https://assets.kiloapps.io/user_fb775175-ee2e-40bc-bf47-be48d5278e5e/353272e4-e8dd-4e9e-a5ad-1d9b601ba53a/434edd15-ce25-4939-8d1e-b860acf11b31.jpg";

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: "En attente",
  confirmed: "Confirmée",
  shipping: "En livraison",
  delivered: "Livrée",
  cancelled: "Annulée",
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipping: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
};
