export type PaymentMethod = "cash" | "mercadopago"

export type OrderItem = {
  product: {
    id: string
    name: string
    price: number
  }
  quantity: number
  comment: string
}

export type Order = {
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
    method: PaymentMethod
    cashGiven?: number
  }
  items: OrderItem[]
  total: number
  status: "new" | "preparing" | "delivered"
}

const orders: Order[] = []

export function createOrder(order: Omit<Order, "id" | "createdAt" | "status">) {
  const id = Date.now().toString()

  const newOrder: Order = {
    ...order,
    id,
    createdAt: new Date().toISOString(),
    status: "new",
  }

  orders.unshift(newOrder)
  return newOrder
}

export function listOrders() {
  return orders
}
