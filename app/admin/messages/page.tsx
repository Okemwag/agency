"use client"

import { motion } from "framer-motion"
import { MessageCircle, Phone, Mail, Clock } from "lucide-react"
import { useAdmin } from "@/lib/admin-context"
import { LoginForm } from "@/components/admin/login-form"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const mockMessages = [
  {
    id: "1",
    name: "John Kamau",
    phone: "+254 712 345 678",
    email: "john@example.com",
    message: "I'm interested in the Toyota Land Cruiser. Is it still available?",
    listing: "2023 Toyota Land Cruiser V8",
    timestamp: new Date("2024-01-22T10:30:00"),
    read: false,
  },
  {
    id: "2",
    name: "Mary Wangari",
    phone: "+254 723 456 789",
    email: "mary@example.com",
    message: "Can I schedule a viewing for the Karen villa this weekend?",
    listing: "Luxurious 4-Bedroom Villa",
    timestamp: new Date("2024-01-21T15:45:00"),
    read: true,
  },
  {
    id: "3",
    name: "Peter Otieno",
    phone: "+254 734 567 890",
    email: "peter@example.com",
    message: "What's the negotiable price for the Mercedes E-Class?",
    listing: "2022 Mercedes-Benz E-Class",
    timestamp: new Date("2024-01-20T09:15:00"),
    read: true,
  },
]

export default function MessagesPage() {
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
              Messages
            </h1>
            <p className="text-muted-foreground mb-8">Customer inquiries and messages</p>
          </motion.div>

          <div className="space-y-4">
            {mockMessages.map((msg, index) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`${!msg.read ? "border-primary/50 bg-primary/5" : ""}`}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground">{msg.name}</h3>
                          {!msg.read && <Badge className="bg-primary text-primary-foreground">New</Badge>}
                        </div>

                        <p className="text-sm text-muted-foreground mb-3">Re: {msg.listing}</p>

                        <p className="text-foreground mb-4">{msg.message}</p>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {msg.phone}
                          </span>
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {msg.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {msg.timestamp.toLocaleDateString("en-KE", {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button asChild variant="outline" size="sm">
                          <a href={`tel:${msg.phone}`}>
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </a>
                        </Button>
                        <Button asChild size="sm" className="bg-green-600 hover:bg-green-700">
                          <a
                            href={`https://wa.me/${msg.phone.replace(/\s+/g, "").replace("+", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageCircle className="w-4 h-4 mr-2" />
                            WhatsApp
                          </a>
                        </Button>
                      </div>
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
