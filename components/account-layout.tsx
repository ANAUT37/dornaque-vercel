"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { User, Plane, Heart, Settings, LogOut } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import Header from "@/components/header"
import Footer from "@/components/footer"

const sidebarLinks = [
  {
    href: "/account/profile",
    label: "Mi Perfil",
    icon: User,
  },
  {
    href: "/account/trips",
    label: "Mis Viajes",
    icon: Plane,
  },
  {
    href: "/account/wishlist",
    label: "Lista de Deseos",
    icon: Heart,
  },
  {
    href: "/account/settings",
    label: "Configuración",
    icon: Settings,
  },
]

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { logout } = useAuth()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <nav className="bg-card rounded-xl border border-border p-4 sticky top-24">
                <ul className="space-y-1">
                  {sidebarLinks.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                            isActive
                              ? "bg-primary text-primary-foreground"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          <link.icon className="h-5 w-5" />
                          {link.label}
                        </Link>
                      </li>
                    )
                  })}
                  <li className="pt-4 border-t border-border mt-4">
                    <button
                      onClick={logout}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors w-full"
                    >
                      <LogOut className="h-5 w-5" />
                      Cerrar Sesión
                    </button>
                  </li>
                </ul>
              </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {children}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
