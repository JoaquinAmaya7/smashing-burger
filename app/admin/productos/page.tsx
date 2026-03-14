"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { ProductImage } from "../../components/product-image"
import { formatCurrency } from "../../../lib/format"
import type { Product } from "../../../lib/products"

type ProductFormState = {
  name: string
  description: string
  price: string
  featuredLabel: string
  imageAlt: string
  emoji: string
  isAvailable: boolean
}

const emptyForm: ProductFormState = {
  name: "",
  description: "",
  price: "",
  featuredLabel: "",
  imageAlt: "",
  emoji: "🍔",
  isAvailable: true,
}

function toEditableForm(product: Product): ProductFormState {
  return {
    name: product.name,
    description: product.description,
    price: String(product.price),
    featuredLabel: product.featuredLabel,
    imageAlt: product.imageAlt,
    emoji: product.emoji,
    isAvailable: product.isAvailable,
  }
}

export default function AdminProductosPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [uploadingId, setUploadingId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [savingEditId, setSavingEditId] = useState<string | null>(null)
  const [form, setForm] = useState<ProductFormState>(emptyForm)
  const [editForm, setEditForm] = useState<ProductFormState | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [error, setError] = useState("")
  const [editError, setEditError] = useState("")

  async function loadProducts() {
    setLoading(true)
    try {
      const response = await fetch("/api/admin/products")
      const data = (await response.json()) as Product[]
      setProducts(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadProducts()
  }, [])

  async function handleCreateProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setIsSaving(true)

    try {
      const body = new FormData()
      body.set("name", form.name)
      body.set("description", form.description)
      body.set("price", form.price)
      body.set("featuredLabel", form.featuredLabel)
      body.set("imageAlt", form.imageAlt)
      body.set("emoji", form.emoji)
      body.set("isAvailable", String(form.isAvailable))

      if (imageFile) {
        body.set("image", imageFile)
      }

      const response = await fetch("/api/admin/products", {
        method: "POST",
        body,
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data?.error ?? "No se pudo crear el producto.")
        return
      }

      setForm(emptyForm)
      setImageFile(null)
      await loadProducts()
    } catch {
      setError("No se pudo crear el producto.")
    } finally {
      setIsSaving(false)
    }
  }

  async function handleImageChange(productId: string, file: File | null) {
    if (!file) return

    setUploadingId(productId)
    try {
      const body = new FormData()
      body.set("image", file)

      const response = await fetch(`/api/admin/products/${productId}/image`, {
        method: "PATCH",
        body,
      })

      if (!response.ok) {
        return
      }

      await loadProducts()
    } finally {
      setUploadingId(null)
    }
  }

  function startEdit(product: Product) {
    setEditingId(product.id)
    setEditForm(toEditableForm(product))
    setEditError("")
  }

  function cancelEdit() {
    setEditingId(null)
    setEditForm(null)
    setEditError("")
  }

  async function saveEdit(productId: string) {
    if (!editForm) return

    setEditError("")
    setSavingEditId(productId)

    try {
      const response = await fetch(`/api/admin/products/${productId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editForm.name,
          description: editForm.description,
          price: Number(editForm.price),
          featuredLabel: editForm.featuredLabel,
          imageAlt: editForm.imageAlt,
          emoji: editForm.emoji,
          isAvailable: editForm.isAvailable,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        setEditError(data?.error ?? "No se pudo actualizar el producto.")
        return
      }

      setEditingId(null)
      setEditForm(null)
      await loadProducts()
    } catch {
      setEditError("No se pudo actualizar el producto.")
    } finally {
      setSavingEditId(null)
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" })
    window.location.href = "/admin/login"
  }

  return (
    <main className="app-shell">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <p className="badge">Vista admin</p>
          <h1 className="section-title mt-3">Productos y fotos</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link className="btn-secondary" href="/admin/pedidos">
            Ver pedidos
          </Link>
          <button className="btn-secondary" onClick={logout}>
            Cerrar sesion
          </button>
        </div>
      </div>

      <section className="brand-card rounded-[30px] p-5 md:p-6">
        <p className="badge">Alta dinamica</p>
        <h2 className="brand-title mt-3 text-3xl">Agregar producto nuevo</h2>

        <form onSubmit={handleCreateProduct} className="mt-5 grid gap-4 md:grid-cols-2">
          <div>
            <label className="field-label mb-2 block">Nombre</label>
            <input
              className="input"
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
            />
          </div>
          <div>
            <label className="field-label mb-2 block">Precio</label>
            <input
              type="number"
              className="input"
              value={form.price}
              onChange={(event) => setForm({ ...form, price: event.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="field-label mb-2 block">Descripcion</label>
            <textarea
              className="input min-h-28"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </div>
          <div>
            <label className="field-label mb-2 block">Etiqueta</label>
            <input
              className="input"
              value={form.featuredLabel}
              onChange={(event) =>
                setForm({ ...form, featuredLabel: event.target.value })
              }
              placeholder="Nuevo, Best Seller, etc."
            />
          </div>
          <div>
            <label className="field-label mb-2 block">Emoji</label>
            <input
              className="input"
              value={form.emoji}
              onChange={(event) => setForm({ ...form, emoji: event.target.value })}
              placeholder="🍔"
            />
          </div>
          <div className="md:col-span-2">
            <label className="field-label mb-2 block">Texto alternativo de imagen</label>
            <input
              className="input"
              value={form.imageAlt}
              onChange={(event) => setForm({ ...form, imageAlt: event.target.value })}
            />
          </div>
          <div>
            <label className="field-label mb-2 block">Foto del producto</label>
            <input
              type="file"
              accept="image/*"
              className="input"
              onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
            />
          </div>
          <label className="flex items-center gap-3 self-end pb-3">
            <input
              type="checkbox"
              checked={form.isAvailable}
              onChange={(event) =>
                setForm({ ...form, isAvailable: event.target.checked })
              }
            />
            <span className="field-label">Disponible para vender</span>
          </label>

          {error ? (
            <p className="md:col-span-2 text-sm font-bold text-[var(--brand)]">{error}</p>
          ) : null}

          <button
            disabled={isSaving}
            className="btn-primary md:col-span-2 disabled:cursor-wait disabled:bg-black/20 disabled:shadow-none"
          >
            {isSaving ? "Guardando producto..." : "Agregar producto"}
          </button>
        </form>
      </section>

      <section className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="brand-title text-3xl">Catalogo actual</h2>
          {loading ? <p className="text-sm text-black/60">Cargando...</p> : null}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => {
            const isEditing = editingId === product.id && editForm

            return (
              <article key={product.id} className="brand-card rounded-[28px] p-4">
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="aspect-[4/3]"
                />

                <div className="mt-4">
                  {isEditing ? (
                    <div className="space-y-3">
                      <div>
                        <label className="field-label mb-2 block">Nombre</label>
                        <input
                          className="input"
                          value={editForm.name}
                          onChange={(event) =>
                            setEditForm({ ...editForm, name: event.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className="field-label mb-2 block">Descripcion</label>
                        <textarea
                          className="input min-h-24"
                          value={editForm.description}
                          onChange={(event) =>
                            setEditForm({ ...editForm, description: event.target.value })
                          }
                        />
                      </div>
                      <div className="grid gap-3 md:grid-cols-2">
                        <div>
                          <label className="field-label mb-2 block">Precio</label>
                          <input
                            type="number"
                            className="input"
                            value={editForm.price}
                            onChange={(event) =>
                              setEditForm({ ...editForm, price: event.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label className="field-label mb-2 block">Etiqueta</label>
                          <input
                            className="input"
                            value={editForm.featuredLabel}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                featuredLabel: event.target.value,
                              })
                            }
                          />
                        </div>
                        <div>
                          <label className="field-label mb-2 block">Emoji</label>
                          <input
                            className="input"
                            value={editForm.emoji}
                            onChange={(event) =>
                              setEditForm({ ...editForm, emoji: event.target.value })
                            }
                          />
                        </div>
                        <label className="flex items-center gap-3 self-end pb-3">
                          <input
                            type="checkbox"
                            checked={editForm.isAvailable}
                            onChange={(event) =>
                              setEditForm({
                                ...editForm,
                                isAvailable: event.target.checked,
                              })
                            }
                          />
                          <span className="field-label">Disponible</span>
                        </label>
                      </div>
                      <div>
                        <label className="field-label mb-2 block">
                          Texto alternativo
                        </label>
                        <input
                          className="input"
                          value={editForm.imageAlt}
                          onChange={(event) =>
                            setEditForm({ ...editForm, imageAlt: event.target.value })
                          }
                        />
                      </div>

                      {editError ? (
                        <p className="text-sm font-bold text-[var(--brand)]">
                          {editError}
                        </p>
                      ) : null}

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => saveEdit(product.id)}
                          disabled={savingEditId === product.id}
                          className="btn-primary flex-1 disabled:cursor-wait disabled:bg-black/20 disabled:shadow-none"
                        >
                          {savingEditId === product.id ? "Guardando..." : "Guardar cambios"}
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="btn-secondary"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm font-black uppercase tracking-[0.18em] text-black/40">
                        {product.featuredLabel}
                      </p>
                      <h3 className="brand-title mt-2 text-3xl">{product.name}</h3>
                      <p className="mt-3 text-sm text-black/65">{product.description}</p>
                      <p className="money mt-4 text-3xl text-[var(--brand)]">
                        {formatCurrency(product.price)}
                      </p>
                      <div className="mt-3 flex items-center gap-2 text-sm text-black/60">
                        <span>{product.emoji}</span>
                        <span>{product.isAvailable ? "Disponible" : "No disponible"}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 space-y-3 rounded-[22px] bg-[var(--surface-strong)] p-4">
                  <div>
                    <p className="text-sm font-extrabold text-black/75">Cambiar foto</p>
                    <input
                      type="file"
                      accept="image/*"
                      className="input mt-2"
                      onChange={(event) =>
                        handleImageChange(product.id, event.target.files?.[0] ?? null)
                      }
                    />
                  </div>
                  <p className="text-xs text-black/60">
                    {uploadingId === product.id
                      ? "Subiendo imagen..."
                      : `Ruta actual: ${product.image}`}
                  </p>
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={() => startEdit(product)}
                      className="btn-secondary w-full"
                    >
                      Editar producto
                    </button>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
