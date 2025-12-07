"use client"

import { useState, use } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { listings, formatPrice, getWhatsAppLink, getListingWhatsAppMessage } from "@/lib/data"
import {
  ArrowLeft,
  MapPin,
  MessageCircle,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Eye,
  Facebook,
  Twitter,
  Copy,
  Check,
  X,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface ListingDetailPageProps {
  params: Promise<{ id: string }>
}

export default function ListingDetailPage({ params }: ListingDetailPageProps) {
  const { id } = use(params)
  const router = useRouter()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [isCopied, setIsCopied] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const listing = listings.find((l) => l.id === id)

  if (!listing) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="pt-32 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Listing Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The listing you&apos;re looking for doesn&apos;t exist or has been removed.
            </p>
            <Button asChild>
              <Link href="/">Go Back Home</Link>
            </Button>
          </div>
        </div>
        <Footer />
      </main>
    )
  }

  const whatsappLink = getWhatsAppLink(getListingWhatsAppMessage(listing))
  const shareUrl = typeof window !== "undefined" ? window.location.href : ""

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length)
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-sm text-muted-foreground"
          >
            <Button variant="ghost" size="sm" onClick={() => router.back()} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <span>/</span>
            <Link
              href={listing.type === "vehicle" ? "/vehicles" : "/properties"}
              className="hover:text-primary transition-colors"
            >
              {listing.type === "vehicle" ? "Vehicles" : "Properties"}
            </Link>
            <span>/</span>
            <span className="text-foreground">{listing.title}</span>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Images */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              {/* Main Image */}
              <div
                className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 cursor-pointer group"
                onClick={() => setIsLightboxOpen(true)}
              >
                <Image
                  src={listing.images[currentImageIndex] || "/placeholder.svg"}
                  alt={listing.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium">Click to enlarge</span>
                </div>

                {/* Navigation Arrows */}
                {listing.images.length > 1 && (
                  <>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        prevImage()
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        nextImage()
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-background/80 backdrop-blur-sm text-sm">
                  {currentImageIndex + 1} / {listing.images.length}
                </div>
              </div>

              {/* Thumbnails */}
              {listing.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {listing.images.map((img, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`relative w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 ring-2 transition-all ${
                        index === currentImageIndex ? "ring-primary" : "ring-transparent hover:ring-primary/50"
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Image
                        src={img || "/placeholder.svg"}
                        alt={`${listing.title} thumbnail ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Description */}
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
                </CardContent>
              </Card>

              {/* Features */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Features & Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(listing.features).map(([key, value]) => (
                      <div key={key} className="p-4 rounded-lg bg-secondary/30 border border-border">
                        <p className="text-xs text-muted-foreground mb-1">{key}</p>
                        <p className="font-medium text-foreground">{value}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Location Map Placeholder */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{listing.location}</p>
                  <div className="aspect-video rounded-lg bg-secondary/50 flex items-center justify-center border border-border">
                    <div className="text-center text-muted-foreground">
                      <MapPin className="w-12 h-12 mx-auto mb-2 text-primary/50" />
                      <p>Map view available</p>
                      <p className="text-sm">Contact for exact location</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Column - Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 space-y-6">
                {/* Price Card */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Badge className="bg-primary/10 text-primary border-primary/20">
                        {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Eye className="w-4 h-4" />
                        <span>{listing.views || 0} views</span>
                      </div>
                    </div>

                    <h1
                      className="text-2xl font-bold text-foreground mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {listing.title}
                    </h1>

                    <div className="flex items-center gap-2 text-muted-foreground mb-4">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{listing.location}</span>
                    </div>

                    <div className="flex items-center gap-2 text-muted-foreground mb-6">
                      <Calendar className="w-4 h-4 text-primary" />
                      <span>
                        Listed{" "}
                        {listing.createdAt.toLocaleDateString("en-KE", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mb-6">
                      <p className="text-sm text-primary mb-1">Price</p>
                      <p className="text-3xl font-bold text-primary">{formatPrice(listing.price)}</p>
                      {listing.category === "rental" && <p className="text-sm text-muted-foreground">per month</p>}
                    </div>

                    {/* Actions */}
                    <div className="space-y-3">
                      <Button asChild size="lg" className="w-full bg-green-600 hover:bg-green-700">
                        <a
                          href={whatsappLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Message on WhatsApp
                        </a>
                      </Button>

                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          size="lg"
                          className="flex-1 bg-transparent"
                          onClick={() => setIsLiked(!isLiked)}
                        >
                          <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                        </Button>

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                              <Share2 className="w-5 h-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={copyLink}>
                              {isCopied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                              {isCopied ? "Copied!" : "Copy Link"}
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a
                                href={`https://wa.me/?text=${encodeURIComponent(
                                  `Check out this listing: ${listing.title} - ${shareUrl}`,
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <MessageCircle className="w-4 h-4 mr-2" />
                                Share on WhatsApp
                              </a>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a
                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Facebook className="w-4 h-4 mr-2" />
                                Share on Facebook
                              </a>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                              <a
                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                                  shareUrl,
                                )}&text=${encodeURIComponent(`Check out: ${listing.title}`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Twitter className="w-4 h-4 mr-2" />
                                Share on X
                              </a>
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Agent Card */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-2xl font-bold text-primary" style={{ fontFamily: "var(--font-heading)" }}>
                          O
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">AzureRealators</h3>
                        <p className="text-sm text-muted-foreground">Verified Agent</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your trusted partner for premium vehicles and properties in Kenya.
                    </p>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <a
                        href="https://wa.me/254700000000?text=Hello%20AzureRealators%2C%20I%20have%20a%20question."
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Contact Agent
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative w-full max-w-5xl aspect-video mx-4" onClick={(e) => e.stopPropagation()}>
              <Image
                src={listing.images[currentImageIndex] || "/placeholder.svg"}
                alt={listing.title}
                fill
                className="object-contain"
              />

              {listing.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 text-white">
                {currentImageIndex + 1} / {listing.images.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}
