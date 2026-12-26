import { env } from 'cloudflare:workers'
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import type { SavedSession } from './arabic/types'
import { computeNextStreak } from './arabic/storage'

export type Role = 'admin' | 'pengajar' | 'siswa'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  hash: string
  xp: number
  createdAt: string
  streak?: number
  lastPracticeDate?: string | null
  totalSpeakingSeconds?: number
  sessions?: SavedSession[]
}

// Akun disimpan di D1 (lokal saat `npm run dev`, database Cloudflare saat online).
const isProduction = process.env.NODE_ENV === 'production'

export function hashPassword(pw: string) {
  const salt = randomBytes(16).toString('hex')
  return `${salt}:${scryptSync(pw, salt, 64).toString('hex')}`
}

export function verifyPassword(pw: string, stored: string) {
  const [salt, key] = stored.split(':')
  const a = Buffer.from(key, 'hex')
  const b = scryptSync(pw, salt, 64)
  return a.length === b.length && timingSafeEqual(a, b)
}

function account(id: string, name: string, email: string, role: Role, password: string): User {
  return {
    id, name, email, role, hash: hashPassword(password),
    xp: 0, streak: 0, lastPracticeDate: null, totalSpeakingSeconds: 0, sessions: [],
    createdAt: new Date().toISOString(),
  }
}

// Akun demo berpassword bawaan hanya ada saat pengembangan lokal.
// Di produksi hanya admin yang dibuat, dan hanya jika secret ADMIN_PASSWORD diisi.
function seed(): User[] {
  const adminPassword = process.env.ADMIN_PASSWORD ?? (isProduction ? undefined : 'admin12345')
  const users: User[] = []
  if (adminPassword) users.push(account('u_admin', 'Admin KUBA', 'admin@kursuskuba.local', 'admin', adminPassword))
  if (!isProduction) {
    users.push(account('u_pengajar', 'Ustadz Fikri', 'ustadz@kursuskuba.local', 'pengajar', 'pengajar12345'))
    users.push(account('u_siswa', 'Siswa Demo', 'maher@kursuskuba.local', 'siswa', 'siswa12345'))
  }
  return users
}

let ready: Promise<void> | null = null

async function setup() {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, data TEXT NOT NULL)').run()
  if (await env.DB.prepare("SELECT 1 AS ok FROM users WHERE id = 'u_admin'").first()) return
  for (const user of seed()) await insert(user)
}

async function db() {
  ready ??= setup().catch((error) => {
    ready = null
    throw error
  })
  await ready
  return env.DB
}

async function insert(user: User): Promise<boolean> {
  const result = await env.DB.prepare('INSERT OR IGNORE INTO users (id, email, data) VALUES (?, ?, ?)')
    .bind(user.id, user.email, JSON.stringify(user))
    .run()
  return result.meta.changes > 0
}

async function findOne(column: 'id' | 'email', value: string): Promise<User | null> {
  const row = await (await db()).prepare(`SELECT data FROM users WHERE ${column} = ?`).bind(value).first<{ data: string }>()
  return row ? (JSON.parse(row.data) as User) : null
}

export const findUserById = (id: string) => findOne('id', id)
export const findUserByEmail = (email: string) => findOne('email', email)

export async function readUsers(): Promise<User[]> {
  const { results } = await (await db()).prepare('SELECT data FROM users ORDER BY rowid').all<{ data: string }>()
  return results.map((row) => JSON.parse(row.data) as User)
}

/** false jika email sudah terpakai. */
export async function addUser(user: User): Promise<boolean> {
  await db()
  return insert(user)
}

export async function updateUser(user: User): Promise<void> {
  await (await db()).prepare('UPDATE users SET data = ? WHERE id = ?').bind(JSON.stringify(user), user.id).run()
}

export async function removeUser(id: string): Promise<void> {
  await (await db()).prepare('DELETE FROM users WHERE id = ?').bind(id).run()
}

function getTodayIsoDate(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export async function appendUserSession(userId: string, session: SavedSession): Promise<User | null> {
  const target = await findUserById(userId)
  if (!target) return null

  const existing = Array.isArray(target.sessions) ? target.sessions : []
  if (existing.some((item) => item.id === session.id)) return target

  target.xp = (target.xp ?? 0) + session.xpEarned
  target.streak = computeNextStreak(target.streak ?? 0, target.lastPracticeDate ?? null)
  target.lastPracticeDate = getTodayIsoDate()
  target.totalSpeakingSeconds = (target.totalSpeakingSeconds ?? 0) + session.durationSeconds
  target.sessions = [session, ...existing].slice(0, 30)

  await updateUser(target)
  return target
}
