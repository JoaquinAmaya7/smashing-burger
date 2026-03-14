import { NextResponse } from "next/server"
import { createOrder, type PaymentMethod } from "../../../lib/orders-memory"

type RequestBody = {
  customer?: {
    firstName?: string
    lastName?: string
    phone?: string
    email?: string
    address?: string
  }
  items?: Array<{
    quantity?: number
    comment?: string
    product?: {
      id?: string
      name?: string
      price?: number
    }
  }>
  paymentMethod?: PaymentMethod
  cashGiven?: number
}

export async function POST(request: Request) {
  const body = (await request.json()) as RequestBody
  const { customer, items, paymentMethod, cashGiven } = body

  if (
    !customer?.firstName?.trim() ||
    !customer?.lastName?.trim() ||
    !customer?.phone?.trim() ||
    !customer?.email?.trim() ||
    !customer?.address?.trim()
  ) {
    return NextResponse.json(
      { error: "Datos de cliente incompletos." },
      { status: 400 }
    )
  }

  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Carrito vacío." }, { status: 400 })
  }

  if (paymentMethod !== "cash" && paymentMethod !== "mercadopago") {
    return NextResponse.json(
      { error: "Método de pago inválido." },
      { status: 400 }
    )
  }

  const hasInvalidItems = items.some((item) => {
    return (
      !item?.product?.id ||
      !item?.product?.name ||
      !Number.isFinite(Number(item?.product?.price)) ||
      !Number.isFinite(Number(item?.quantity)) ||
      Number(item.quantity) <= 0
    )
  })

  if (hasInvalidItems) {
    return NextResponse.json(
      { error: "Hay productos inválidos en el pedido." },
      { status: 400 }
    )
  }

  const total = items.reduce((accumulator, item) => {
    return accumulator + Number(item.product?.price) * Number(item.quantity)
  }, 0)

  const order = createOrder({
    customer: {
      firstName: customer.firstName.trim(),
      lastName: customer.lastName.trim(),
      phone: customer.phone.trim(),
      email: customer.email.trim(),
      address: customer.address.trim(),
    },
    items: items.map((item) => ({
      product: {
        id: item.product!.id!,
        name: item.product!.name!,
        price: Number(item.product!.price),
      },
      quantity: Number(item.quantity),
      comment: item.comment?.trim() ?? "",
    })),
    total,
    payment: {
      method: paymentMethod,
      cashGiven: paymentMethod === "cash" ? cashGiven : undefined,
    },
  })

  return NextResponse.json({
    orderId: order.id,
    total: order.total,
  })
}
