export type ProductTone = "champagne" | "ink" | "olive" | "rose" | "sand";

export type Product = {
  slug: string;
  name: string;
  category: string;
  fabric: string;
  palette: string;
  note: string;
  tone: ProductTone;
  imageHeight: number;
};

export const products: Product[] = [
  {
    slug: "oud-black-silk-abaya",
    name: "Oud Black Silk Abaya",
    category: "Evening Abaya",
    fabric: "Pure silk crepe with satin lining",
    palette: "Matte black with warm gold accents",
    note: "A fluid, floor-sweeping silhouette composed for evening arrivals and private occasions.",
    tone: "ink",
    imageHeight: 560,
  },
  {
    slug: "champagne-chiffon-wrap",
    name: "Champagne Chiffon Wrap",
    category: "Signature Hijab",
    fabric: "Airy chiffon with hand-finished edges",
    palette: "Champagne and pearl",
    note: "Weightless drape and soft light play for quiet, polished daywear.",
    tone: "champagne",
    imageHeight: 420,
  },
  {
    slug: "desert-rose-kaftan",
    name: "Desert Rose Kaftan",
    category: "Occasion Kaftan",
    fabric: "Silk charmeuse with tonal embroidery",
    palette: "Blushed sand and desert rose",
    note: "Designed with sculpted sleeves and a generous sweep that moves like silk in motion.",
    tone: "rose",
    imageHeight: 610,
  },
  {
    slug: "emerald-two-piece-set",
    name: "Emerald Two-Piece Set",
    category: "Modern Modest Set",
    fabric: "Textured crepe with silk-touch inner layer",
    palette: "Deep olive emerald",
    note: "Tailored restraint meets softness, intended for gallery openings and refined daytime hosting.",
    tone: "olive",
    imageHeight: 500,
  },
  {
    slug: "pearl-satin-jilbab",
    name: "Pearl Satin Jilbab",
    category: "Elevated Essentials",
    fabric: "Washed satin with covered placket",
    palette: "Pearl, oat, and warm ivory",
    note: "Minimal structure and luminous surface for transitional dressing.",
    tone: "champagne",
    imageHeight: 460,
  },
  {
    slug: "olive-veil-ensemble",
    name: "Olive Veil Ensemble",
    category: "Editorial Capsule",
    fabric: "Silk voile and tailored crepe",
    palette: "Deep olive and smoked sage",
    note: "A layered, architectural interpretation of modest ease.",
    tone: "olive",
    imageHeight: 590,
  },
  {
    slug: "sandstone-evening-layer",
    name: "Sandstone Evening Layer",
    category: "Ceremony Layer",
    fabric: "Double georgette with lustrous facing",
    palette: "Sandstone and antique gold",
    note: "Soft structure, elongated lines, and a discreet sense of ceremony.",
    tone: "sand",
    imageHeight: 520,
  },
  {
    slug: "midnight-column-abaya",
    name: "Midnight Column Abaya",
    category: "Bespoke Abaya",
    fabric: "Italian wool silk with fluid underlayer",
    palette: "Midnight black and smoked bronze",
    note: "A disciplined column shape softened by a barely-there sheen and sweeping hemline.",
    tone: "ink",
    imageHeight: 650,
  },
];

export const featuredProducts = [products[0], products[2], products[3]];
