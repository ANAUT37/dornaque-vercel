// Mock data for user trips and wishlist

export interface Trip {
  id: string
  destinationSlug: string
  destinationName: string
  country: string
  image: string
  startDate: string
  endDate: string
  status: "upcoming" | "ongoing" | "completed" | "cancelled"
  travelers: number
  totalPrice: number
  confirmationCode: string
}

export interface WishlistItem {
  id: string
  destinationSlug: string
  destinationName: string
  country: string
  image: string
  price: number
  rating: number
  addedAt: string
}

export const mockTrips: Trip[] = [
  {
    id: "1",
    destinationSlug: "santorini",
    destinationName: "Santorini",
    country: "Grecia",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop",
    startDate: "2025-06-15",
    endDate: "2025-06-22",
    status: "upcoming",
    travelers: 2,
    totalPrice: 2598,
    confirmationCode: "WL-2025-8A3F",
  },
  {
    id: "2",
    destinationSlug: "kyoto",
    destinationName: "Kyoto",
    country: "Japón",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
    startDate: "2024-11-01",
    endDate: "2024-11-10",
    status: "completed",
    travelers: 2,
    totalPrice: 4498,
    confirmationCode: "WL-2024-7K9D",
  },
  {
    id: "3",
    destinationSlug: "bali",
    destinationName: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    startDate: "2024-08-20",
    endDate: "2024-08-28",
    status: "completed",
    travelers: 1,
    totalPrice: 899,
    confirmationCode: "WL-2024-3B2A",
  },
]

export const mockWishlist: WishlistItem[] = [
  {
    id: "1",
    destinationSlug: "maldives",
    destinationName: "Maldivas",
    country: "Maldivas",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    price: 2299,
    rating: 5.0,
    addedAt: "2025-01-10",
  },
  {
    id: "2",
    destinationSlug: "swiss-alps",
    destinationName: "Alpes Suizos",
    country: "Suiza",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=800&auto=format&fit=crop",
    price: 1599,
    rating: 4.8,
    addedAt: "2025-01-05",
  },
  {
    id: "3",
    destinationSlug: "machu-picchu",
    destinationName: "Machu Picchu",
    country: "Perú",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=800&auto=format&fit=crop",
    price: 1799,
    rating: 4.9,
    addedAt: "2024-12-20",
  },
]

export function formatDate(dateString: string, locale = "es-ES"): string {
  return new Date(dateString).toLocaleDateString(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function getStatusLabel(status: Trip["status"]): string {
  const labels: Record<Trip["status"], string> = {
    upcoming: "Próximo",
    ongoing: "En curso",
    completed: "Completado",
    cancelled: "Cancelado",
  }
  return labels[status]
}

export function getStatusColor(status: Trip["status"]): string {
  const colors: Record<Trip["status"], string> = {
    upcoming: "bg-blue-100 text-blue-700",
    ongoing: "bg-green-100 text-green-700",
    completed: "bg-muted text-muted-foreground",
    cancelled: "bg-red-100 text-red-700",
  }
  return colors[status]
}
