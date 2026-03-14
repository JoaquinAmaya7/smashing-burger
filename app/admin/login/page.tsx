import LoginForm from "./login-form"

type AdminLoginPageProps = {
  searchParams: Promise<{
    next?: string
  }>
}

export default async function AdminLoginPage({
  searchParams,
}: AdminLoginPageProps) {
  const params = await searchParams
  const nextPath = params.next || "/admin/pedidos"

  return (
    <main className="app-shell">
      <section className="mx-auto max-w-md brand-card rounded-[32px] p-6 md:p-8">
        <p className="badge">Acceso restringido</p>
        <h1 className="section-title mt-4">Ingreso admin</h1>
        <p className="mt-3 text-sm text-black/65">
          El panel administrativo ahora requiere usuario y contrasena.
        </p>

        <LoginForm nextPath={nextPath} />
      </section>
    </main>
  )
}
