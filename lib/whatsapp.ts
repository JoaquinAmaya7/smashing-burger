import type { CartItem } from "../store/cart.store"

type CheckoutData = {
  orderId?: string
  firstName: string
  lastName: string
  phone: string
  email: string
  address: string
  paymentMethod: "cash" | "mercadopago"
  cashGiven?: number
}

const MP_ALIAS = "BUGGA12"
const RESTAURANT_WHATSAPP_PHONE = "1136085971"

export function buildWhatsappMessage(
  items: CartItem[],
  total: number,
  data: CheckoutData
) {
  const fullName = `${data.firstName} ${data.lastName}`.trim()

  const lines: string[] = []
  lines.push("🍔 *Pedido - Smashing Burger*")
  if (data.orderId) {
    lines.push(`🧾 *Pedido:* #${data.orderId}`)
  }
  lines.push("")
  lines.push(`👤 *Cliente:* ${fullName}`)
  lines.push(`📱 *Teléfono:* ${data.phone}`)
  lines.push(`📍 *Dirección:* ${data.address}`)
  lines.push(`📧 *Email:* ${data.email}`)
  lines.push("")
  lines.push("🧾 *Detalle:*")

  items.forEach((item) => {
    const comment = item.comment?.trim()
    const commentText = comment ? ` (${comment})` : ""
    lines.push(`- x${item.quantity} ${item.product.name}${commentText}`)
  })

  lines.push("")
  lines.push(`💰 *Total:* $${total}`)

  if (data.paymentMethod === "cash") {
    lines.push("💵 *Pago:* Efectivo")
    if (typeof data.cashGiven === "number") {
      const change = data.cashGiven - total
      lines.push(`🧾 *Paga con:* $${data.cashGiven}`)
      lines.push(`💸 *Cambio:* ${change >= 0 ? `$${change}` : "No alcanza"}`)
    }
  } else {
    lines.push("💳 *Pago:* Mercado Pago")
    lines.push(`🏦 *Alias:* ${MP_ALIAS}`)
  }

  lines.push("")
  lines.push("¡Gracias! 🙌")

  return lines.join("\n")
}

export function makeWhatsappUrl(message: string) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${RESTAURANT_WHATSAPP_PHONE}?text=${encoded}`
}
