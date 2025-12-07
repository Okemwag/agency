"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, X, Plus, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Listing, ListingType, VehicleCategory, PropertyCategory } from "@/lib/types"

interface ListingFormProps {
  listing?: Listing
  onSubmit: (data: Partial<Listing>) => Promise<void>
}

const vehicleCategories: { value: VehicleCategory; label: string }[] = [
  { value: "car", label: "Car" },
  { value: "suv", label: "SUV" },
  { value: "motorcycle", label: "Motorcycle" },
  { value: "truck", label: "Truck" },
]

const propertyCategories: { value: PropertyCategory; label: string }[] = [
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "land", label: "Land" },
  { value: "rental", label: "Rental" },
]

const locations = [
  "Nairobi, Kenya",
  "Mombasa, Kenya",
  "Kisumu, Kenya",
  "Nakuru, Kenya",
  "Nanyuki, Kenya",
  "Karen, Nairobi",
  "Westlands, Nairobi",
]

export function ListingForm({ listing, onSubmit }: ListingFormProps) {
  const [type, setType] = useState<ListingType>(listing?.type || "vehicle")
  const [title, setTitle] = useState(listing?.title || "")
  const [category, setCategory] = useState(listing?.category || "")
  const [price, setPrice] = useState(listing?.price?.toString() || "")
  const [description, setDescription] = useState(listing?.description || "")
  const [location, setLocation] = useState(listing?.location || "")
  const [images, setImages] = useState<string[]>(listing?.images || [])
  const [features, setFeatures] = useState<{ key: string; value: string }[]>(
    listing?.features
      ? Object.entries(listing.features).map(([key, value]) => ({ key, value }))
      : [{ key: "", value: "" }],
  )
  const [isLoading, setIsLoading] = useState(false)

  const handleAddFeature = () => {
    setFeatures([...features, { key: "", value: "" }])
  }

  const handleRemoveFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index))
  }

  const handleFeatureChange = (index: number, field: "key" | "value", value: string) => {
    const updated = [...features]
    updated[index][field] = value
    setFeatures(updated)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      // Mock image upload - in production, upload to Supabase Storage
      const newImages = Array.from(files).map((file) => URL.createObjectURL(file))
      setImages([...images, ...newImages])
    }
  }

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const featuresObject = features.reduce(
      (acc, { key, value }) => {
        if (key && value) {
          acc[key] = value
        }
        return acc
      },
      {} as Record<string, string>,
    )

    await onSubmit({
      title,
      type,
      category: category as VehicleCategory | PropertyCategory,
      price: Number.parseInt(price),
      description,
      location,
      images,
      features: featuresObject,
    })

    setIsLoading(false)
  }

  const categories = type === "vehicle" ? vehicleCategories : propertyCategories

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Type & Category */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Listing Type</Label>
              <Select
                value={type}
                onValueChange={(value: ListingType) => {
                  setType(value)
                  setCategory("")
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="vehicle">Vehicle</SelectItem>
                  <SelectItem value="property">Property</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., 2023 Toyota Land Cruiser V8"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price (KSh)</Label>
              <Input
                id="price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., 5000000"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem key={loc} value={loc}>
                      {loc}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide a detailed description..."
              rows={4}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Images</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {images.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative aspect-video rounded-lg overflow-hidden group"
              >
                <img
                  src={img || "/placeholder.svg"}
                  alt={`Upload ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(index)}
                  className="absolute top-2 right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}

            <label className="aspect-video rounded-lg border-2 border-dashed border-border hover:border-primary cursor-pointer flex flex-col items-center justify-center gap-2 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Upload</span>
              <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Features & Specifications</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={handleAddFeature}>
            <Plus className="w-4 h-4 mr-2" />
            Add Feature
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-4 items-start"
            >
              <Input
                placeholder="Feature name (e.g., Year)"
                value={feature.key}
                onChange={(e) => handleFeatureChange(index, "key", e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="Value (e.g., 2023)"
                value={feature.value}
                onChange={(e) => handleFeatureChange(index, "value", e.target.value)}
                className="flex-1"
              />
              {features.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveFeature(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </motion.div>
          ))}
        </CardContent>
      </Card>

      {/* Submit */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : listing ? (
            "Update Listing"
          ) : (
            "Create Listing"
          )}
        </Button>
      </div>
    </form>
  )
}
