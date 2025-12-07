"use client"

import { motion } from "framer-motion"
import { Shield, Clock, Award, Users } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Trusted & Verified",
    description: "All our listings are thoroughly verified for authenticity and quality assurance.",
  },
  {
    icon: Clock,
    title: "Fast Transactions",
    description: "We ensure quick and hassle-free transactions with complete documentation support.",
  },
  {
    icon: Award,
    title: "Premium Selection",
    description: "Curated collection of high-quality vehicles and properties to match your standards.",
  },
  {
    icon: Users,
    title: "Personalized Service",
    description: "Dedicated support throughout your buying journey with expert guidance.",
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-background">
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
            Why Choose <span className="text-primary">AzureRealators</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience excellence in every transaction with our commitment to quality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
