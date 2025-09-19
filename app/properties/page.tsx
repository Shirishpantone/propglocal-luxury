import { Header } from "@/components/header"
import { PropertiesSection } from "@/components/properties-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function PropertiesPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-20">
        <PropertiesSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  )
}
