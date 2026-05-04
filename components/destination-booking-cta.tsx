import { Phone, Mail, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Destination } from "@/lib/destinations-data"

interface DestinationBookingCtaProps {
  destination: Destination
}

export function DestinationBookingCta({ destination }: DestinationBookingCtaProps) {
  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Ready to Explore {destination.name}?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto text-pretty">
            Book your dream trip today and create memories that will last a lifetime. 
            Our travel experts are here to help you every step of the way.
          </p>

          {/* Price Reminder */}
          <div className="bg-primary-foreground/10 rounded-2xl p-6 mb-8 inline-block">
            <p className="text-sm text-primary-foreground/70 mb-1">{destination.duration}</p>
            <p className="font-serif text-4xl font-bold">
              ${destination.price.toLocaleString()}
              <span className="text-lg font-normal text-primary-foreground/70"> /person</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
            >
              Book Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 w-full sm:w-auto"
            >
              Request Custom Quote
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-accent" />
              <span>Free Cancellation</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-accent" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-accent" />
              <span>Instant Confirmation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
