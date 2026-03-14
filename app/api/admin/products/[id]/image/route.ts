import { NextResponse } from "next/server"
import { updateProductImage } from "../../../../../../lib/products-repo"
import { saveUploadedProductImage } from "../../../../../../lib/uploads"

type RouteContext = {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params
  const formData = await request.formData()
  const imageFile = formData.get("image")

  if (!(imageFile instanceof File) || imageFile.size === 0) {
    return NextResponse.json({ error: "Subi una imagen valida." }, { status: 400 })
  }

  const imagePath = await saveUploadedProductImage(imageFile, id)
  const updated = await updateProductImage(id, imagePath)

  if (!updated) {
    return NextResponse.json({ error: "Producto no encontrado." }, { status: 404 })
  }

  return NextResponse.json(updated)
}
