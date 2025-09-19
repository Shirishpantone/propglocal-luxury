import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ahmed Al-Rashid",
      role: "CEO, Emirates Holdings",
      image: "/professional-middle-eastern-businessman-portrait.jpg",
      rating: 5,
      text: "Propglocal exceeded all expectations. Their expertise in Dubai's luxury market is unmatched, and they found us the perfect penthouse in Downtown Dubai.",
    },
    {
      name: "Sarah Johnson",
      role: "International Investor",
      image: "/professional-businesswoman-portrait.png",
      rating: 5,
      text: "The team's professionalism and deep market knowledge made our property investment journey seamless. Highly recommend for luxury real estate.",
    },
    {
      name: "Mohammed Hassan",
      role: "Property Developer",
      image: "/arab-businessman-portrait.png",
      rating: 5,
      text: "Working with Propglocal was exceptional. They understand the nuances of Dubai's high-end market and delivered results beyond our expectations.",
    },
    {
      name: "Elena Rodriguez",
      role: "Luxury Consultant",
      image: "/professional-woman-consultant-portrait.jpg",
      rating: 5,
      text: "Their attention to detail and personalized service is remarkable. They helped us secure a stunning Marina apartment with incredible views.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with
            Propglocal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="relative overflow-hidden hover:shadow-xl transition-all duration-300 border-border hover:border-secondary/20"
            >
              <CardContent className="p-8">
                <Quote className="w-12 h-12 text-secondary/20 mb-4" />

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-current" />
                  ))}
                </div>

                <p className="text-lg text-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>

                <div className="flex items-center">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
