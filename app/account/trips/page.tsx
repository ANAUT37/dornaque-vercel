"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Plane, Calendar, Users, MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"
import { mockTrips, formatDate, getStatusLabel, getStatusColor } from "@/lib/user-data"
import AccountLayout from "@/components/account-layout"

export default function TripsPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!user && !isLoading) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (!user) {
    return null
  }

  const upcomingTrips = mockTrips.filter((trip) => trip.status === "upcoming" || trip.status === "ongoing")
  const pastTrips = mockTrips.filter((trip) => trip.status === "completed" || trip.status === "cancelled")

  return (
    <AccountLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="font-serif text-2xl font-bold text-foreground">Mis Viajes</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona tus reservas y revisa tu historial de viajes
          </p>
        </div>

        {/* Upcoming Trips */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Plane className="h-5 w-5 text-primary" />
            Próximos Viajes ({upcomingTrips.length})
          </h2>

          {upcomingTrips.length > 0 ? (
            <div className="space-y-4">
              {upcomingTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="relative w-full md:w-48 h-48 md:h-auto flex-shrink-0">
                      <Image
                        src={trip.image}
                        alt={trip.destinationName}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-serif text-xl font-bold text-foreground">
                              {trip.destinationName}
                            </h3>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                              {getStatusLabel(trip.status)}
                            </span>
                          </div>
                          <p className="text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {trip.country}
                          </p>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          #{trip.confirmationCode}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                        <div>
                          <p className="text-xs text-muted-foreground">Fechas</p>
                          <p className="text-sm font-medium text-foreground flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Viajeros</p>
                          <p className="text-sm font-medium text-foreground flex items-center gap-1">
                            <Users className="h-3.5 w-3.5" />
                            {trip.travelers} {trip.travelers === 1 ? "persona" : "personas"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Total</p>
                          <p className="text-sm font-medium text-foreground">
                            ${trip.totalPrice.toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Link href={`/destinations/${trip.destinationSlug}`}>
                          <Button variant="outline" size="sm">
                            Ver Destino
                            <ExternalLink className="h-3.5 w-3.5 ml-1" />
                          </Button>
                        </Link>
                        <Button size="sm">
                          Gestionar Reserva
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-xl border border-border p-8 text-center">
              <Plane className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-foreground mb-2">No tienes viajes programados</h3>
              <p className="text-muted-foreground mb-4">
                Explora nuestros destinos y reserva tu próxima aventura
              </p>
              <Link href="/#destinations">
                <Button>Explorar Destinos</Button>
              </Link>
            </div>
          )}
        </section>

        {/* Past Trips */}
        <section>
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Historial de Viajes ({pastTrips.length})
          </h2>

          {pastTrips.length > 0 ? (
            <div className="space-y-3">
              {pastTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-card rounded-xl border border-border p-4 flex items-center gap-4"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={trip.image}
                      alt={trip.destinationName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground truncate">
                        {trip.destinationName}
                      </h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>
                        {getStatusLabel(trip.status)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                    </p>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="font-medium text-foreground">${trip.totalPrice.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{trip.confirmationCode}</p>
                  </div>
                  <Link href={`/destinations/${trip.destinationSlug}`}>
                    <Button variant="ghost" size="sm">
                      Ver
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              No tienes viajes anteriores
            </p>
          )}
        </section>
      </div>
    </AccountLayout>
  )
}
