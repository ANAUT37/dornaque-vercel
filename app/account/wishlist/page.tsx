"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Heart, Star, Trash2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { mockWishlist, formatDate, type WishlistItem } from "@/lib/user-data"
import AccountLayout from "@/components/account-layout"

export default function WishlistPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [wishlist, setWishlist] = useState<WishlistItem[]>(mockWishlist)

  useEffect(() => {
    if (!user && !isLoading) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const removeFromWishlist = (id: string) => {
    setWishlist(wishlist.filter((item) => item.id !== id))
  }

  if (!user) {
    return null
  }

  return (
    <AccountLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Lista de Deseos</h1>
          <p className="text-muted-foreground mt-1">
            Destinos que has guardado para explorar más tarde
          </p>
        </div>

        {/* Wishlist Grid */}
        {wishlist.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((item) => (
              <article
                key={item.id}
                className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.destinationName}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="text-sm font-medium text-card-foreground">{item.rating}</span>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="absolute top-3 left-3 w-8 h-8 bg-card/90 backdrop-blur-sm rounded-full flex items-center justify-center text-destructive hover:bg-destructive hover:text-destructive-foreground transition-colors"
                    aria-label="Eliminar de favoritos"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  {/* Location Overlay */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-serif text-xl font-bold text-primary-foreground">
                      {item.destinationName}
                    </h3>
                    <p className="text-sm text-primary-foreground/80">{item.country}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-primary">
                      Desde ${item.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Guardado el {formatDate(item.addedAt)}
                    </span>
                  </div>
                  <Link href={`/destinations/${item.destinationSlug}`}>
                    <Button className="w-full" size="sm">
                      Ver Destino
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border p-12 text-center">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
              Tu lista de deseos está vacía
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Explora nuestros destinos y guarda los que más te interesen para planificar tu próximo viaje
            </p>
            <Link href="/#destinations">
              <Button size="lg">
                Explorar Destinos
              </Button>
            </Link>
          </div>
        )}

        {/* Tips Section */}
        {wishlist.length > 0 && (
          <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
            <h3 className="font-semibold text-foreground mb-2">
              Consejos para planificar tu viaje
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>Reserva con anticipación para obtener mejores precios</li>
              <li>Consulta la mejor época para visitar cada destino</li>
              <li>Suscríbete a nuestras ofertas para recibir descuentos exclusivos</li>
            </ul>
          </div>
        )}
      </div>
    </AccountLayout>
  )
}
