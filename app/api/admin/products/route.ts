import { NextResponse } from "next/server"
import { addProduct, getProducts } from "../../../../lib/products-repo"
import { saveUploadedProductImage } from "../../../../lib/uploads"
import type { Product } from "../../../../lib/products"

export async function GET() {
  const products = await getProducts()
  return NextResponse.json(products)
}

export async function POST(request: Request) {
  const formData = await request.formData()

  const name = String(formData.get("name") ?? "").trim()
  const description = String(formData.get("description") ?? "").trim()
  const featuredLabel = String(formData.get("featuredLabel") ?? "").trim()
  const imageAlt = String(formData.get("imageAlt") ?? "").trim()
  const emoji = String(formData.get("emoji") ?? "🍔").trim() || "🍔"
  const price = Number(formData.get("price") ?? 0)
  const isAvailable = String(formData.get("isAvailable") ?? "true") === "true"
  const imageFile = formData.get("image")

  if (!name || !description || !featuredLabel || !imageAlt || !Number.isFinite(price) || price <= 0) {
    return NextResponse.json(
      { error: "Completa nombre, descripcion, precio, etiqueta e imagen alternativa." },
      { status: 400 }
    )
  }

  let image = "/products/smashing-burger.svg"
  if (imageFile instanceof File && imageFile.size > 0) {
    image = await saveUploadedProductImage(imageFile, name)
  }

  const product: Product = {
    id: crypto.randomUUID(),
    name,
    description,
    price,
    image,
    imageAlt,
    emoji,
    featuredLabel,
    isAvailable,
  }

  await addProduct(product)
  return NextResponse.json(product, { status: 201 })
}
