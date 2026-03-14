"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { formatCurrency, formatDateTime } from "../../../lib/format"

type Order = {
  id: string
  createdAt: string
  customer: {
    firstName: string
    lastName: string
    phone: string
    email: string
    address: string
  }
  payment: {
    method: "cash" | "mercadopago"
    cashGiven?: number
  }
  items: {
    product: {
      id: string
      name: string
      price: number
    }
    quantity: number
    comment: string
  }[]
  total: number
  status: "new" | "preparing" | "delivered"
}

export default function AdminPedidosPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      try {
        const response = await fetch("/api/admin/orders")
        const data = (await response.json()) as Order[]
        setOrders(data)
      } catch (error) {
        console.error("Error cargando pedidos", error)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [])

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" })
    window.location.href = "/admin/login"
  }

  return (
    <main className="app-shell">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="badge">Vista admin</p>
          <h1 className="section-title mt-3">Pedidos entrantes</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn-secondary" href="/admin/productos">
            Productos
          </Link>
          <button className="btn-secondary" onClick={logout}>
            Cerrar sesion
          </button>
        </div>
      </div>

      {loading ? <p className="text-black/65">Cargando pedidos...</p> : null}

      {!loading && orders.length === 0 ? (
        <section className="brand-card rounded-[28px] p-6 text-center">
          <p className="text-5xl">📦</p>
          <h2 className="brand-title mt-4 text-3xl">Todavia no entraron pedidos</h2>
          <p className="mt-3 text-black/65">
            Cuando alguien complete el checkout, lo vas a ver aca.
          </p>
        </section>
      ) : null}

      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <article key={order.id} className="brand-card rounded-[28px] p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-black/40">
                  Pedido #{order.id}
                </p>
                <h2 className="brand-title mt-2 text-3xl">
                  {order.customer.firstName} {order.customer.lastName}
                </h2>
                <p className="mt-2 text-sm text-black/60">
                  {formatDateTime(order.createdAt)}
                </p>
              </div>

              <span className="badge">
                {order.status === "new" ? "Nuevo" : order.status}
              </span>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              <section className="rounded-[22px] bg-white/80 p-4">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-black/40">
                  Cliente
                </p>
                <div className="mt-3 space-y-2 text-sm text-black/70">
                  <p>{order.customer.phone}</p>
                  <p>{order.customer.email}</p>
                  <p>{order.customer.address}</p>
                </div>
              </section>

              <section className="rounded-[22px] bg-white/80 p-4 lg:col-span-2">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-black/40">
                  Items
                </p>
                <div className="mt-3 space-y-3">
                  {order.items.map((item, index) => (
                    <div
                      key={`${order.id}-${index}`}
                      className="flex items-start justify-between gap-3 rounded-[18px] bg-[var(--surface)] p-3"
                    >
                      <div>
                        <p className="font-extrabold">
                          {item.quantity} x {item.product.name}
                        </p>
                        {item.comment ? (
                          <p className="text-sm text-black/60">{item.comment}</p>
                        ) : null}
                      </div>
                      <p className="font-extrabold text-[var(--brand)]">
                        {formatCurrency(item.product.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-5 flex flex-col gap-3 rounded-[22px] bg-[var(--surface-strong)] p-4 md:flex-row md:items-center md:justify-between">
              <div className="text-sm text-black/70">
                <p>
                  Pago:{" "}
                  <span className="font-extrabold text-black">
                    {order.payment.method === "cash" ? "Efectivo" : "Mercado Pago"}
                  </span>
                </p>
                {order.payment.method === "cash" && order.payment.cashGiven ? (
                  <p>
                    Paga con:{" "}
                    <span className="font-extrabold text-black">
                      {formatCurrency(order.payment.cashGiven)}
                    </span>
                  </p>
                ) : null}
              </div>

              <div className="md:text-right">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-black/40">
                  Total
                </p>
                <p className="money text-4xl text-[var(--brand)]">
                  {formatCurrency(order.total)}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
