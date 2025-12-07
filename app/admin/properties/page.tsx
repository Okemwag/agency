"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Plus, Edit, Trash2, Eye, MessageCircle } from "lucide-react"
import { useAdmin } from "@/lib/admin-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { listings, formatPrice } from "@/lib/data"

export default function AdminPropertiesPage() {
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  const propertyListings = listings.filter((l) => l.type === "property")

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />

      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Properties
              </h1>
              <p className="text-muted-foreground">Manage your property listings</p>
            </div>
            <Button asChild>
              <Link href="/admin/new">
                <Plus className="w-4 h-4 mr-2" />
                Add Property
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {propertyListings.map((listing, index) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <div className="relative aspect-video">
                    <Image
                      src={listing.images[0] || "/placeholder.svg"}
                      alt={listing.title}
                      fill
                      className="object-cover"
                    />
                    <Badge className="absolute top-3 left-3">{listing.category}</Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-1 truncate">{listing.title}</h3>
                    <p className="text-primary font-bold mb-3">{formatPrice(listing.price)}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {listing.views || 0}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        {listing.whatsappClicks || 0}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
