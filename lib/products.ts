export type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  imageAlt: string
  emoji: string
  featuredLabel: string
  isAvailable: boolean
}

export const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Smashing Burger",
    description: "Doble carne, cheddar, panceta y salsa smashing.",
    price: 8500,
    image: "/products/smashing-burger.svg",
    imageAlt: "Foto de la Smashing Burger con doble carne y cheddar.",
    emoji: "🍔",
    featuredLabel: "La mas pedida",
    isAvailable: true,
  },
  {
    id: "2",
    name: "Cheese Burger",
    description: "Carne smash, doble cheddar y ketchup clasico.",
    price: 7000,
    image: "/products/cheese-burger.svg",
    imageAlt: "Foto de la Cheese Burger con cheddar derretido.",
    emoji: "🧀",
    featuredLabel: "Clasica cremosa",
    isAvailable: true,
  },
  {
    id: "3",
    name: "Bacon Burger",
    description: "Carne, cheddar, bacon crocante y salsa barbacoa.",
    price: 9000,
    image: "/products/bacon-burger.svg",
    imageAlt: "Foto de la Bacon Burger con bacon crocante.",
    emoji: "🥓",
    featuredLabel: "Explosion ahumada",
    isAvailable: true,
  },
]
