import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { findUserById, type Role, type User } from './store'

function secret() {
  const value = process.env.SESSION_SECRET
  if (value) return value
  if (process.env.NODE_ENV === 'production') throw new Error('SESSION_SECRET belum diatur')
  return 'dev-secret-hanya-lokal'
}
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('hex')

export const makeToken = (uid: string) => `${uid}.${sign(uid)}`

export async function getUser(): Promise<User | null> {
  const token = (await cookies()).get('session')?.value
  if (!token) return null
  const i = token.lastIndexOf('.')
  const uid = token.slice(0, i), sig = token.slice(i + 1)
  const expected = sign(uid)
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null
  return findUserById(uid)
}

export async function requireRole(...roles: Role[]): Promise<User> {
  const user = await getUser()
  if (!user) redirect('/masuk')
  if (!roles.includes(user.role)) redirect('/')
  return user
}
