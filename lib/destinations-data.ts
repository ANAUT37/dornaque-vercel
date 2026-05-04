export interface Destination {
  id: number
  slug: string
  name: string
  country: string
  continent: string
  image: string
  gallery: string[]
  rating: number
  reviewCount: number
  price: number
  duration: string
  description: string
  longDescription: string
  highlights: string[]
  included: string[]
  notIncluded: string[]
  itinerary: {
    day: number
    title: string
    description: string
  }[]
  bestTime: string
  climate: string
  language: string
  currency: string
}

export const destinations: Destination[] = [
  {
    id: 1,
    slug: "santorini",
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1601581875039-e899893d520c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583037189850-1921ae7c6c22?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503152394-c571994fd383?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 2847,
    price: 1299,
    duration: "7 Days / 6 Nights",
    description: "Iconic white-washed buildings and stunning sunsets",
    longDescription: "Santorini is a volcanic island in the Cyclades group of the Greek islands. It is famous for its dramatic views, stunning sunsets from Oia, white-washed houses, and vibrant nightlife. The island has a rich history dating back to ancient civilizations, with archaeological sites like Akrotiri showcasing well-preserved Minoan ruins. Whether you're seeking romance, adventure, or cultural immersion, Santorini offers an unforgettable Mediterranean escape.",
    highlights: [
      "Watch the world-famous sunset from Oia",
      "Explore ancient ruins at Akrotiri archaeological site",
      "Swim in the volcanic hot springs",
      "Wine tasting at traditional vineyards",
      "Sail around the caldera on a catamaran",
      "Visit the charming village of Fira",
    ],
    included: [
      "Round-trip flights from major cities",
      "6 nights accommodation in boutique hotel",
      "Daily breakfast and 3 gourmet dinners",
      "Private airport transfers",
      "Guided caldera boat tour",
      "Wine tasting experience",
      "24/7 concierge support",
    ],
    notIncluded: [
      "Travel insurance",
      "Personal expenses",
      "Optional activities not mentioned",
      "Meals not specified in itinerary",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Santorini",
        description: "Arrive at Santorini Airport and transfer to your boutique hotel in Fira. Settle in and enjoy a welcome dinner with panoramic caldera views.",
      },
      {
        day: 2,
        title: "Fira Exploration",
        description: "Explore the capital Fira with its winding streets, local shops, and stunning architecture. Visit the Archaeological Museum and enjoy lunch overlooking the sea.",
      },
      {
        day: 3,
        title: "Akrotiri & Red Beach",
        description: "Visit the ancient city of Akrotiri, often called the 'Minoan Pompeii'. Afternoon relaxation at the famous Red Beach with its unique volcanic sand.",
      },
      {
        day: 4,
        title: "Caldera Boat Tour",
        description: "Full-day catamaran cruise around the caldera. Swim in hot springs, explore volcanic islands, and enjoy a BBQ lunch on board.",
      },
      {
        day: 5,
        title: "Wine Country",
        description: "Visit traditional wineries and taste the unique volcanic wines of Santorini. Learn about the island's ancient winemaking traditions.",
      },
      {
        day: 6,
        title: "Oia & Sunset",
        description: "Spend the day in picturesque Oia. Explore art galleries, enjoy a seafood lunch, and witness the legendary Santorini sunset.",
      },
      {
        day: 7,
        title: "Departure",
        description: "Enjoy a leisurely breakfast before your transfer to the airport. Departure with unforgettable memories.",
      },
    ],
    bestTime: "April to October",
    climate: "Mediterranean",
    language: "Greek",
    currency: "Euro (EUR)",
  },
  {
    id: 2,
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 3521,
    price: 899,
    duration: "8 Days / 7 Nights",
    description: "Tropical paradise with ancient temples and rice terraces",
    longDescription: "Bali, the Island of the Gods, is a tropical paradise that offers a perfect blend of spirituality, culture, and natural beauty. From the terraced rice paddies of Ubud to the stunning beaches of Seminyak and Uluwatu, Bali captivates visitors with its unique charm. Experience ancient Hindu temples, vibrant arts scene, world-class surfing, and wellness retreats that have made this island a global destination for travelers seeking both adventure and tranquility.",
    highlights: [
      "Explore the sacred Tirta Empul Temple",
      "Watch sunrise at Mount Batur volcano",
      "Walk through Tegallalang Rice Terraces",
      "Surf the legendary waves of Uluwatu",
      "Experience a traditional Balinese spa",
      "Discover the Ubud Monkey Forest",
    ],
    included: [
      "Round-trip flights from major cities",
      "7 nights in luxury villa accommodation",
      "Daily breakfast and 4 traditional dinners",
      "Private driver and guide throughout",
      "Temple tour with sarong provided",
      "Sunrise trekking experience",
      "Traditional Balinese massage",
    ],
    notIncluded: [
      "Travel insurance",
      "Visa fees (if applicable)",
      "Personal expenses",
      "Optional water sports",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Bali",
        description: "Arrive at Ngurah Rai Airport. Transfer to your villa in Seminyak. Evening welcome dinner by the beach.",
      },
      {
        day: 2,
        title: "Uluwatu & Beaches",
        description: "Visit the clifftop Uluwatu Temple. Afternoon at pristine beaches. Watch the famous Kecak fire dance at sunset.",
      },
      {
        day: 3,
        title: "Transfer to Ubud",
        description: "Journey to Ubud through scenic landscapes. Visit the Sacred Monkey Forest and explore Ubud Market.",
      },
      {
        day: 4,
        title: "Mount Batur Sunrise",
        description: "Pre-dawn trek to Mount Batur for a spectacular sunrise. Afternoon relaxation and spa treatment.",
      },
      {
        day: 5,
        title: "Rice Terraces & Temples",
        description: "Explore Tegallalang Rice Terraces. Visit Tirta Empul for a traditional purification ceremony.",
      },
      {
        day: 6,
        title: "Arts & Culture",
        description: "Traditional Balinese cooking class. Afternoon visit to local artisan villages for silver and batik.",
      },
      {
        day: 7,
        title: "Beach Day",
        description: "Return to the coast for a relaxing beach day. Optional surfing lesson or water sports.",
      },
      {
        day: 8,
        title: "Departure",
        description: "Final morning at leisure. Transfer to airport for your departure flight.",
      },
    ],
    bestTime: "April to October",
    climate: "Tropical",
    language: "Indonesian, Balinese",
    currency: "Indonesian Rupiah (IDR)",
  },
  {
    id: 3,
    slug: "kyoto",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 2156,
    price: 1499,
    duration: "6 Days / 5 Nights",
    description: "Traditional culture meets serene natural beauty",
    longDescription: "Kyoto, the cultural heart of Japan, transports visitors to a world of ancient traditions, stunning temples, and serene gardens. Once the imperial capital for over a millennium, Kyoto preserves Japan's rich heritage through its 2,000 temples, traditional tea houses, and geisha districts. Experience the perfect harmony of nature and architecture while discovering why this city continues to captivate travelers from around the world.",
    highlights: [
      "Wander through the iconic Fushimi Inari Shrine",
      "Experience a traditional tea ceremony",
      "Explore the bamboo groves of Arashiyama",
      "Visit the golden Kinkaku-ji Temple",
      "Stroll through the Gion geisha district",
      "Meditate in a Zen rock garden",
    ],
    included: [
      "Round-trip bullet train from Tokyo",
      "5 nights in traditional ryokan",
      "Daily Japanese breakfast",
      "Private guided temple tour",
      "Traditional tea ceremony experience",
      "Kimono rental for one day",
      "JR Pass for local transportation",
    ],
    notIncluded: [
      "International flights",
      "Travel insurance",
      "Personal expenses",
      "Meals not mentioned",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kyoto",
        description: "Bullet train from Tokyo to Kyoto. Check into your traditional ryokan and enjoy a kaiseki dinner.",
      },
      {
        day: 2,
        title: "Eastern Kyoto",
        description: "Visit Fushimi Inari Shrine at sunrise. Explore Kiyomizu-dera Temple and the historic Higashiyama district.",
      },
      {
        day: 3,
        title: "Arashiyama",
        description: "Morning in the bamboo grove. Visit Tenryu-ji Temple and enjoy a boat ride on the Hozu River.",
      },
      {
        day: 4,
        title: "Golden Temples",
        description: "Visit Kinkaku-ji (Golden Pavilion) and Ryoan-ji with its famous rock garden. Afternoon tea ceremony.",
      },
      {
        day: 5,
        title: "Gion & Culture",
        description: "Explore Gion district in kimono. Evening walking tour with chance to spot geisha.",
      },
      {
        day: 6,
        title: "Departure",
        description: "Final morning for shopping or temple visit. Bullet train return to Tokyo.",
      },
    ],
    bestTime: "March to May, October to November",
    climate: "Temperate",
    language: "Japanese",
    currency: "Japanese Yen (JPY)",
  },
  {
    id: 4,
    slug: "machu-picchu",
    name: "Machu Picchu",
    country: "Peru",
    continent: "South America",
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1548820579-acb0fdbc4e8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1415889455891-d2c3e6d25199?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 4.9,
    reviewCount: 1893,
    price: 1799,
    duration: "9 Days / 8 Nights",
    description: "Ancient Incan citadel in the clouds",
    longDescription: "Machu Picchu, the legendary Lost City of the Incas, stands as one of the most remarkable archaeological achievements in the world. Perched high in the Andes Mountains, this 15th-century citadel offers breathtaking views and profound insights into the sophisticated Incan civilization. Your journey includes exploring the Sacred Valley, experiencing vibrant Cusco, and the unforgettable moment when Machu Picchu emerges from the morning mist.",
    highlights: [
      "Witness sunrise over Machu Picchu",
      "Hike the classic Inca Trail",
      "Explore the Sacred Valley of the Incas",
      "Visit the colorful markets of Pisac",
      "Discover the fortress of Ollantaytambo",
      "Experience authentic Peruvian cuisine",
    ],
    included: [
      "Round-trip flights from Lima",
      "8 nights accommodation (hotels & lodges)",
      "All meals during trek",
      "Professional bilingual guide",
      "Inca Trail permits",
      "Train tickets to Machu Picchu",
      "Entrance fees to all sites",
    ],
    notIncluded: [
      "International flights to Lima",
      "Travel insurance (required)",
      "Tips for guides and porters",
      "Personal trekking gear",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Lima",
        description: "Arrive in Lima and transfer to hotel. Evening welcome briefing and dinner.",
      },
      {
        day: 2,
        title: "Flight to Cusco",
        description: "Morning flight to Cusco. Afternoon acclimatization and city tour. Visit Sacsayhuaman fortress.",
      },
      {
        day: 3,
        title: "Sacred Valley",
        description: "Full day exploring the Sacred Valley. Visit Pisac market and Ollantaytambo ruins.",
      },
      {
        day: 4,
        title: "Inca Trail Day 1",
        description: "Begin the classic Inca Trail trek. Hike through diverse landscapes to first campsite.",
      },
      {
        day: 5,
        title: "Inca Trail Day 2",
        description: "Cross the highest point at Dead Woman's Pass (4,215m). Descend to camp with mountain views.",
      },
      {
        day: 6,
        title: "Inca Trail Day 3",
        description: "Visit Incan ruins along the trail. Pass through cloud forest to final campsite.",
      },
      {
        day: 7,
        title: "Machu Picchu",
        description: "Early morning arrival at Sun Gate for sunrise over Machu Picchu. Guided tour of the citadel.",
      },
      {
        day: 8,
        title: "Return to Cusco",
        description: "Morning to explore Aguas Calientes. Train and transfer back to Cusco. Celebration dinner.",
      },
      {
        day: 9,
        title: "Departure",
        description: "Transfer to Cusco airport for flight to Lima and international connection.",
      },
    ],
    bestTime: "May to September",
    climate: "Highland Tropical",
    language: "Spanish, Quechua",
    currency: "Peruvian Sol (PEN)",
  },
  {
    id: 5,
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 5.0,
    reviewCount: 1567,
    price: 2299,
    duration: "6 Days / 5 Nights",
    description: "Crystal-clear waters and overwater bungalows",
    longDescription: "The Maldives is the ultimate tropical paradise, a nation of 26 atolls scattered across the Indian Ocean like pearls on blue velvet. Famous for its crystal-clear lagoons, vibrant coral reefs, and luxurious overwater villas, the Maldives offers an unparalleled escape from the ordinary. Whether you're seeking romance, world-class diving, or simply the most relaxing vacation imaginable, these islands deliver perfection.",
    highlights: [
      "Stay in an iconic overwater bungalow",
      "Snorkel with manta rays and sea turtles",
      "Enjoy a private sandbank picnic",
      "Experience bioluminescent beaches",
      "Indulge in underwater spa treatments",
      "Dine under the stars on the beach",
    ],
    included: [
      "Round-trip flights and seaplane transfers",
      "5 nights in overwater villa",
      "Full board (all meals included)",
      "Daily snorkeling excursions",
      "Sunset dolphin cruise",
      "Private beach dinner experience",
      "Spa credit",
    ],
    notIncluded: [
      "Travel insurance",
      "Premium alcoholic beverages",
      "Scuba diving courses",
      "Personal expenses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Paradise",
        description: "Arrive at Malé Airport. Scenic seaplane transfer to your resort. Welcome cocktails and villa orientation.",
      },
      {
        day: 2,
        title: "Ocean Discovery",
        description: "Morning snorkeling at house reef. Afternoon spa treatment. Sunset dolphin watching cruise.",
      },
      {
        day: 3,
        title: "Island Hopping",
        description: "Visit local island for cultural experience. Private sandbank lunch. Afternoon at leisure.",
      },
      {
        day: 4,
        title: "Marine Adventure",
        description: "Full-day excursion to prime snorkeling spots. Swim with manta rays and explore coral gardens.",
      },
      {
        day: 5,
        title: "Romance & Relaxation",
        description: "Day at leisure. Couples spa experience. Private beach dinner under the stars.",
      },
      {
        day: 6,
        title: "Farewell",
        description: "Final morning swim. Seaplane transfer to Malé for departure.",
      },
    ],
    bestTime: "November to April",
    climate: "Tropical",
    language: "Dhivehi, English",
    currency: "Maldivian Rufiyaa (MVR)",
  },
  {
    id: 6,
    slug: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    continent: "Europe",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop",
    ],
    rating: 4.8,
    reviewCount: 1234,
    price: 1599,
    duration: "7 Days / 6 Nights",
    description: "Majestic mountain peaks and charming villages",
    longDescription: "The Swiss Alps represent the pinnacle of alpine beauty, where snow-capped peaks pierce sapphire skies and charming villages dot flower-filled meadows. This journey takes you through Switzerland's most spectacular mountain scenery, from the iconic Matterhorn to the adventure capital of Interlaken. Experience world-class hiking, scenic train journeys, delicious Swiss cuisine, and the warm hospitality of alpine villages.",
    highlights: [
      "Ride the Glacier Express scenic train",
      "See the iconic Matterhorn at Zermatt",
      "Hike through alpine meadows",
      "Visit charming Grindelwald village",
      "Take the Jungfrau Railway to Top of Europe",
      "Taste authentic Swiss fondue",
    ],
    included: [
      "Round-trip flights to Zurich",
      "6 nights in mountain hotels",
      "Swiss Travel Pass (first class)",
      "Glacier Express journey",
      "Jungfraujoch excursion",
      "Daily breakfast and 4 dinners",
      "Professional mountain guide",
    ],
    notIncluded: [
      "Travel insurance",
      "Ski equipment rental",
      "Optional activities",
      "Personal expenses",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Zurich",
        description: "Arrive in Zurich. Transfer to Lucerne. Evening walking tour of the medieval old town.",
      },
      {
        day: 2,
        title: "Lucerne & Mount Pilatus",
        description: "Cruise on Lake Lucerne. Ascend Mount Pilatus by cable car for panoramic views.",
      },
      {
        day: 3,
        title: "Interlaken",
        description: "Scenic train to Interlaken. Afternoon hiking or optional adventure activities.",
      },
      {
        day: 4,
        title: "Jungfraujoch",
        description: "Journey to the Top of Europe at Jungfraujoch (3,454m). Visit Ice Palace and Sphinx Observatory.",
      },
      {
        day: 5,
        title: "Glacier Express",
        description: "Board the famous Glacier Express for an 8-hour journey through alpine landscapes to Zermatt.",
      },
      {
        day: 6,
        title: "Zermatt & Matterhorn",
        description: "Morning hike with Matterhorn views. Explore car-free Zermatt village. Farewell fondue dinner.",
      },
      {
        day: 7,
        title: "Departure",
        description: "Scenic train journey back to Zurich airport for departure.",
      },
    ],
    bestTime: "June to September (hiking), December to March (skiing)",
    climate: "Alpine",
    language: "German, French, Italian",
    currency: "Swiss Franc (CHF)",
  },
]

export function getDestinationBySlug(slug: string): Destination | undefined {
  return destinations.find((d) => d.slug === slug)
}

export function getRelatedDestinations(currentSlug: string, limit: number = 3): Destination[] {
  const current = getDestinationBySlug(currentSlug)
  if (!current) return destinations.slice(0, limit)
  
  return destinations
    .filter((d) => d.slug !== currentSlug)
    .sort((a, b) => {
      // Prioritize same continent
      const aScore = a.continent === current.continent ? 1 : 0
      const bScore = b.continent === current.continent ? 1 : 0
      return bScore - aScore
    })
    .slice(0, limit)
}
