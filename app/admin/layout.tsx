import type React from "react"
import { AdminProvider } from "@/lib/admin-context"

export const metadata = {
  title: "Admin Dashboard | AzureRealators",
  description: "Manage your listings and analytics",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminProvider>{children}</AdminProvider>
}
