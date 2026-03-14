import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { defaultProducts, type Product } from "./products"

const dataDir = path.join(process.cwd(), "data")
const productsFilePath = path.join(dataDir, "products.json")

async function ensureProductsFile() {
  await mkdir(dataDir, { recursive: true })

  try {
    await readFile(productsFilePath, "utf8")
  } catch {
    await writeFile(
      productsFilePath,
      JSON.stringify(defaultProducts, null, 2),
      "utf8"
    )
  }
}

export async function getProducts() {
  await ensureProductsFile()
  const raw = await readFile(productsFilePath, "utf8")
  const products = JSON.parse(raw) as Product[]
  return products
}

export async function saveProducts(products: Product[]) {
  await ensureProductsFile()
  await writeFile(productsFilePath, JSON.stringify(products, null, 2), "utf8")
}

export async function addProduct(product: Product) {
  const products = await getProducts()
  products.push(product)
  await saveProducts(products)
  return product
}

export async function updateProduct(
  productId: string,
  updates: Partial<Omit<Product, "id">>
) {
  const products = await getProducts()
  const nextProducts = products.map((product) =>
    product.id === productId ? { ...product, ...updates } : product
  )

  const updated = nextProducts.find((product) => product.id === productId)
  if (!updated) {
    return null
  }

  await saveProducts(nextProducts)
  return updated
}

export async function updateProductImage(productId: string, image: string) {
  return updateProduct(productId, { image })
}
