"use client"

import Link from "next/link"
import { ProductImage } from "../components/product-image"
import { formatCurrency } from "../../lib/format"
import { useCartStore } from "../../store/cart.store"

export default function CarritoPage() {
  const { items, increase, decrease, removeItem, setComment, total } = useCartStore()

  if (items.length === 0) {
    return (
      <main className="app-shell">
        <section className="brand-card rounded-[32px] p-6 text-center">
          <p className="text-5xl">🛒</p>
          <h1 className="brand-title mt-4 text-4xl">Tu carrito esta vacio</h1>
          <p className="mx-auto mt-3 max-w-md text-black/65">
            Suma unas burgers al pedido y cuando estes listo pasamos al checkout.
          </p>
          <Link className="btn-primary mt-6" href="/">
            Volver al menu
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="badge">Pedido en curso</p>
          <h1 className="section-title mt-3">Tu carrito smash</h1>
        </div>
        <Link className="btn-secondary" href="/">
          Seguir pidiendo
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.5fr_0.8fr]">
        <section className="flex flex-col gap-4">
          {items.map((item) => (
            <article
              key={item.product.id}
              className="brand-card rounded-[28px] p-5"
            >
              <div className="grid gap-4 md:grid-cols-[160px_1fr]">
                <ProductImage
                  src={item.product.image}
                  alt={item.product.imageAlt}
                  className="aspect-[4/3] h-full"
                />

                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="brand-title text-2xl">{item.product.name}</h2>
                      <p className="mt-1 text-sm text-black/60">
                        {item.product.description}
                      </p>
                      <p className="money mt-2 text-xl text-[var(--brand)]">
                        {formatCurrency(item.product.price)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="rounded-full border border-black/10 px-3 py-2 text-sm font-extrabold text-[var(--brand)]"
                    >
                      Quitar
                    </button>
                  </div>

                  <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => decrease(item.product.id)}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-xl font-black"
                      >
                        -
                      </button>
                      <span className="brand-title min-w-8 text-center text-2xl">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increase(item.product.id)}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-xl font-black"
                      >
                        +
                      </button>
                    </div>

                    <div className="w-full md:max-w-sm">
                      <label className="field-label mb-2 block">
                        Comentario para cocina
                      </label>
                      <input
                        type="text"
                        placeholder="Sin cebolla, extra salsa, etc."
                        value={item.comment}
                        onChange={(event) => setComment(item.product.id, event.target.value)}
                        className="input"
                      />
                    </div>

                    <div className="md:text-right">
                      <p className="text-xs font-black uppercase tracking-[0.18em] text-black/40">
                        Subtotal
                      </p>
                      <p className="money text-3xl text-[var(--brand)]">
                        {formatCurrency(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside className="brand-card h-fit rounded-[28px] p-5">
          <p className="badge">Resumen</p>
          <h2 className="brand-title mt-3 text-3xl">Listo para cerrar</h2>

          <div className="mt-5 space-y-3 text-sm text-black/70">
            <div className="flex items-center justify-between">
              <span>Productos</span>
              <span>{items.reduce((acc, item) => acc + item.quantity, 0)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Entrega</span>
              <span>A coordinar</span>
            </div>
          </div>

          <div className="mt-5 rounded-[22px] bg-[var(--surface-strong)] p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-black/45">
              Total
            </p>
            <p className="money mt-2 text-4xl text-[var(--brand)]">
              {formatCurrency(total())}
            </p>
          </div>

          <Link className="btn-primary mt-5 w-full" href="/checkout">
            Ir al checkout
          </Link>
        </aside>
      </div>
    </main>
  )
}
