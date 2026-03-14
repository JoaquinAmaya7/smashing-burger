export const ADMIN_SESSION_COOKIE = "sb_admin_session"

const defaultUsername = "admin"
const defaultPassword = "smashing123"

export function getAdminCredentials() {
  return {
    username: process.env.ADMIN_USERNAME ?? defaultUsername,
    password: process.env.ADMIN_PASSWORD ?? defaultPassword,
  }
}

export function isValidAdminUser(username: string, password: string) {
  const credentials = getAdminCredentials()
  return (
    username === credentials.username &&
    password === credentials.password
  )
}
