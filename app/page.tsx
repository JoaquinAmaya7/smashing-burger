"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ProductImage } from "./components/product-image"
import { SmashingLogo } from "./components/smashing-logo"
import { formatCurrency } from "../lib/format"
import type { Product } from "../lib/products"
import { useCartStore } from "../store/cart.store"

const perks = [
  {
    icon: "🍔",
    title: "Hechas Para Fanaticos",
    text: "Hechas para y por los verdaderos amantes de burgers.",
  },
  {
    icon: "📍",
    title: "Zona de Entrega",
    text: "Villegas, Ciudad Evita, Aldo Bonzi, Casanova y alrededores.",
  },
]

export default function Home() {
  const addItem = useCartStore((state) => state.addItem)
  const itemsCount = useCartStore((state) =>
    state.items.reduce((acc, item) => acc + item.quantity, 0)
  )
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const response = await fetch("/api/products")
        const data = (await response.json()) as Product[]
        setProducts(data)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <main>
      <Link href="/carrito" className="floating-cart">
        <span className="text-xl">🛒</span>
        <span>Carrito</span>
        <span className="floating-cart-count">{itemsCount}</span>
      </Link>

      <section className="mx-auto max-w-[1280px] px-0 pb-8">
        <div className="smash-hero overflow-hidden rounded-b-[44px] border-b-4 border-[rgba(0,0,0,0.08)]">
          <div className="app-shell pb-10 pt-0">
            <header className="flex items-center justify-between border-b border-white/10 py-4 text-white">
              <Link href="/" className="flex items-center gap-3">
                <div className="smash-logo-badge">
                  <SmashingLogo
                    className="h-10 w-10 rounded-full object-cover"
                    fallbackClassName="h-10 w-10 rounded-full"
                  />
                </div>
                <div>
                  <p className="brand-title text-2xl leading-none">SMASHING</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.32em] text-[#ffd890]">
                    Burgers Smash
                  </p>
                </div>
              </Link>

              <nav className="flex items-center gap-3">
                <Link className="smash-nav-pill" href="/carrito">
                  🛒 <span>{itemsCount}</span>
                </Link>
                <Link className="smash-nav-pill" href="/admin/login">
                  Admin
                </Link>
              </nav>
            </header>

            <div className="relative pt-8">
              <div className="smash-bubble left-[-34px] top-0 h-28 w-28 bg-[#f47d35]/55" />
              <div className="smash-bubble bottom-[12%] right-[-54px] h-36 w-36 bg-[#f47d35]/35" />

              <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
                <div className="smash-logo-card">
                  <SmashingLogo
                    className="h-[140px] w-[140px] rounded-[28px] object-cover"
                    fallbackClassName="h-[140px] w-[140px] rounded-[28px]"
                  />
                </div>

                <h1 className="smash-display mt-8 max-w-[720px] text-5xl leading-[0.9] sm:text-6xl md:text-7xl">
                  LAS BURGERS 
                  <br />
                  MAS SMASHEADAS
                  <br />
                  DE LA ZONA
                </h1>

                <p className="mt-6 max-w-[520px] text-lg font-black uppercase tracking-[0.12em] text-[#ffd68c]">
                  Hechas para y por los verdaderos amantes de burgers.
                </p>

                <div className="mt-5 max-w-[860px] rounded-[28px] border border-white/10 bg-white/10 px-5 py-4 text-left text-sm font-bold text-white/90 backdrop-blur-sm">
                  <p className="text-center md:text-left">
                    📍 Villegas, Ciudad Evita, Aldo Bonzi, Casanova y alrededores.
                  </p>

                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <div className="rounded-[20px] bg-white/10 p-4">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffd68c]">
                        Miercoles y jueves
                      </p>
                      <p className="mt-2 text-base font-extrabold text-white">
                        7:30 PM a 11:30 PM
                      </p>
                    </div>
                    <div className="rounded-[20px] bg-white/10 p-4">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-[#ffd68c]">
                        Viernes a domingo
                      </p>
                      <p className="mt-2 text-base font-extrabold text-white">
                        7:30 PM a 12:00 AM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <a className="smash-cta" href="#menu">
                    Pedi ahora
                  </a>
                  <Link className="smash-ghost" href="/checkout">
                    Finalizar pedido
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="app-shell pt-0">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[var(--brand)]">
              Menu
            </p>
            <h2 className="brand-title text-4xl text-[var(--brand)] sm:text-5xl">
              Nuestras burgers
            </h2>
          </div>
          <p className="text-sm font-bold text-black/55">
            {loading ? "Cargando menu..." : `${products.length} productos activos`}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <article key={product.id} className="smash-product-card">
              <div className="relative">
                <div className="absolute right-4 top-4 z-10 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-black uppercase tracking-[0.08em] text-[var(--brand)] shadow-[0_4px_0_rgba(0,0,0,0.08)]">
                  {product.featuredLabel}
                </div>
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  priority={index === 0}
                  className="aspect-[4/3]"
                />
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="smash-card-title">{product.name}</h3>
                  <p className="mt-3 max-w-[34ch] text-sm leading-6 text-black/65">
                    {product.description}
                  </p>
                </div>
                <p className="brand-title text-2xl text-[var(--accent-dark)]">
                  {formatCurrency(product.price)}
                </p>
              </div>

              <button
                disabled={!product.isAvailable}
                onClick={() => addItem(product)}
                className="smash-card-button mt-5 w-full disabled:cursor-not-allowed disabled:opacity-50"
              >
                🛒 Agregar al carrito
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 bg-[linear-gradient(180deg,#ffbf4d,#f7a82f)] py-12">
        <div className="app-shell">
          <div className="grid gap-10 md:grid-cols-2">
            {perks.map((perk) => (
              <article key={perk.title} className="text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[var(--brand)] bg-white text-3xl shadow-[0_8px_0_rgba(0,0,0,0.08)]">
                  {perk.icon}
                </div>
                <h3 className="brand-title mt-5 text-3xl text-[var(--brand)]">
                  {perk.title}
                </h3>
                <p className="mt-2 text-base font-bold text-[var(--brand-dark)]">
                  {perk.text}
                </p>
                <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[rgba(217,74,56,0.25)]" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-4 py-12">
        <div className="mx-auto max-w-[960px] rounded-[36px] bg-[var(--brand)] px-6 py-10 text-center text-white shadow-[0_24px_60px_rgba(217,74,56,0.24)]">
          <div className="mx-auto w-fit rounded-[24px] bg-white/10 p-2">
            <SmashingLogo
              className="h-20 w-20 rounded-[20px] object-cover"
              fallbackClassName="h-20 w-20 rounded-[20px]"
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm font-bold">
            <span>Instagram</span>
            <span>TikTok</span>
            <span>Twitter</span>
          </div>
          <p className="mt-8 text-sm text-white/90">
            Villegas, Ciudad Evita, Aldo Bonzi, Casanova y alrededores
          </p>
          <p className="mt-2 text-sm text-white/90">
            Miercoles y jueves: 7:30 PM - 11:30 PM
          </p>
          <p className="mt-2 text-sm text-white/90">
            Viernes, sabado y domingo: 7:30 PM - 12:00 AM
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
            Hechas para y por los verdaderos amantes de burgers
          </p>
        </div>
      </footer>
    </main>
  )
}
