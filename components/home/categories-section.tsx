"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Car, Home, Truck, Bike, Building, TreePine } from "lucide-react"

const categories = [
  {
    icon: Car,
    title: "Cars",
    description: "Sedans, hatchbacks & more",
    href: "/vehicles?category=car",
    count: 12,
  },
  {
    icon: Truck,
    title: "SUVs & Trucks",
    description: "4x4s and commercial vehicles",
    href: "/vehicles?category=suv",
    count: 8,
  },
  {
    icon: Bike,
    title: "Motorcycles",
    description: "Sport bikes & cruisers",
    href: "/vehicles?category=motorcycle",
    count: 5,
  },
  {
    icon: Home,
    title: "Houses",
    description: "Villas, townhouses & bungalows",
    href: "/properties?category=house",
    count: 15,
  },
  {
    icon: Building,
    title: "Apartments",
    description: "Modern flats & penthouses",
    href: "/properties?category=apartment",
    count: 10,
  },
  {
    icon: TreePine,
    title: "Land",
    description: "Plots & agricultural land",
    href: "/properties?category=land",
    count: 7,
  },
]

export function CategoriesSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Browse by <span className="text-primary">Category</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find exactly what you&apos;re looking for in our diverse collection
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link
                href={category.href}
                className="group block p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">{category.description}</p>
                <span className="text-xs text-primary font-medium">{category.count} listings</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
