import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Star, MapPin, Clock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Destination } from "@/lib/destinations-data"

interface DestinationHeroProps {
  destination: Destination
}

export function DestinationHero({ destination }: DestinationHeroProps) {
  return (
    <section className="relative min-h-[70vh] flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 lg:px-8 pb-12 lg:pb-20">
        {/* Back Button */}
        <Link href="/#destinations" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Back to Destinations</span>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-4 w-4 text-accent" />
              <span className="text-primary-foreground/80 text-sm">{destination.country}, {destination.continent}</span>
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 text-balance">
              {destination.name}
            </h1>
            
            <p className="text-lg text-primary-foreground/80 mb-6 text-pretty">
              {destination.description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="font-semibold text-primary-foreground">{destination.rating}</span>
                </div>
                <span className="text-primary-foreground/60 text-sm">
                  ({destination.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Clock className="h-4 w-4" />
                <span className="text-sm">{destination.duration}</span>
              </div>
              
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">Best: {destination.bestTime}</span>
              </div>
            </div>
          </div>

          {/* Price Card */}
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-6 lg:p-8 shadow-xl">
            <p className="text-sm text-muted-foreground mb-1">Starting from</p>
            <p className="font-serif text-4xl font-bold text-primary mb-4">
              ${destination.price.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground mb-6">per person</p>
            <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Book This Trip
            </Button>
            <p className="text-xs text-center text-muted-foreground mt-3">
              Free cancellation up to 30 days before
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
