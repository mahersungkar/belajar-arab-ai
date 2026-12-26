'use server'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { addUser, findUserByEmail, findUserById, hashPassword, removeUser, updateUser, verifyPassword, type Role } from '@/lib/store'
import { getUser, makeToken } from '@/lib/session'

async function startSession(uid: string) {
  ;(await cookies()).set('session', makeToken(uid), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 14,
  })
}

const home = (role: Role) => (role === 'admin' ? '/admin' : role === 'pengajar' ? '/pengajar' : '/')

export async function login(_: string | null, fd: FormData) {
  const email = String(fd.get('email') ?? '').trim().toLowerCase()
  const user = await findUserByEmail(email)
  if (!user || !verifyPassword(String(fd.get('password') ?? ''), user.hash)) {
    return 'Email atau password salah.'
  }
  await startSession(user.id)
  redirect(home(user.role))
}

export async function loginQuickAdmin(_: string | null) {
  if (process.env.NODE_ENV === 'production') return 'Login cepat hanya tersedia saat pengembangan lokal.'
  const admin = await findUserById('u_admin')
  if (!admin || !verifyPassword('admin12345', admin.hash)) {
    return 'Password admin sudah dikustomisasi. Silakan login manual dengan email & password admin.'
  }
  await startSession(admin.id)
  redirect('/admin')
}

export async function register(_: string | null, fd: FormData) {
  const name = String(fd.get('name') ?? '').trim()
  const email = String(fd.get('email') ?? '').trim().toLowerCase()
  const pw = String(fd.get('password') ?? '')
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return 'Nama dan email wajib diisi dengan benar.'
  if (pw.length < 8) return 'Password minimal 8 karakter.'
  const user = {
    id: 'u_' + randomUUID(),
    name,
    email,
    role: 'siswa' as Role,
    hash: hashPassword(pw),
    xp: 0,
    createdAt: new Date().toISOString(),
  }
  if (!(await addUser(user))) return 'Email sudah terdaftar.'
  await startSession(user.id)
  redirect('/')
}

export async function logout() {
  ;(await cookies()).delete('session')
  redirect('/masuk')
}

export async function setRole(fd: FormData) {
  const me = await getUser()
  if (me?.role !== 'admin') throw new Error('Hanya admin')
  const id = String(fd.get('id'))
  const role = String(fd.get('role')) as Role
  if (!['pengajar', 'siswa'].includes(role)) throw new Error('Role tidak valid')
  const target = await findUserById(id)
  if (!target || target.role === 'admin') return
  target.role = role
  await updateUser(target)
  revalidatePath('/admin')
}

export async function createUserByAdmin(fd: FormData) {
  const me = await getUser()
  if (me?.role !== 'admin') throw new Error('Hanya admin')
  const name = String(fd.get('name') ?? '').trim()
  const email = String(fd.get('email') ?? '').trim().toLowerCase()
  const pw = String(fd.get('password') ?? '')
  const role = String(fd.get('role') ?? 'siswa') as Role
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || pw.length < 8) redirect('/admin?status=tidak-valid')
  if (!['pengajar', 'siswa'].includes(role)) redirect('/admin?status=tidak-valid')
  const added = await addUser({
    id: 'u_' + randomUUID(),
    name,
    email,
    role,
    hash: hashPassword(pw),
    xp: 0,
    createdAt: new Date().toISOString(),
  })
  if (!added) redirect('/admin?status=email-terpakai')
  revalidatePath('/admin')
  revalidatePath('/pengajar')
  redirect('/admin?status=ditambahkan')
}

export async function deleteUser(fd: FormData) {
  const me = await getUser()
  if (me?.role !== 'admin') throw new Error('Hanya admin')
  const id = String(fd.get('id'))
  const target = await findUserById(id)
  if (!target || target.role === 'admin') return
  await removeUser(id)
  revalidatePath('/admin')
  revalidatePath('/pengajar')
  redirect('/admin?status=dihapus')
}
