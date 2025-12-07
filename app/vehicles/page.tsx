"use client"

import { useState, useMemo, useEffect } from "react"
import { motion } from "framer-motion"
import { useSearchParams } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ListingFilters, type FilterState } from "@/components/listings/listing-filters"
import { ListingsGrid } from "@/components/listings/listings-grid"
import { listings } from "@/lib/data"
import { Car } from "lucide-react"

export default function VehiclesPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")

  const [filters, setFilters] = useState<FilterState>({
    search: "",
    category: categoryParam || "all",
    location: "all",
    minPrice: 0,
    maxPrice: 20000000,
    sortBy: "newest",
  })

  useEffect(() => {
    if (categoryParam) {
      setFilters((prev) => ({ ...prev, category: categoryParam }))
    }
  }, [categoryParam])

  const vehicleListings = useMemo(() => {
    let filtered = listings.filter((l) => l.type === "vehicle")

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (l) =>
          l.title.toLowerCase().includes(searchLower) ||
          l.description.toLowerCase().includes(searchLower) ||
          l.location.toLowerCase().includes(searchLower),
      )
    }

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter((l) => l.category === filters.category)
    }

    // Location filter
    if (filters.location !== "all") {
      filtered = filtered.filter((l) => l.location.toLowerCase().includes(filters.location.toLowerCase()))
    }

    // Price filter
    filtered = filtered.filter((l) => l.price >= filters.minPrice && l.price <= filters.maxPrice)

    // Sort
    switch (filters.sortBy) {
      case "newest":
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
      case "oldest":
        filtered.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())
        break
      case "price-low":
        filtered.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        filtered.sort((a, b) => b.price - a.price)
        break
    }

    return filtered
  }, [filters])

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-b from-secondary/50 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
              <Car className="w-8 h-8 text-primary" />
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold text-foreground mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our <span className="text-primary">Vehicles</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our premium selection of cars, SUVs, motorcycles, and trucks. All vehicles are thoroughly
              inspected and verified.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Listings Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <ListingFilters type="vehicle" filters={filters} onFilterChange={setFilters} />

          <div className="mb-4 text-muted-foreground">
            Showing {vehicleListings.length} vehicle
            {vehicleListings.length !== 1 ? "s" : ""}
          </div>

          <ListingsGrid listings={vehicleListings} emptyMessage="No vehicles found matching your criteria" />
        </div>
      </section>

      <Footer />
    </main>
  )
}
