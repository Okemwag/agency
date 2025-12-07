"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type Listing, formatPrice, getWhatsAppLink, getListingWhatsAppMessage } from "@/lib/data"

interface ListingCardProps {
  listing: Listing
  index?: number
}

export function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const whatsappLink = getWhatsAppLink(getListingWhatsAppMessage(listing))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={listing.images[0] || "/placeholder.svg"}
            alt={listing.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}
          </Badge>
          <div className="absolute bottom-3 left-3 right-3">
            <p className="text-2xl font-bold text-white">{formatPrice(listing.price)}</p>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
            {listing.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{listing.description}</p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{listing.location}</span>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1 bg-transparent">
              <Link href={`/listing/${listing.id}`}>View Details</Link>
            </Button>
            <Button asChild className="bg-green-600 hover:bg-green-700">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Inquire on WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
