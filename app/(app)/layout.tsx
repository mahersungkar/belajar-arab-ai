import BottomNav from '@/components/BottomNav'
import SpeechNavigationGuard from '@/components/SpeechNavigationGuard'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#050609] sm:p-4">
      <div className="kuba-phone relative flex h-dvh w-full max-w-[410px] flex-col overflow-hidden sm:h-[min(860px,calc(100dvh-2rem))] sm:rounded-[44px] sm:border-[8px] sm:border-[#1c202c] sm:shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
        <SpeechNavigationGuard />
        <main id="main-scroll" className="min-h-0 flex-1 overflow-y-auto overscroll-contain pb-[calc(7rem+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  )
}
