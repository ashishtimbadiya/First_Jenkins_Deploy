import type { LucideIconData } from "lucide-angular";

export type Category = "All" | "Gold" | "Diamond" | "Bridal" | "Custom";

export interface Design {
  id: number;
  image: string;
  title: string;
  category: Category;
  description: string;
  price: string;
}

export interface IconCard {
  icon: LucideIconData;
  title: string;
  description: string;
}

export const designs: Design[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1771515411694-57fb626159d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Diamond Pendant Necklace",
    category: "Gold",
    description: "Exquisite gold necklace with rectangular diamond pendant",
    price: "Starting at $2,500",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1773832190768-b4c4667ceeb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Gold Chain with Diamonds",
    category: "Gold",
    description: "Classic gold chain featuring brilliant diamonds",
    price: "Starting at $3,200",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1668619322652-ccea8fa84b8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Solitaire Diamond Ring",
    category: "Bridal",
    description: "Timeless solitaire engagement ring with premium diamond",
    price: "Starting at $4,800",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1721103418939-5112f0ccfac8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Diamond Necklace Set",
    category: "Diamond",
    description: "Elegant diamond necklace with matching earrings",
    price: "Starting at $6,500",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1613945407943-59cd755fd69e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Bridal Engagement Ring",
    category: "Bridal",
    description: "Stunning bridal ring on luxurious red velvet",
    price: "Starting at $5,200",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1773929269191-813b7eca6954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Rose Gold Pendant",
    category: "Gold",
    description: "Modern rose gold pendant with elegant design",
    price: "Starting at $2,100",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1777286492764-456e3530e34c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Designer Collection",
    category: "Diamond",
    description: "Premium designer necklaces and rings display",
    price: "Custom pricing available",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1770721478216-3e5dbbe8dcc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Gold Pearl Jewelry",
    category: "Gold",
    description: "Luxurious gold jewelry with pearl accents",
    price: "Starting at $3,800",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1707222609377-3da9903b88f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Bridal Necklace Set",
    category: "Bridal",
    description: "Complete bridal jewelry set with necklace and earrings",
    price: "Starting at $7,200",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1679156271420-e6c596e9c10a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Black Diamond Ring",
    category: "Diamond",
    description: "Unique black surface diamond ring design",
    price: "Starting at $4,500",
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1618173547032-71f82b2ded7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Classic Gold Ring",
    category: "Gold",
    description: "Timeless silver and gold ring combination",
    price: "Starting at $1,800",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1704817234962-80ca84f8fbed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
    title: "Statement Gold Necklace",
    category: "Custom",
    description: "Bold custom gold necklace for special occasions",
    price: "Custom pricing",
  },
];

export const galleryImages = [
  ...designs.map((design) => design.image),
  "https://images.unsplash.com/photo-1769038933683-067e5215538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1773373566624-cf9c9ffbc09a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1610223516037-98a56e639456?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080",
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "Our Designs", href: "/designs" },
  { name: "Custom Jewellery", href: "/custom" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];
