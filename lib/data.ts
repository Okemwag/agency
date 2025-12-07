import type { Listing, Testimonial } from "./types"

export const WHATSAPP_NUMBER = "254700000000"

export const listings: Listing[] = [
  {
    id: "v1",
    title: "2023 Toyota Land Cruiser V8",
    type: "vehicle",
    category: "suv",
    price: 12500000,
    description:
      "Brand new Toyota Land Cruiser V8 with full leather interior, sunroof, and premium sound system. This flagship SUV offers unmatched luxury and capability for both on-road comfort and off-road adventures. Features include adaptive suspension, multi-terrain select, and a powerful 4.5L V8 diesel engine delivering exceptional performance and reliability.",
    location: "Nairobi, Kenya",
    images: [
      "/toyota-land-cruiser-v8-black-luxury-suv.jpg",
      "/toyota-land-cruiser-interior-leather.jpg",
      "/toyota-land-cruiser-rear-view.jpg",
    ],
    features: {
      Year: "2023",
      Mileage: "5,000 km",
      "Fuel Type": "Diesel",
      Transmission: "Automatic",
      Engine: "4.5L V8",
      Color: "Pearl Black",
    },
    createdAt: new Date("2024-01-15"),
    views: 234,
    whatsappClicks: 45,
  },
  {
    id: "v2",
    title: "2022 Mercedes-Benz E-Class",
    type: "vehicle",
    category: "car",
    price: 8900000,
    description:
      "Elegant Mercedes-Benz E-Class with AMG styling package. Pristine condition with full service history. This executive sedan combines sophistication with cutting-edge technology, featuring MBUX infotainment, premium Burmester sound system, and advanced driver assistance systems for the ultimate driving experience.",
    location: "Mombasa, Kenya",
    images: ["/mercedes-benz-e-class-silver-sedan-luxury.jpg", "/mercedes-e-class-interior-dashboard.jpg"],
    features: {
      Year: "2022",
      Mileage: "18,000 km",
      "Fuel Type": "Petrol",
      Transmission: "Automatic",
      Engine: "2.0L Turbo",
      Color: "Silver",
    },
    createdAt: new Date("2024-01-10"),
    views: 189,
    whatsappClicks: 32,
  },
  {
    id: "v3",
    title: "2021 BMW X5 M Sport",
    type: "vehicle",
    category: "suv",
    price: 9500000,
    description:
      "Powerful BMW X5 with M Sport package. Features adaptive suspension and premium harman kardon audio. This luxury SUV delivers thrilling performance with its inline-6 diesel engine while providing exceptional comfort and the latest BMW iDrive technology.",
    location: "Nairobi, Kenya",
    images: ["/bmw-x5-m-sport-white-suv-luxury.jpg"],
    features: {
      Year: "2021",
      Mileage: "25,000 km",
      "Fuel Type": "Diesel",
      Transmission: "Automatic",
      Engine: "3.0L Inline-6",
      Color: "Alpine White",
    },
    createdAt: new Date("2024-01-08"),
    views: 156,
    whatsappClicks: 28,
  },
  {
    id: "v4",
    title: "2023 Yamaha MT-09",
    type: "vehicle",
    category: "motorcycle",
    price: 1450000,
    description:
      "Brand new Yamaha MT-09 with aggressive styling and powerful 889cc engine. Perfect for enthusiasts seeking raw power and emotion. Features include quickshifter, multiple ride modes, and full LED lighting.",
    location: "Kisumu, Kenya",
    images: ["/yamaha-mt09-motorcycle-black-sport-bike.jpg"],
    features: {
      Year: "2023",
      Mileage: "500 km",
      Engine: "889cc Triple",
      Power: "119 HP",
      Color: "Icon Blue",
    },
    createdAt: new Date("2024-01-20"),
    views: 98,
    whatsappClicks: 15,
  },
  {
    id: "v5",
    title: "2020 Isuzu FRR Truck",
    type: "vehicle",
    category: "truck",
    price: 4200000,
    description:
      "Reliable Isuzu FRR truck perfect for business. Well maintained with new tires. This workhorse is ideal for logistics and transport businesses, offering excellent fuel economy and durability.",
    location: "Nakuru, Kenya",
    images: ["/isuzu-frr-truck-white-commercial-vehicle.jpg"],
    features: {
      Year: "2020",
      Mileage: "85,000 km",
      "Fuel Type": "Diesel",
      Capacity: "8 Tons",
      Color: "White",
    },
    createdAt: new Date("2024-01-05"),
    views: 67,
    whatsappClicks: 12,
  },
  {
    id: "p1",
    title: "Luxurious 4-Bedroom Villa",
    type: "property",
    category: "house",
    price: 45000000,
    description:
      "Stunning 4-bedroom villa in a gated community with swimming pool, garden, and 24/7 security. Modern finishes throughout including imported Italian marble floors, smart home automation, and a chef's kitchen with premium appliances. Perfect for families seeking luxury living in one of Nairobi's most prestigious neighborhoods.",
    location: "Karen, Nairobi",
    images: [
      "/luxury-villa-house-modern-architecture-pool.jpg",
      "/modern-living-room-interior-design-luxury.jpg",
      "/luxury-bedroom-interior-modern.jpg",
    ],
    features: {
      Bedrooms: "4",
      Bathrooms: "3",
      Size: "450 sqm",
      "Plot Size": "0.5 Acres",
      Parking: "3 Cars",
      "Year Built": "2022",
    },
    createdAt: new Date("2024-01-18"),
    views: 312,
    whatsappClicks: 67,
  },
  {
    id: "p2",
    title: "Modern 2-Bedroom Apartment",
    type: "property",
    category: "apartment",
    price: 8500000,
    description:
      "Contemporary apartment with stunning city views, modern kitchen, and access to gym and pool facilities. Located in a prime Westlands location with easy access to shopping centers, restaurants, and business districts. Perfect for young professionals or investors.",
    location: "Westlands, Nairobi",
    images: ["/modern-apartment-building-city-view.jpg", "/apartment-living-room-modern-interior.jpg"],
    features: {
      Bedrooms: "2",
      Bathrooms: "2",
      Size: "120 sqm",
      Floor: "15th",
      Parking: "1 Car",
      "Year Built": "2023",
    },
    createdAt: new Date("2024-01-12"),
    views: 245,
    whatsappClicks: 52,
  },
  {
    id: "p3",
    title: "Prime Commercial Land",
    type: "property",
    category: "land",
    price: 25000000,
    description:
      "Prime commercial land ideal for development. Located on a busy highway with excellent visibility and high foot traffic. All utilities available including water, electricity, and fiber connectivity. Perfect for retail, office, or mixed-use development.",
    location: "Thika Road, Nairobi",
    images: ["/commercial-land-plot-for-sale-development.jpg"],
    features: {
      Size: "1 Acre",
      Zoning: "Commercial",
      "Road Access": "Tarmac",
      Water: "Available",
      Electricity: "Available",
    },
    createdAt: new Date("2024-01-14"),
    views: 178,
    whatsappClicks: 34,
  },
  {
    id: "p4",
    title: "Beachfront 3-Bedroom Apartment",
    type: "property",
    category: "rental",
    price: 150000,
    description:
      "Beautiful beachfront apartment available for rent. Fully furnished with stunning ocean views. Wake up to the sound of waves and enjoy breathtaking sunsets from your private balcony. Price per month.",
    location: "Nyali, Mombasa",
    images: ["/beachfront-apartment-ocean-view-balcony.jpg"],
    features: {
      Bedrooms: "3",
      Bathrooms: "2",
      Size: "180 sqm",
      Furnished: "Yes",
      Parking: "2 Cars",
      "Rent Type": "Monthly",
    },
    createdAt: new Date("2024-01-22"),
    views: 289,
    whatsappClicks: 78,
  },
  {
    id: "p5",
    title: "5-Acre Agricultural Land",
    type: "property",
    category: "land",
    price: 7500000,
    description:
      "Fertile agricultural land with river frontage. Ideal for farming or investment. The land features rich loam soil perfect for crops or livestock, with natural water source access year-round.",
    location: "Nanyuki, Kenya",
    images: ["/agricultural-land-farm-green-field-kenya.jpg"],
    features: {
      Size: "5 Acres",
      Zoning: "Agricultural",
      "Water Source": "River",
      "Soil Type": "Loam",
      "Access Road": "Murram",
    },
    createdAt: new Date("2024-01-06"),
    views: 134,
    whatsappClicks: 23,
  },
]

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "James Mwangi",
    role: "Business Owner",
    content:
      "AzureRealators helped me find the perfect truck for my logistics business. Professional service and great prices!",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: "t2",
    name: "Sarah Wanjiku",
    role: "Real Estate Investor",
    content:
      "I've purchased two properties through AzureRealators. The process was smooth and transparent. Highly recommended!",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: "t3",
    name: "Peter Ochieng",
    role: "First-time Buyer",
    content:
      "As a first-time car buyer, I was nervous. AzureRealators made the experience easy and I got a great deal on my SUV.",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
  {
    id: "t4",
    name: "Grace Akinyi",
    role: "Homeowner",
    content: "Found my dream home in Karen through AzureRealators. The team was patient and understood exactly what I needed.",
    avatar: "/placeholder.svg?height=100&width=100",
    rating: 5,
  },
]

export const formatPrice = (price: number): string => {
  return `KSh ${price.toLocaleString()}`
}

export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const getListingWhatsAppMessage = (listing: Listing): string => {
  const typeLabel = listing.type === "vehicle" ? "vehicle" : "property"
  return `Hello AzureRealators, I'm interested in this ${typeLabel}: ${listing.title}. Price: ${formatPrice(listing.price)}. Please share more details.`
}
