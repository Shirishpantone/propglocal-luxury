"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building, Key, TrendingUp, Shield, Home, Briefcase } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function ServicesSection() {
  const { ref, isVisible } = useScrollAnimation()

  const services = [
    {
      icon: Building,
      title: "Luxury Sales",
      description: "Exclusive access to Dubai's most prestigious high-rise apartments and penthouses.",
      features: ["Premium locations", "Exclusive listings", "Expert negotiation"],
    },
    {
      icon: Key,
      title: "Premium Rentals",
      description: "Find the perfect luxury rental property in Dubai's most sought-after neighborhoods.",
      features: ["Furnished options", "Flexible terms", "Concierge service"],
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description: "Strategic guidance for maximizing returns on Dubai real estate investments.",
      features: ["Market analysis", "ROI projections", "Portfolio optimization"],
    },
    {
      icon: Shield,
      title: "Property Management",
      description: "Comprehensive management services for your luxury property portfolio.",
      features: ["24/7 support", "Maintenance", "Tenant screening"],
    },
    {
      icon: Home,
      title: "Off-Plan Properties",
      description: "Early access to Dubai's most exciting new luxury developments.",
      features: ["Pre-launch access", "Payment plans", "Construction updates"],
    },
    {
      icon: Briefcase,
      title: "Commercial Real Estate",
      description: "Premium office spaces and commercial properties in Dubai's business districts.",
      features: ["Prime locations", "Flexible spaces", "Business support"],
    },
  ]

  return (
    <section ref={ref} id="services" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%22100%22 height%3D%22100%22 viewBox%3D%220 0 100 100%22 xmlns%3D%22http://www.w3.org/2000/svg%22%3E%3Cg fill%3D%22none%22 fillRule%3D%22evenodd%22%3E%3Cg fill%3D%22%23000000%22 fillOpacity%3D%220.015%22%3E%3Cpath d%3D%22M50 50c13.807 0 25-11.193 25-25S63.807 0 50 0 25 11.193 25 25s11.193 25 25 25zm0 25c13.807 0 25-11.193 25-25S63.807 50 50 50s-25 11.193-25 25 11.193 25 25 25z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-40"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
            Comprehensive Luxury Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            From exclusive sales to premium rentals, we offer a complete suite of services designed to meet the unique
            needs of Dubai's luxury real estate market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 border-border hover:border-secondary/20 transform hover:scale-105 hover:-translate-y-2 bg-gradient-to-br from-background to-background/80 backdrop-blur-sm animate-fade-in-up ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary/10 to-secondary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-secondary/20 group-hover:to-secondary/30 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <service.icon className="w-8 h-8 text-secondary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <CardTitle className="text-2xl font-bold text-card-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-foreground group-hover:text-primary/80 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3 flex-shrink-0 group-hover:scale-125 group-hover:bg-primary transition-all duration-300"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-secondary group-hover:text-secondary-foreground group-hover:border-secondary transition-all duration-300 bg-transparent hover:shadow-lg transform hover:scale-105"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
