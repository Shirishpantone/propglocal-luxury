import { Header } from "@/components/header"
import { AboutSection } from "@/components/about-section"
import { StatsSection } from "@/components/stats-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <AboutSection />
        <StatsSection />
        <TestimonialsSection />
        
        {/* Contact Information Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Contact Us</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get in touch with our expert team for personalized real estate consultation
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <MapPin className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">Address</h3>
                  <p className="text-muted-foreground">
                    Business Bay, Dubai<br />
                    United Arab Emirates
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Mail className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">Email</h3>
                  <p className="text-muted-foreground">
                    info@propglocal.com
                  </p>
                </CardContent>
              </Card>
              
              <Card className="text-center p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Phone className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">Phone</h3>
                  <p className="text-muted-foreground">
                    +971 50 123 4567
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
