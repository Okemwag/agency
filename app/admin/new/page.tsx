"use client"

import { useRouter } from "next/navigation"
import { useAdmin } from "@/lib/admin-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { ListingForm } from "@/components/admin/listing-form"
import { motion } from "framer-motion"
import type { Listing } from "@/lib/types"

export default function NewListingPage() {
  const { isAuthenticated } = useAdmin()
  const router = useRouter()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  const handleSubmit = async (data: Partial<Listing>) => {
    // Mock submission - in production, save to Supabase
    console.log("New listing:", data)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.push("/admin")
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />

      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Add New Listing
            </h1>
            <p className="text-muted-foreground mb-8">Create a new vehicle or property listing</p>
          </motion.div>

          <ListingForm onSubmit={handleSubmit} />
        </div>
      </main>
    </div>
  )
}
