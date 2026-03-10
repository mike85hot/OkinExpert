// Auth utilities — password hashing + JWT (Web Crypto API, Cloudflare-compatible)

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + 'okinexpert_salt_2025')
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const computed = await hashPassword(password)
  return computed === hash
}

export function generateToken(userId: number, email: string): string {
  const payload = {
    userId,
    email,
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  }
  return btoa(JSON.stringify(payload))
}

export function verifyToken(token: string): { userId: number; email: string; exp: number } | null {
  try {
    const payload = JSON.parse(atob(token))
    if (payload.exp < Date.now()) return null
    return payload
  } catch {
    return null
  }
}

export async function getAuthUser(
  authHeader: string | undefined,
  db: D1Database
): Promise<{ id: number; email: string; name: string; language: string } | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null
  const token = authHeader.replace('Bearer ', '')
  const payload = verifyToken(token)
  if (!payload) return null

  try {
    const user = await db
      .prepare('SELECT id, email, name, language FROM users WHERE id = ? AND is_active = 1')
      .bind(payload.userId)
      .first() as any
    return user || null
  } catch {
    return null
  }
}
