import { NextResponse } from "next/server"
import { listOrders } from "../../../../lib/orders-memory"

export async function GET() {
  return NextResponse.json(listOrders())
}
