"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { formatCurrency } from "../../lib/format"
import { buildWhatsappMessage, makeWhatsappUrl } from "../../lib/whatsapp"
import { useCartStore } from "../../store/cart.store"

type PaymentMethod = "cash" | "mercadopago"

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items)
  const total = useCartStore((state) => state.total())
  const clear = useCartStore((state) => state.clear)

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [phone, setPhone] = useState("")
  const [email, setEmail] = useState("")
  const [address, setAddress] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash")
  const [cashGiven, setCashGiven] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const cashGivenNumber = useMemo(() => {
    const parsed = Number(cashGiven)
    return Number.isFinite(parsed) ? parsed : undefined
  }, [cashGiven])

  const change = useMemo(() => {
    if (paymentMethod !== "cash") return null
    if (typeof cashGivenNumber !== "number") return null
    return cashGivenNumber - total
  }, [cashGivenNumber, paymentMethod, total])

  if (items.length === 0) {
    return (
      <main className="app-shell">
        <section className="brand-card rounded-[32px] p-6 text-center">
          <p className="text-5xl">✅</p>
          <h1 className="brand-title mt-4 text-4xl">Checkout vacío</h1>
          <p className="mx-auto mt-3 max-w-md text-black/65">
            Antes de completar tus datos, agregá algo rico al carrito.
          </p>
          <Link className="btn-primary mt-6" href="/">
            Volver al menú
          </Link>
        </section>
      </main>
    )
  }

  function validate() {
    if (!firstName.trim()) return "Falta el nombre."
    if (!lastName.trim()) return "Falta el apellido."
    if (!phone.trim()) return "Falta el teléfono."
    if (phone.replace(/[^\d]/g, "").length < 8) return "El teléfono no parece válido."
    if (!email.trim()) return "Falta el email."
    if (!address.trim()) return "Falta la dirección."
    if (paymentMethod === "cash" && cashGiven.trim()) {
      const parsed = Number(cashGiven)
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return "El campo 'paga con' debe ser un número válido."
      }
    }
    return null
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const errorMessage = validate()
    if (errorMessage) {
      alert(errorMessage)
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: {
            firstName,
            lastName,
            phone,
            email,
            address,
          },
          items,
          paymentMethod,
          cashGiven: paymentMethod === "cash" ? cashGivenNumber : undefined,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data?.error ?? "No pudimos registrar el pedido.")
        return
      }

      const message = buildWhatsappMessage(items, total, {
        orderId: data.orderId,
        firstName,
        lastName,
        phone,
        email,
        address,
        paymentMethod,
        cashGiven: paymentMethod === "cash" ? cashGivenNumber : undefined,
      })

      window.open(makeWhatsappUrl(message), "_blank", "noopener,noreferrer")
      clear()
    } catch {
      alert("Ocurrió un error al registrar el pedido.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="app-shell">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="badge">Último paso</p>
          <h1 className="section-title mt-3">Cerrá tu pedido</h1>
        </div>
        <Link className="btn-secondary" href="/carrito">
          Volver al carrito
        </Link>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.8fr]">
        <form onSubmit={onSubmit} className="brand-card rounded-[28px] p-5 md:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="field-label mb-2 block">Nombre</label>
              <input
                className="input"
                placeholder="Tu nombre"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
              />
            </div>

            <div>
              <label className="field-label mb-2 block">Apellido</label>
              <input
                className="input"
                placeholder="Tu apellido"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="field-label mb-2 block">Teléfono</label>
            <input
              className="input"
              placeholder="Ej: 11 5555 5555"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
          </div>

          <div className="mt-4">
            <label className="field-label mb-2 block">Email</label>
            <input
              className="input"
              placeholder="tu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="mt-4">
            <label className="field-label mb-2 block">Dirección</label>
            <input
              className="input"
              placeholder="Calle, altura, barrio"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
          </div>

          <div className="mt-5">
            <p className="field-label mb-3">Método de pago</p>

            <div className="grid gap-3 md:grid-cols-2">
              <label className="radio-card" data-active={paymentMethod === "cash"}>
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cash"}
                    onChange={() => setPaymentMethod("cash")}
                  />
                  <div>
                    <p className="font-extrabold">Efectivo</p>
                    <p className="text-sm text-black/60">Pagás al recibir tu pedido.</p>
                  </div>
                </div>
              </label>

              <label
                className="radio-card"
                data-active={paymentMethod === "mercadopago"}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "mercadopago"}
                    onChange={() => setPaymentMethod("mercadopago")}
                  />
                  <div>
                    <p className="font-extrabold">Mercado Pago</p>
                    <p className="text-sm text-black/60">Te enviamos el alias por WhatsApp.</p>
                  </div>
                </div>
              </label>
            </div>

            {paymentMethod === "cash" && (
              <div className="mt-4">
                <label className="field-label mb-2 block">Paga con</label>
                <input
                  className="input"
                  placeholder="Opcional. Ej: 15000"
                  value={cashGiven}
                  onChange={(event) => setCashGiven(event.target.value)}
                />
                {typeof change === "number" && (
                  <p className="mt-2 text-sm text-black/65">
                    Cambio estimado:{" "}
                    <span className="font-extrabold text-[var(--brand)]">
                      {change >= 0 ? formatCurrency(change) : "No alcanza"}
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            disabled={isSubmitting}
            className="btn-primary mt-6 w-full disabled:cursor-wait disabled:bg-black/20 disabled:shadow-none"
          >
            {isSubmitting ? "Registrando pedido..." : "Confirmar y abrir WhatsApp"}
          </button>
        </form>

        <aside className="brand-card h-fit rounded-[28px] p-5">
          <p className="badge">Resumen final</p>
          <h2 className="brand-title mt-3 text-3xl">Así sale tu pedido</h2>

          <div className="mt-5 space-y-3">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-start justify-between gap-3 rounded-[18px] bg-white/80 p-3"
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

          <div className="mt-5 rounded-[22px] bg-[var(--surface-strong)] p-4">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-black/45">
              Total
            </p>
            <p className="money mt-2 text-4xl text-[var(--brand)]">
              {formatCurrency(total)}
            </p>
          </div>
        </aside>
      </div>
    </main>
  )
}
