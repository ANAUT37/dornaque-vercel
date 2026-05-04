"use client"

import { useState } from "react"
import { Compass, Hotel, Plane, Map, Camera, Shield, ChevronDown } from "lucide-react"

const services = [
  {
    id: "flights",
    icon: Plane,
    title: "Flight Bookings",
    description: "Access to exclusive airline partnerships and competitive fares worldwide. We handle everything from domestic hops to international adventures.",
    features: ["Best price guarantee", "Flexible booking options", "24/7 customer support"],
  },
  {
    id: "hotels",
    icon: Hotel,
    title: "Luxury Accommodations",
    description: "From boutique hotels to world-class resorts, we partner with properties that promise unforgettable stays and exceptional service.",
    features: ["Handpicked properties", "Exclusive member rates", "Verified guest reviews"],
  },
  {
    id: "tours",
    icon: Compass,
    title: "Guided Tours",
    description: "Expert-led experiences that bring destinations to life. Our local guides share insider knowledge and hidden gems.",
    features: ["Small group sizes", "Local expert guides", "Customizable itineraries"],
  },
  {
    id: "planning",
    icon: Map,
    title: "Trip Planning",
    description: "Let our travel consultants design your perfect itinerary. We handle every detail so you can focus on making memories.",
    features: ["Personalized itineraries", "Dedicated travel advisor", "Complete trip management"],
  },
  {
    id: "photography",
    icon: Camera,
    title: "Travel Photography",
    description: "Document your journey with professional photography services at select destinations. Capture moments that last a lifetime.",
    features: ["Professional photographers", "Edited photo packages", "Multiple locations"],
  },
  {
    id: "insurance",
    icon: Shield,
    title: "Travel Protection",
    description: "Travel with peace of mind. Our comprehensive insurance options protect you from unexpected situations.",
    features: ["Trip cancellation coverage", "Medical emergency support", "Baggage protection"],
  },
]

export function ServicesSection() {
  const [openService, setOpenService] = useState<string | null>("flights")

  return (
    <section id="services" className="py-20 lg:py-32 bg-secondary">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div className="lg:sticky lg:top-32">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
              Our Services
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Everything You Need for the Perfect Trip
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              From planning to booking to experiencing, we provide comprehensive travel services tailored to your unique preferences and dreams.
            </p>
            
            <div className="hidden lg:grid grid-cols-3 gap-4">
              {services.slice(0, 3).map((service) => {
                const Icon = service.icon
                return (
                  <div 
                    key={service.id}
                    className="flex flex-col items-center p-4 rounded-xl bg-card text-center"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{service.title}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="space-y-4">
            {services.map((service) => {
              const Icon = service.icon
              const isOpen = openService === service.id
              
              return (
                <div
                  key={service.id}
                  className="border border-border rounded-xl overflow-hidden bg-card"
                >
                  <button
                    onClick={() => setOpenService(isOpen ? null : service.id)}
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="font-semibold text-foreground">{service.title}</span>
                    </div>
                    <ChevronDown 
                      className={`h-5 w-5 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-6">
                      <p className="text-muted-foreground mb-4 pl-14">
                        {service.description}
                      </p>
                      <ul className="space-y-2 pl-14">
                        {service.features.map((feature, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm text-foreground">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
