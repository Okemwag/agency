"use client"

import { motion } from "framer-motion"
import { ListingCard } from "@/components/listing-card"
import type { Listing } from "@/lib/types"
import { PackageOpen } from "lucide-react"

interface ListingsGridProps {
  listings: Listing[]
  emptyMessage?: string
}

export function ListingsGrid({ listings, emptyMessage = "No listings found" }: ListingsGridProps) {
  if (listings.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <PackageOpen className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold text-foreground mb-2">{emptyMessage}</h3>
        <p className="text-muted-foreground">Try adjusting your filters or check back later</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {listings.map((listing, index) => (
        <ListingCard key={listing.id} listing={listing} index={index} />
      ))}
    </div>
  )
}
