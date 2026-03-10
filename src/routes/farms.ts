import { Hono } from 'hono'
import { getAuthUser } from '../auth'
import { runIntelligenceScan } from '../intelligence'

type Bindings = { DB: D1Database }
const farms = new Hono<{ Bindings: Bindings }>()

// ─── LIST USER FARMS ─────────────────────────────────────────
farms.get('/', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const result = await c.env.DB
    .prepare(`SELECT f.*, 
      (SELECT COUNT(*) FROM farm_scans WHERE farm_id = f.id) as total_scans,
      (SELECT COUNT(*) FROM alerts WHERE farm_id = f.id AND is_read = 0) as unread_alerts
      FROM farms f WHERE f.user_id = ? ORDER BY f.created_at DESC`)
    .bind(user.id).all()

  return c.json({ farms: result.results })
})

// ─── CREATE FARM ─────────────────────────────────────────────
farms.post('/', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const { name, lat, lng, hectares, primary_crop, scan_interval_hours } = await c.req.json()
  if (!name || !lat || !lng) return c.json({ error: 'Name, lat and lng are required' }, 400)

  const result = await c.env.DB
    .prepare(`INSERT INTO farms (user_id, name, lat, lng, hectares, primary_crop, scan_interval_hours)
              VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(user.id, name, parseFloat(lat), parseFloat(lng),
          parseFloat(hectares) || 1.0, primary_crop || null,
          parseInt(scan_interval_hours) || 24)
    .run()

  const farmId = result.meta.last_row_id as number

  // Run initial scan immediately
  try {
    await runIntelligenceScan(c.env.DB, farmId, user.id, parseFloat(lat), parseFloat(lng), primary_crop || 'Unknown', parseFloat(hectares) || 1.0)
  } catch (e) { /* non-blocking */ }

  const farm = await c.env.DB
    .prepare('SELECT * FROM farms WHERE id = ?').bind(farmId).first()
  return c.json({ success: true, farm })
})

// ─── GET SINGLE FARM ─────────────────────────────────────────
farms.get('/:id', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const farm = await c.env.DB
    .prepare('SELECT * FROM farms WHERE id = ? AND user_id = ?')
    .bind(parseInt(c.req.param('id')), user.id).first()
  if (!farm) return c.json({ error: 'Farm not found' }, 404)

  return c.json({ farm })
})

// ─── UPDATE FARM ─────────────────────────────────────────────
farms.put('/:id', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const { name, hectares, primary_crop, scan_interval_hours, auto_scan } = await c.req.json()
  await c.env.DB
    .prepare(`UPDATE farms SET name=?, hectares=?, primary_crop=?, scan_interval_hours=?, auto_scan=? WHERE id=? AND user_id=?`)
    .bind(name, parseFloat(hectares)||1.0, primary_crop||null, parseInt(scan_interval_hours)||24, auto_scan?1:0, parseInt(c.req.param('id')), user.id)
    .run()

  return c.json({ success: true })
})

// ─── DELETE FARM ─────────────────────────────────────────────
farms.delete('/:id', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  await c.env.DB
    .prepare('DELETE FROM farms WHERE id = ? AND user_id = ?')
    .bind(parseInt(c.req.param('id')), user.id).run()
  return c.json({ success: true })
})

// ─── GET FARM SCAN HISTORY ────────────────────────────────────
farms.get('/:id/scans', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const scans = await c.env.DB
    .prepare(`SELECT * FROM farm_scans WHERE farm_id = ? AND user_id = ? ORDER BY scanned_at DESC LIMIT 30`)
    .bind(parseInt(c.req.param('id')), user.id).all()

  return c.json({ scans: scans.results })
})

// ─── TRIGGER MANUAL SCAN ─────────────────────────────────────
farms.post('/:id/scan', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const farm = await c.env.DB
    .prepare('SELECT * FROM farms WHERE id = ? AND user_id = ?')
    .bind(parseInt(c.req.param('id')), user.id).first() as any
  if (!farm) return c.json({ error: 'Farm not found' }, 404)

  const scan = await runIntelligenceScan(
    c.env.DB, farm.id, user.id,
    farm.lat, farm.lng,
    farm.primary_crop || 'Unknown',
    farm.hectares || 1.0
  )
  return c.json({ success: true, scan })
})

// ─── GET FARM ALERTS ─────────────────────────────────────────
farms.get('/:id/alerts', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const alerts = await c.env.DB
    .prepare(`SELECT * FROM alerts WHERE farm_id = ? AND user_id = ? ORDER BY created_at DESC LIMIT 50`)
    .bind(parseInt(c.req.param('id')), user.id).all()

  return c.json({ alerts: alerts.results })
})

// ─── GET ALL ALERTS (all farms) ───────────────────────────────
farms.get('/alerts/all', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  const alerts = await c.env.DB
    .prepare(`SELECT a.*, f.name as farm_name FROM alerts a 
              JOIN farms f ON f.id = a.farm_id
              WHERE a.user_id = ? ORDER BY a.created_at DESC LIMIT 100`)
    .bind(user.id).all()

  return c.json({ alerts: alerts.results })
})

// ─── MARK ALERT READ ─────────────────────────────────────────
farms.put('/alerts/:alertId/read', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  await c.env.DB
    .prepare('UPDATE alerts SET is_read = 1 WHERE id = ? AND user_id = ?')
    .bind(parseInt(c.req.param('alertId')), user.id).run()
  return c.json({ success: true })
})

// ─── MARK ALL ALERTS READ ────────────────────────────────────
farms.put('/alerts/read-all', async (c) => {
  const user = await getAuthUser(c.req.header('Authorization'), c.env.DB)
  if (!user) return c.json({ error: 'Unauthorized' }, 401)

  await c.env.DB
    .prepare('UPDATE alerts SET is_read = 1 WHERE user_id = ?')
    .bind(user.id).run()
  return c.json({ success: true })
})

export default farms
