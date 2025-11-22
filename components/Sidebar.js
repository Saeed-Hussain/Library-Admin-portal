'use client'
import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { signOut } from '@/lib/auth'
import toast from 'react-hot-toast'
import { 
  BookOpen, 
  LayoutDashboard, 
  Library, 
  Users, 
  Settings, 
  LogOut,
  Menu,
  X
} from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Books', href: '/dashboard/books', icon: Library },
    // { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  ]

  async function handleLogout() {
    try {
      const success = await signOut()
      if (success) {
        toast.success('Logged out successfully!')
        router.push('/')
      } else {
        toast.error('Failed to logout')
      }
    } catch (error) {
      console.error('Logout error:', error)
      toast.error('Failed to logout')
    }
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#fe9800] rounded-lg shadow-lg border-2 border-[#002147]"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Menu className="w-6 h-6 text-white" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-white border-r-2 border-[#fe9800]
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b-2 border-[#fe9800]">
            <div className="w-10 h-10 bg-[#fe9800] rounded-lg flex items-center justify-center border-2 border-[#002147] shadow-md">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-[#002147] font-serif">
                Thal University
              </h2>
              <p className="text-xs text-gray-500">
                Library System
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              const Icon = item.icon

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    router.push(item.href)
                    setIsMobileMenuOpen(false)
                  }}
                  className={`
                    flex items-center gap-3 px-4 py-3 w-full rounded-lg transition-all font-bold border-2
                    ${isActive
                      ? 'bg-[#fe9800] text-white border-[#002147] shadow-md'
                      : 'text-[#002147] border-transparent hover:bg-gray-100 hover:border-[#002147]'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              )
            })}
          </nav>

          {/* Logout Button */}
          
        </div>
      </aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </>
  )
}