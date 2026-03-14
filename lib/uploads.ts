import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

function sanitizeName(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function extFromFileName(fileName: string) {
  const ext = path.extname(fileName).toLowerCase()
  return ext || ".jpg"
}

export async function saveUploadedProductImage(file: File, nameHint: string) {
  const uploadDir = path.join(process.cwd(), "public", "uploads", "products")
  await mkdir(uploadDir, { recursive: true })

  const fileName = `${Date.now()}-${sanitizeName(nameHint)}${extFromFileName(file.name)}`
  const absolutePath = path.join(uploadDir, fileName)
  const bytes = await file.arrayBuffer()

  await writeFile(absolutePath, Buffer.from(bytes))

  return `/uploads/products/${fileName}`
}
