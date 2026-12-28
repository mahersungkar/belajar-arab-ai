'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, GraduationCap, MessageSquare, Phone, UserRound } from 'lucide-react'

const TABS = [
  { href: '/', label: 'Belajar', icon: BookOpen },
  { href: '/latihan', label: 'Latihan', icon: MessageSquare },
  { href: '/ujian', label: 'TOAFL', icon: GraduationCap },
  { href: '/tutor', label: 'Panggilan', icon: Phone },
  { href: '/profil', label: 'Profil', icon: UserRound },
]

export default function BottomNav() {
  const path = usePathname()

  return (
    <nav
      aria-label="Navigasi utama"
      className="absolute inset-x-3.5 bottom-[calc(env(safe-area-inset-bottom)+0.85rem)] z-30 flex items-center justify-between gap-1 rounded-[28px] border border-white/10 bg-[#14161e]/90 px-2 py-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.72)] backdrop-blur-2xl"
    >
      {TABS.map(({ href, label, icon: Icon }) => {
        const active = href === '/' ? path === '/' : path.startsWith(href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[22px] min-h-[52px] py-2 transition-all duration-200 ${
              active
                ? 'bg-white/[0.11] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                : 'text-[#7e8596] hover:bg-white/[0.04] hover:text-white/85'
            }`}
          >
            <Icon size={18} strokeWidth={active ? 2.25 : 1.75} />
            <span className={`truncate text-[11px] ${active ? 'font-bold' : 'font-medium'}`}>
              {label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
