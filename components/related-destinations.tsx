import Image from "next/image"
import Link from "next/link"
import { Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Destination } from "@/lib/destinations-data"

interface RelatedDestinationsProps {
  destinations: Destination[]
}

export function RelatedDestinations({ destinations }: RelatedDestinationsProps) {
  if (destinations.length === 0) return null

  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Explore More
          </p>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
            You Might Also Like
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {destinations.map((destination) => (
            <Link
              key={destination.id}
              href={`/destinations/${destination.slug}`}
              className="group"
            >
              <article className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={destination.image}
                    alt={`${destination.name}, ${destination.country}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                    <span className="text-sm font-medium text-card-foreground">{destination.rating}</span>
                  </div>

                  {/* Location */}
                  <div className="absolute bottom-4 left-4">
                    <h3 className="font-serif text-xl font-bold text-primary-foreground">
                      {destination.name}
                    </h3>
                    <p className="text-sm text-primary-foreground/80">{destination.country}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{destination.duration}</p>
                      <p className="font-semibold text-primary">From ${destination.price.toLocaleString()}</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-primary hover:text-primary/80 hover:bg-primary/10 p-0"
                    >
                      View
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
