import { NextResponse } from "next/server"
import { updateProduct } from "../../../../../lib/products-repo"

type RouteContext = {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params
  const body = (await request.json()) as {
    name?: string
    description?: string
    price?: number
    featuredLabel?: string
    imageAlt?: string
    emoji?: string
    isAvailable?: boolean
  }

  const name = String(body.name ?? "").trim()
  const description = String(body.description ?? "").trim()
  const featuredLabel = String(body.featuredLabel ?? "").trim()
  const imageAlt = String(body.imageAlt ?? "").trim()
  const emoji = String(body.emoji ?? "🍔").trim() || "🍔"
  const price = Number(body.price ?? 0)
  const isAvailable = Boolean(body.isAvailable)

  if (!name || !description || !featuredLabel || !imageAlt || !Number.isFinite(price) || price <= 0) {
    return NextResponse.json(
      { error: "Completa nombre, descripcion, precio, etiqueta e imagen alternativa." },
      { status: 400 }
    )
  }

  const updated = await updateProduct(id, {
    name,
    description,
    price,
    featuredLabel,
    imageAlt,
    emoji,
    isAvailable,
  })

  if (!updated) {
    return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 })
  }

  return NextResponse.json(updated)
}
