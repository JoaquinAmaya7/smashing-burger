"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"

type LoginFormProps = {
  nextPath: string
}

export default function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()
      if (!response.ok) {
        setError(data?.error ?? "No se pudo iniciar sesion.")
        return
      }

      router.push(nextPath)
      router.refresh()
    } catch {
      setError("No se pudo iniciar sesion.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div>
        <label className="field-label mb-2 block">Usuario</label>
        <input
          className="input"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="admin"
        />
      </div>

      <div>
        <label className="field-label mb-2 block">Contrasena</label>
        <input
          type="password"
          className="input"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="********"
        />
      </div>

      {error ? <p className="text-sm font-bold text-[var(--brand)]">{error}</p> : null}

      <button
        disabled={isSubmitting}
        className="btn-primary w-full disabled:cursor-wait disabled:bg-black/20 disabled:shadow-none"
      >
        {isSubmitting ? "Ingresando..." : "Entrar al panel"}
      </button>
    </form>
  )
}
