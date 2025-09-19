import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Award, Users, Phone, Mail, MapPin } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-8 text-balance">
            About Us
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6 text-balance">
            Realizing Dreams, One Home at a Time
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            Led by a team of industry experts, Propglocal is a full-service luxury real estate brokerage showcasing 
            gorgeous properties and providing a truly personalized buying or selling experience in Dubai's most 
            prestigious neighborhoods. Whether you are looking to relocate, invest, manage, lease or purchase, 
            Propglocal is a one-stop-shop for all your luxury real estate needs.
          </p>
          <div className="inline-flex items-center space-x-2 bg-secondary/10 px-6 py-3 rounded-full">
            <Award className="w-5 h-5 text-secondary" />
            <span className="text-lg font-semibold text-secondary">98% Customer Satisfaction Rating</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-primary mb-6">
              Our Commitment to Excellence
            </h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Our dedicated agents are deeply committed to serving communities to help you with your homeownership dream, 
              selling goals, and financial security. With us, buying or selling a home is more than just a transaction: 
              it's a life changing experience.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Propglocal takes great pride in the relationships we build and always works relentlessly on the client's 
              behalf to help achieve the perfect DEAL!
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                <span className="text-foreground">Exclusive access to premium high-rise apartments</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                <span className="text-foreground">Personalized service from industry experts</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                <span className="text-foreground">Comprehensive market analysis and insights</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0" />
                <span className="text-foreground">End-to-end transaction management</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="/modern-luxury-dubai-apartment-interior-with-city-v.jpg"
              alt="Luxury Dubai Apartment Interior"
              className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
            />

            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -left-6 grid grid-cols-2 gap-4">
              <Card className="bg-card shadow-lg">
                <CardContent className="py-4 px-8 text-center">
                  <Award className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-card-foreground">Award</p>
                  <p className="text-sm text-muted-foreground">Winning</p>
                </CardContent>
              </Card>
              <Card className="bg-card shadow-lg">
                <CardContent className="py-4 px-8 text-center">
                  <Users className="w-8 h-8 text-secondary mx-auto mb-2" />
                  <p className="text-2xl font-bold text-card-foreground">Expert</p>
                  <p className="text-sm text-muted-foreground">Team</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Mission */}
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
            <h3 className="text-2xl font-bold text-primary mb-6">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We are guided by a moral compass that steers us towards superior customer service. We remain anchored 
              in the principles that have been the compass of our journey. We are not just expanding; we are growing 
              roots of trust and building homes with bricks of sincerity. It's not just about being a fast growing 
              organisation; it's about combining the entrepreneurial spirit with the service that transforms a client 
              into a cherished member of our ever-expanding family.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              Welcome to a realm where real estate transcends boundaries and countless moments that transform a house into your home.
            </p>
          </Card>

          {/* Vision */}
          <Card className="p-8 bg-gradient-to-br from-secondary/5 to-primary/5 border-secondary/20">
            <h3 className="text-2xl font-bold text-secondary mb-6">Our Vision</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When thinking of an ideal life, we always start with the place that we call 'home' not just a mere house. 
              A canvas of comfort, tranquility, and a sense of warmth that echoes of laughter.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-4">
              As a real estate company, our vision goes beyond mere transactions and square footage; it's about providing 
              cherished spaces where families build their dreams and find solace. We aspire to be more than the leading 
              real estate service provider — we aim to be the heartbeat of homes, the architects of happiness.
            </p>
          </Card>
        </div>

        {/* Contact CTA */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-primary mb-4">
            Looking to sell or buy property?
          </h3>
          <p className="text-xl text-muted-foreground mb-8">
            Consult with our experts for the best deal
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg">
            Contact Now
          </Button>
        </div>
      </div>
    </section>
  )
}
