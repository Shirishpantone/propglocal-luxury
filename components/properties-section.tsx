"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square, ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function PropertiesSection() {
  const { ref, isVisible } = useScrollAnimation()

  const properties = [
    {
      id: 1,
      title: "Burj Khalifa Penthouse",
      location: "Downtown Dubai",
      price: "AED 25,000,000",
      image: "/luxury-penthouse-dubai-burj-khalifa-view.jpg",
      beds: 4,
      baths: 5,
      sqft: "4,500",
      type: "Penthouse",
      status: "For Sale",
    },
    {
      id: 2,
      title: "Marina Heights Apartment",
      location: "Dubai Marina",
      price: "AED 3,500,000",
      image: "/modern-luxury-apartment-dubai-marina-high-rise.jpg",
      beds: 3,
      baths: 3,
      sqft: "2,200",
      type: "Apartment",
      status: "For Sale",
    },
    {
      id: 3,
      title: "Palm Jumeirah Villa",
      location: "Palm Jumeirah",
      price: "AED 180,000/month",
      image: "/luxury-villa-palm-jumeirah-dubai-waterfront.jpg",
      beds: 5,
      baths: 6,
      sqft: "6,000",
      type: "Villa",
      status: "For Rent",
    },
    {
      id: 4,
      title: "Business Bay Tower",
      location: "Business Bay",
      price: "AED 2,800,000",
      image: "/luxury-high-rise-apartment-business-bay-dubai-skyl.jpg",
      beds: 2,
      baths: 3,
      sqft: "1,800",
      type: "Apartment",
      status: "For Sale",
    },
    {
      id: 5,
      title: "DIFC Executive Suite",
      location: "DIFC",
      price: "AED 4,200,000",
      image: "/executive-luxury-apartment-difc-dubai-modern-inter.jpg",
      beds: 3,
      baths: 4,
      sqft: "2,500",
      type: "Apartment",
      status: "For Sale",
    },
    {
      id: 6,
      title: "Jumeirah Beach Residence",
      location: "JBR",
      price: "AED 220,000/month",
      image: "/beachfront-luxury-apartment-jbr-dubai-ocean-view.jpg",
      beds: 4,
      baths: 4,
      sqft: "3,200",
      type: "Apartment",
      status: "For Rent",
    },
  ]

  return (
    <section ref={ref} id="properties" className="py-20 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-primary/5 to-transparent opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">Featured Luxury Properties</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Discover our handpicked selection of Dubai's most exclusive properties, from stunning penthouses to
            waterfront villas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <Card
              key={property.id}
              className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 border-border hover:border-secondary/20 transform hover:scale-105 hover:-translate-y-2 animate-fade-in-up ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={property.image || "/placeholder.svg"}
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-4 left-4">
                  <Badge
                    className={`${property.status === "For Sale" ? "bg-secondary" : "bg-primary"} text-white shadow-lg`}
                  >
                    {property.status}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="outline" className="bg-white/90 text-foreground border-white backdrop-blur-sm">
                    {property.type}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6 bg-gradient-to-b from-background to-background/95">
                <div className="flex items-center text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{property.location}</span>
                </div>

                <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                  {property.title}
                </h3>

                <div className="text-2xl font-bold text-secondary mb-4 bg-gradient-to-r from-secondary to-secondary/80 bg-clip-text text-transparent">
                  {property.price}
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Bed className="w-4 h-4 mr-1" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center">
                    <Bath className="w-4 h-4 mr-1" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center">
                    <Square className="w-4 h-4 mr-1" />
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>

                <Button className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-300 hover:shadow-lg group">
                  View Details
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div
          className={`text-center mt-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transform hover:scale-105 transition-all duration-300 hover:shadow-xl group"
          >
            View All Properties
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
