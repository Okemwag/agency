"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import type { ListingType } from "@/lib/types"
import { formatPrice } from "@/lib/data"

interface ListingFiltersProps {
  type: ListingType
  onFilterChange: (filters: FilterState) => void
  filters: FilterState
}

export interface FilterState {
  search: string
  category: string
  location: string
  minPrice: number
  maxPrice: number
  sortBy: string
}

const vehicleCategories = [
  { value: "all", label: "All Vehicles" },
  { value: "car", label: "Cars" },
  { value: "suv", label: "SUVs" },
  { value: "motorcycle", label: "Motorcycles" },
  { value: "truck", label: "Trucks" },
]

const propertyCategories = [
  { value: "all", label: "All Properties" },
  { value: "house", label: "Houses" },
  { value: "apartment", label: "Apartments" },
  { value: "land", label: "Land" },
  { value: "rental", label: "Rentals" },
]

const locations = [
  { value: "all", label: "All Locations" },
  { value: "nairobi", label: "Nairobi" },
  { value: "mombasa", label: "Mombasa" },
  { value: "kisumu", label: "Kisumu" },
  { value: "nakuru", label: "Nakuru" },
  { value: "nanyuki", label: "Nanyuki" },
]

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
]

export function ListingFilters({ type, onFilterChange, filters }: ListingFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const categories = type === "vehicle" ? vehicleCategories : propertyCategories
  const maxPriceLimit = type === "vehicle" ? 20000000 : 100000000

  const updateFilter = (key: keyof FilterState, value: string | number) => {
    onFilterChange({ ...filters, [key]: value })
  }

  const resetFilters = () => {
    onFilterChange({
      search: "",
      category: "all",
      location: "all",
      minPrice: 0,
      maxPrice: maxPriceLimit,
      sortBy: "newest",
    })
  }

  const hasActiveFilters =
    filters.search ||
    filters.category !== "all" ||
    filters.location !== "all" ||
    filters.minPrice > 0 ||
    filters.maxPrice < maxPriceLimit

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div className="space-y-2">
        <Label>Category</Label>
        <Select value={filters.category} onValueChange={(value) => updateFilter("category", value)}>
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

      {/* Location */}
      <div className="space-y-2">
        <Label>Location</Label>
        <Select value={filters.location} onValueChange={(value) => updateFilter("location", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Select location" />
          </SelectTrigger>
          <SelectContent>
            {locations.map((loc) => (
              <SelectItem key={loc.value} value={loc.value}>
                {loc.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <Label>Price Range</Label>
        <div className="px-2">
          <Slider
            value={[filters.minPrice, filters.maxPrice]}
            max={maxPriceLimit}
            step={100000}
            onValueChange={([min, max]) => {
              onFilterChange({ ...filters, minPrice: min, maxPrice: max })
            }}
            className="[&>span:first-child]:bg-primary"
          />
        </div>
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{formatPrice(filters.minPrice)}</span>
          <span>{formatPrice(filters.maxPrice)}</span>
        </div>
      </div>

      {/* Sort By */}
      <div className="space-y-2">
        <Label>Sort By</Label>
        <Select value={filters.sortBy} onValueChange={(value) => updateFilter("sortBy", value)}>
          <SelectTrigger>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button variant="outline" onClick={resetFilters} className="w-full bg-transparent">
          <X className="w-4 h-4 mr-2" />
          Reset Filters
        </Button>
      )}
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={`Search ${type === "vehicle" ? "vehicles" : "properties"}...`}
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Desktop Filters */}
        <div className="hidden lg:flex gap-4 items-center">
          <Select value={filters.category} onValueChange={(value) => updateFilter("category", value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value} value={cat.value}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.location} onValueChange={(value) => updateFilter("location", value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc.value} value={loc.value}>
                  {loc.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.sortBy} onValueChange={(value) => updateFilter("sortBy", value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Mobile Filter Button */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden relative bg-transparent">
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filters
              {hasActiveFilters && <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active Filters Tags */}
      {hasActiveFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="flex flex-wrap gap-2 mt-4"
        >
          {filters.category !== "all" && (
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full flex items-center gap-1">
              {categories.find((c) => c.value === filters.category)?.label}
              <button onClick={() => updateFilter("category", "all")} className="ml-1 hover:text-primary/80">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.location !== "all" && (
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full flex items-center gap-1">
              {locations.find((l) => l.value === filters.location)?.label}
              <button onClick={() => updateFilter("location", "all")} className="ml-1 hover:text-primary/80">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}
