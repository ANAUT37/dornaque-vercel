import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const experiences = [
  {
    id: 1,
    title: "Adventure & Wildlife",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop",
    description: "Safari tours, jungle treks, and wildlife encounters",
    tours: "45+ Tours",
  },
  {
    id: 2,
    title: "Cultural Immersion",
    image: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=800&auto=format&fit=crop",
    description: "Local traditions, festivals, and authentic experiences",
    tours: "60+ Tours",
  },
  {
    id: 3,
    title: "Beach & Relaxation",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    description: "Pristine beaches, spa retreats, and island getaways",
    tours: "80+ Tours",
  },
  {
    id: 4,
    title: "Culinary Journeys",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
    description: "Food tours, cooking classes, and wine tastings",
    tours: "35+ Tours",
  },
]

export function ExperiencesSection() {
  return (
    <section id="experiences" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
              Travel Experiences
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Find Your Perfect Experience
            </h2>
          </div>
          <Button 
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-fit"
          >
            View All Experiences
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Large Featured Card */}
          <article className="md:col-span-2 lg:row-span-2 group relative rounded-2xl overflow-hidden min-h-[400px] lg:min-h-0">
            <Image
              src={experiences[0].image}
              alt={experiences[0].title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-3">
                {experiences[0].tours}
              </span>
              <h3 className="font-serif text-2xl lg:text-3xl font-bold text-primary-foreground mb-2">
                {experiences[0].title}
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                {experiences[0].description}
              </p>
              <Button 
                variant="outline" 
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                Explore
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </article>

          {/* Smaller Cards */}
          {experiences.slice(1).map((experience) => (
            <article
              key={experience.id}
              className="group relative rounded-2xl overflow-hidden min-h-[280px]"
            >
              <Image
                src={experience.image}
                alt={experience.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-3">
                  {experience.tours}
                </span>
                <h3 className="font-serif text-xl font-bold text-primary-foreground mb-1">
                  {experience.title}
                </h3>
                <p className="text-sm text-primary-foreground/80">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
