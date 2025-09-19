"use client"

import { motion } from "framer-motion"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Home, TrendingUp, Settings, Briefcase, MapPin } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const services = [
  {
    icon: Home,
    title: "Residential Real Estate",
    description:
      "Welcome to our Residential Real Estate Services, where your dream luxury home in Dubai awaits. Discover an extensive portfolio of ultra-premium villas, penthouses, and high-rise apartments in Dubai's most prestigious neighborhoods.",
    features: [
      "Exclusive Luxury Properties",
      "Personalized Home Search",
      "Expert Market Guidance",
      "Seamless Transaction Process",
    ],
    details: "Find your sanctuary in Dubai's most coveted addresses with our Residential Real Estate services.",
    image: "/luxury-residential-real-estate-service.jpg",
  },
  {
    icon: Building2,
    title: "Commercial Real Estate",
    description:
      "Explore limitless possibilities with our Commercial Real Estate Services in Dubai. Whether you're seeking prime office towers, luxury retail spaces, or industrial facilities, we leverage our expertise to match your business aspirations.",
    features: [
      "Prime Business Locations",
      "Customized Commercial Spaces",
      "Strategic Market Insights",
      "Proven Investment Track Record",
    ],
    details: "Elevate your business presence with our Commercial Real Estate solutions in Dubai's thriving economy.",
    image: "/luxury-commercial-real-estate-service.jpg",
  },
  {
    icon: TrendingUp,
    title: "Off-Plan Properties",
    description:
      "Embark on a journey of future possibilities with our Off-Plan Property Services. Discover avant-garde developments and invest in projects that promise exceptional returns in Dubai's dynamic luxury market.",
    features: [
      "Exclusive Off-Plan Projects",
      "Investment Consultation",
      "Early Access to Developments",
      "ROI-Focused Strategies",
    ],
    details: "Invest wisely in Dubai's future with our Off-Plan Property expertise and insider access.",
    image: "/luxury-off-plan-properties-service.jpg",
  },
  {
    icon: Settings,
    title: "Property Management",
    description:
      "Experience effortless property ownership with our comprehensive Property Management Services. Our dedicated team ensures your luxury investment is impeccably maintained, maximizing its value and potential.",
    features: [
      "Full-Service Luxury Management",
      "Premium Tenant Relations",
      "Proactive Maintenance",
      "Detailed Financial Reporting",
    ],
    details: "Let us manage your property portfolio while you enjoy the rewards of Dubai real estate ownership.",
    image: "/luxury-property-management-service.jpg",
  },
  {
    icon: Briefcase,
    title: "Investment Advisory",
    description:
      "Navigate Dubai's luxury real estate market with confidence through our Investment Advisory Services. Our experts provide strategic guidance, market analysis, and portfolio optimization for discerning investors.",
    features: [
      "Strategic Investment Planning",
      "Market Analysis & Trends",
      "Portfolio Diversification",
      "Risk Assessment & Mitigation",
    ],
    details: "Maximize your returns with our expert investment advisory services in Dubai's premium market.",
    image: "/luxury-investment-advisory-service.jpg",
  },
  {
    icon: MapPin,
    title: "Relocation Services",
    description:
      "Seamlessly transition to Dubai's luxury lifestyle with our comprehensive Relocation Services. From finding the perfect home to settling into your new community, we handle every detail of your move.",
    features: [
      "Personalized Relocation Planning",
      "Community Integration Support",
      "Lifestyle Matching Services",
      "Ongoing Settlement Assistance",
    ],
    details: "Make Dubai your home with our white-glove relocation services designed for discerning clients.",
    image: "/luxury-relocation-services-service.jpg",
  },
]

export default function ServicesPage() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[url('/luxury-dubai-skyline-at-sunset.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/90"></div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                Premium
              </span>{" "}
              Services
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto text-pretty">
              Discover unparalleled luxury real estate services tailored for Dubai's most discerning clients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-4" ref={ref}>
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:gap-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 bg-white/80 backdrop-blur-sm overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid lg:grid-cols-2 gap-0">
                      {/* Content Side */}
                      <div className="p-12 lg:p-16 space-y-8">
                        <div className="flex items-center gap-4">
                          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white group-hover:scale-110 transition-transform duration-300">
                            <service.icon className="w-8 h-8" />
                          </div>
                          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900">{service.title}</h2>
                        </div>

                        <p className="text-lg text-slate-600 leading-relaxed text-pretty">{service.description}</p>

                        <div className="space-y-4">
                          <h3 className="text-xl font-semibold text-slate-900">Key Features:</h3>
                          <ul className="space-y-3">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center gap-3 text-slate-700">
                                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500"></div>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <p className="text-slate-800 font-medium text-pretty">{service.details}</p>

                        <Button
                          asChild
                          className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                        >
                          <Link href="/contact">TALK TO OUR EXPERT</Link>
                        </Button>
                      </div>

                      {/* Image Side */}
                      <div className="relative min-h-[400px] lg:min-h-[600px]">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-slate-800/40 z-10"></div>
                        <div
                          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                          style={{
                            backgroundImage: `url('${service.image}')`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-r from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-balance">
              Looking to sell or buy luxury property?
            </h2>
            <p className="text-xl text-slate-300 mb-8 text-pretty">
              Consult with our experts for the best deals in Dubai's premium real estate market
            </p>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white px-12 py-6 text-xl font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/contact">Contact Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </main>
  )
}
