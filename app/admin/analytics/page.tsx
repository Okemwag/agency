"use client"

import { motion } from "framer-motion"
import { useAdmin } from "@/lib/admin-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { StatsCards } from "@/components/admin/stats-cards"
import { AnalyticsChart } from "@/components/admin/analytics-chart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { listings, formatPrice } from "@/lib/data"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const categoryData = [
  { name: "Cars", value: 2, color: "#3b82f6" },
  { name: "SUVs", value: 2, color: "#22c55e" },
  { name: "Motorcycles", value: 1, color: "#f59e0b" },
  { name: "Trucks", value: 1, color: "#ef4444" },
  { name: "Houses", value: 1, color: "#8b5cf6" },
  { name: "Apartments", value: 2, color: "#06b6d4" },
  { name: "Land", value: 2, color: "#ec4899" },
]

const performanceData = listings.slice(0, 5).map((l) => ({
  name: l.title.substring(0, 20) + "...",
  views: l.views || 0,
  clicks: l.whatsappClicks || 0,
}))

export default function AnalyticsPage() {
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <LoginForm />
  }

  const totalValue = listings.reduce((acc, l) => acc + l.price, 0)
  const avgPrice = totalValue / listings.length

  return (
    <div className="min-h-screen bg-background">
      <AdminSidebar />

      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Analytics
            </h1>
            <p className="text-muted-foreground mb-8">Track your listing performance and insights</p>
          </motion.div>

          <div className="space-y-8">
            <StatsCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AnalyticsChart />

              <Card>
                <CardHeader>
                  <CardTitle>Listings by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {categoryData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    {categoryData.map((cat) => (
                      <div key={cat.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="text-sm text-muted-foreground">{cat.name}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Listings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                      <YAxis
                        dataKey="name"
                        type="category"
                        width={150}
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Bar dataKey="views" fill="hsl(var(--primary))" name="Views" />
                      <Bar dataKey="clicks" fill="#22c55e" name="WhatsApp Clicks" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Total Portfolio Value</p>
                  <p className="text-2xl font-bold text-primary">{formatPrice(totalValue)}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Average Listing Price</p>
                  <p className="text-2xl font-bold text-primary">{formatPrice(Math.round(avgPrice))}</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">Conversion Rate</p>
                  <p className="text-2xl font-bold text-green-500">12.4%</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
