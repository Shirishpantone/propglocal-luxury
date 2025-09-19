"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { useScrollAnimation, useParallax } from "@/hooks/use-scroll-animation"
import { useEffect, useState } from "react"

export function HeroSection() {
  const { ref, isVisible } = useScrollAnimation()
  const parallaxOffset = useParallax()
  const [isClient, setIsClient] = useState(false)
  const [particles, setParticles] = useState<Array<{
    left: string
    top: string
    animationDelay: string
    animationDuration: string
  }>>([])

  useEffect(() => {
    setIsClient(true)
    // Generate particles only on client side to avoid hydration mismatch
    setParticles(
      [...Array(20)].map(() => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 10}s`,
        animationDuration: `${10 + Math.random() * 20}s`,
      }))
    )
  }, [])

  return (
    <section ref={ref} id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/skyline.mp4" type="video/mp4" />
        </video>
        
        {/* Fallback image for browsers that don't support video */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-ken-burns"
          style={{
            backgroundImage: "url('/luxury-dubai-skyline-with-high-rise-apartments-at-.jpg')",
            transform: `translateY(${parallaxOffset * 0.3}px)`,
          }}
        />

        {/* Animated overlay layers for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/50 to-transparent animate-pulse-slow" />

        {/* Moving light effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-full h-32 bg-gradient-to-r from-transparent via-secondary/20 to-transparent animate-slide-right" />
          <div className="absolute top-3/4 right-0 w-full h-24 bg-gradient-to-l from-transparent via-secondary/15 to-transparent animate-slide-left" />
        </div>

        {/* Subtle texture overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-40" />
      </div>

      <div
        className={`relative z-10 container mx-auto px-4 text-center text-white transition-all duration-1000 mt-20 pb-20 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight animate-fade-in-up">
            Dubai's Most
            <span className="block text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent animate-shimmer drop-shadow-lg">
              Luxurious
            </span>
            Properties
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 text-pretty max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Discover exclusive high-rise apartments and premium real estate opportunities in the heart of Dubai's most
            prestigious neighborhoods.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-secondary/25 group"
            >
              Explore Properties
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg bg-white/10 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 hover:shadow-2xl group"
            >
              <Play className="mr-2 w-5 h-5 transition-transform group-hover:scale-110" />
              Watch Tour
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
            {[
              { number: "500+", label: "Luxury Properties", delay: "animation-delay-600" },
              { number: "15+", label: "Years Experience", delay: "animation-delay-800" },
              { number: "98%", label: "Client Satisfaction", delay: "animation-delay-1000" },
            ].map((stat, index) => (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 hover:border-secondary/30 transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-in-up ${stat.delay}`}
              >
                <h3 className="text-3xl font-bold text-secondary mb-2 bg-gradient-to-r from-secondary to-secondary/80 bg-clip-text text-transparent">
                  {stat.number}
                </h3>
                <p className="text-white/90">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {isClient && particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-secondary/30 rounded-full animate-float"
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.animationDelay,
              animationDuration: particle.animationDuration,
            }}
          />
        ))}
      </div>
    </section>
  )
}
