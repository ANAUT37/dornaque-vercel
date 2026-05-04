import { notFound } from "next/navigation"
import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { DestinationHero } from "@/components/destination-hero"
import { DestinationOverview } from "@/components/destination-overview"
import { DestinationGallery } from "@/components/destination-gallery"
import { DestinationItinerary } from "@/components/destination-itinerary"
import { DestinationBookingCta } from "@/components/destination-booking-cta"
import { RelatedDestinations } from "@/components/related-destinations"
import { getDestinationBySlug, getRelatedDestinations, destinations } from "@/lib/destinations-data"

interface DestinationPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }))
}

export async function generateMetadata({ params }: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params
  const destination = getDestinationBySlug(slug)

  if (!destination) {
    return {
      title: "Destination Not Found | Wanderlust Travels",
    }
  }

  return {
    title: `${destination.name}, ${destination.country} | Wanderlust Travels`,
    description: destination.longDescription.slice(0, 160),
    openGraph: {
      title: `${destination.name} Travel Package | Wanderlust Travels`,
      description: destination.description,
      images: [destination.image],
    },
  }
}

export default async function DestinationPage({ params }: DestinationPageProps) {
  const { slug } = await params
  const destination = getDestinationBySlug(slug)

  if (!destination) {
    notFound()
  }

  const relatedDestinations = getRelatedDestinations(slug, 3)

  return (
    <>
      <Header />
      <main>
        <DestinationHero destination={destination} />
        <DestinationOverview destination={destination} />
        <DestinationGallery destination={destination} />
        <DestinationItinerary destination={destination} />
        <DestinationBookingCta destination={destination} />
        <RelatedDestinations destinations={relatedDestinations} />
      </main>
      <Footer />
    </>
  )
}
