export type ListingType = "vehicle" | "property"

export type VehicleCategory = "car" | "motorcycle" | "truck" | "suv"
export type PropertyCategory = "house" | "apartment" | "land" | "rental"

export interface Listing {
  id: string
  title: string
  type: ListingType
  category: VehicleCategory | PropertyCategory
  price: number
  description: string
  location: string
  images: string[]
  features: Record<string, string>
  createdAt: Date
  views?: number
  whatsappClicks?: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  avatar: string
  rating: number
}
