"use client"

import { motion } from "framer-motion"
import { Car, Home, Eye, MessageCircle, TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { listings } from "@/lib/data"

export function StatsCards() {
  const vehicleCount = listings.filter((l) => l.type === "vehicle").length
  const propertyCount = listings.filter((l) => l.type === "property").length
  const totalViews = listings.reduce((acc, l) => acc + (l.views || 0), 0)
  const totalWhatsAppClicks = listings.reduce((acc, l) => acc + (l.whatsappClicks || 0), 0)

  const stats = [
    {
      label: "Total Vehicles",
      value: vehicleCount,
      icon: Car,
      trend: "+12%",
      trendUp: true,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Total Properties",
      value: propertyCount,
      icon: Home,
      trend: "+8%",
      trendUp: true,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      label: "Total Views",
      value: totalViews.toLocaleString(),
      icon: Eye,
      trend: "+24%",
      trendUp: true,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      label: "WhatsApp Clicks",
      value: totalWhatsAppClicks,
      icon: MessageCircle,
      trend: "+18%",
      trendUp: true,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? "text-green-500" : "text-red-500"}`}>
                  {stat.trendUp ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.trend}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
