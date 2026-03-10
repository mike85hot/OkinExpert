import { Hono } from 'hono'
import { hashPassword, verifyPassword, generateToken, getAuthUser } from '../auth'

type Bindings = { DB: D1Database }
const auth = new Hono<{ Bindings: Bindings }>()

// ─── SIGNUP ───────────────────────────────────────────────────
auth.post('/signup', async (c) => {
  try {
    const { name, email, password, phone, country, language } = await c.req.json()
    if (!name || !email || !password)
      return c.json({ error: 'Name, email and password are required' }, 400)
    if (password.length < 6)
      return c.json({ error: 'Password must be at least 6 characters' }, 400)

    const existing = await c.env.DB
      .prepare('SELECT id FROM users WHERE email = ?')
      .bind(email.toLowerCase().trim())
      .first()
    if (existing)
      return c.json({ error: 'An account with this email already exists' }, 409)

    const passwordHash = await hashPassword(password)
    const result = await c.env.DB
      .prepare(`INSERT INTO users (name, email, password_hash, phone, country, language)
                VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(name.trim(), email.toLowerCase().trim(), passwordHash,
            phone || null, country || 'Nigeria', language || 'en')
      .run()

    const userId = result.meta.last_row_id as number
    const token = generateToken(userId, email)

    return c.json({
      success: true,
      token,
      user: { id: userId, name: name.trim(), email: email.toLowerCase().trim(), language: language || 'en' }
    })
  } catch (e: any) {
    return c.json({ error: 'Signup failed: ' + e.message }, 500)
  }
})

// ─── LOGIN ────────────────────────────────────────────────────
auth.post('/login', async (c) => {
  try {
    const { email, password } = await c.req.json()
    if (!email || !password)
      return c.json({ error: 'Email and password are required' }, 400)

    const user = await c.env.DB
      .prepare('SELECT id, name, email, password_hash, language FROM users WHERE email = ? AND is_active = 1')
      .bind(email.toLowerCase().trim())
      .first() as any

    if (!user)
      return c.json({ error: 'No account found with this email' }, 401)

    const valid = await verifyPassword(password, user.password_hash)
    if (!valid)
      return c.json({ error: 'Incorrect password' }, 401)

    await c.env.DB
      .prepare('UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?')
      .bind(user.id).run()

    const token = generateToken(user.id, user.email)

    return c.json({
      success: true,
      token,
      user: { id: user.id, name: user.name, email: user.email, language: user.language }
    })
  } catch (e: any) {
    return c.json({ error: 'Login failed: ' + e.message }, 500)
  }
})

// ─── GET PROFILE ──────────────────────────────────────────────
auth.get('/me', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)
  return c.json({ user })
})

// ─── UPDATE PROFILE ───────────────────────────────────────────
auth.put('/me', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)
  const { name, phone, country, language } = await c.req.json()
  await c.env.DB
    .prepare('UPDATE users SET name = ?, phone = ?, country = ?, language = ? WHERE id = ?')
    .bind(name || user.name, phone || null, country || 'Nigeria', language || 'en', user.id)
    .run()
  return c.json({ success: true })
})

export default auth
