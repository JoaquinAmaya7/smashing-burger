import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "../lib/products"

export type CartItem = {
  product: Product
  quantity: number
  comment: string
}

type CartState = {
  items: CartItem[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  increase: (productId: string) => void
  decrease: (productId: string) => void
  setComment: (productId: string, comment: string) => void
  clear: () => void
  total: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const existing = state.items.find((i) => i.product.id === product.id)
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            }
          }
          return { items: [...state.items, { product, quantity: 1, comment: "" }] }
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.product.id !== productId),
        })),

      increase: (productId) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),

      decrease: (productId) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.product.id === productId
                ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      setComment: (productId, comment) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.product.id === productId ? { ...i, comment } : i
          ),
        })),

      clear: () => set({ items: [] }),

      total: () => get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
    }),
    { name: "smashingburger-cart" }
  )
)
