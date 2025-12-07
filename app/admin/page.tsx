"use client"

import { useAdmin } from "@/lib/admin-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { StatsCards } from "@/components/admin/stats-cards"
import { RecentListings } from "@/components/admin/recent-listings"
import { AnalyticsChart } from "@/components/admin/analytics-chart"
import { motion } from "framer-motion"

export default function AdminDashboard() {
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />

      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Dashboard
            </h1>
            <p className="text-muted-foreground mb-8">Welcome back! Here&apos;s an overview of your listings.</p>
          </motion.div>

          <div className="space-y-8">
            <StatsCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <RecentListings />
              <AnalyticsChart />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
