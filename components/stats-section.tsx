export function StatsSection() {
  const stats = [
    { number: "500+", label: "Properties Sold", description: "Luxury units delivered" },
    { number: "15+", label: "Years Experience", description: "In Dubai real estate" },
    { number: "98%", label: "Client Satisfaction", description: "Happy customers" },
    { number: "50+", label: "Premium Locations", description: "Across Dubai" },
  ]

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Trusted by Dubai's Elite</h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto text-pretty">
            Our track record speaks for itself. We've helped hundreds of clients find their dream properties in Dubai's
            most exclusive neighborhoods.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-secondary mb-2">{stat.number}</div>
              <div className="text-xl font-semibold mb-2">{stat.label}</div>
              <div className="text-primary-foreground/70">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
