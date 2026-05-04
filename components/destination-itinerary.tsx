"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import type { Destination } from "@/lib/destinations-data"

interface DestinationItineraryProps {
  destination: Destination
}

export function DestinationItinerary({ destination }: DestinationItineraryProps) {
  const [openDay, setOpenDay] = useState<number | null>(1)

  const toggleDay = (day: number) => {
    setOpenDay(openDay === day ? null : day)
  }

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
              Day by Day
            </p>
            <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Your Itinerary
            </h2>
            <p className="text-muted-foreground">
              A carefully crafted journey through {destination.name}
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

            {/* Days */}
            <div className="space-y-4">
              {destination.itinerary.map((item) => (
                <div key={item.day} className="relative">
                  {/* Day Marker */}
                  <div className="hidden md:flex absolute left-0 w-12 h-12 rounded-full bg-primary text-primary-foreground items-center justify-center font-bold text-sm z-10">
                    {item.day}
                  </div>

                  {/* Card */}
                  <div className="md:ml-20">
                    <button
                      onClick={() => toggleDay(item.day)}
                      className="w-full bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow text-left"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span className="md:hidden flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                            {item.day}
                          </span>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1">Day {item.day}</p>
                            <h3 className="font-serif text-lg font-semibold text-foreground">
                              {item.title}
                            </h3>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-5 w-5 text-muted-foreground transition-transform ${
                            openDay === item.day ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      {/* Expandable Content */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          openDay === item.day ? "max-h-40 mt-4" : "max-h-0"
                        }`}
                      >
                        <p className="text-muted-foreground leading-relaxed pl-0 md:pl-0">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
