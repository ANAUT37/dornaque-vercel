"use client"

import { ArrowRight, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const featuredDestinations = [
  { name: "Santorini", country: "Greece" },
  { name: "Bali", country: "Indonesia" },
  { name: "Kyoto", country: "Japan" },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 lg:pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2000&auto=format&fit=crop"
          alt="Beautiful tropical beach destination"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <p className="text-sm lg:text-base font-medium text-primary-foreground/80 mb-4 tracking-widest uppercase">
              Your Journey Begins Here
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6 text-balance">
              Discover the World&apos;s Most Beautiful Places
            </h1>
            <p className="text-lg lg:text-xl text-primary-foreground/90 mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
              Curated travel experiences that transform ordinary trips into extraordinary adventures. Let us guide you to destinations you&apos;ve only dreamed of.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                Explore Destinations
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                Plan Your Trip
              </Button>
            </div>

            {/* Featured Destinations */}
            <div className="mt-12 flex flex-wrap gap-4 justify-center lg:justify-start">
              <span className="text-sm text-primary-foreground/70">Popular:</span>
              {featuredDestinations.map((dest) => (
                <span 
                  key={dest.name}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-foreground/10 backdrop-blur-sm text-sm text-primary-foreground"
                >
                  <MapPin className="h-3 w-3" />
                  {dest.name}
                </span>
              ))}
            </div>
          </div>

          {/* Stats Card */}
          <div className="hidden lg:block">
            <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-md ml-auto">
              <h3 className="font-serif text-2xl font-semibold text-card-foreground mb-6">
                Why Travel With Us?
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-4xl font-bold text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Destinations</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary">15K+</p>
                  <p className="text-sm text-muted-foreground">Happy Travelers</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary">98%</p>
                  <p className="text-sm text-muted-foreground">Satisfaction</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-primary">24/7</p>
                  <p className="text-sm text-muted-foreground">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
