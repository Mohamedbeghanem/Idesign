import { IDesignHero } from "@/components/idesign-hero"
import { IDesignServices } from "@/components/idesign-services"
import { IDesignProcess } from "@/components/idesign-process"
import { IDesignPortfolio } from "@/components/idesign-portfolio"
import { IDesignTechnology } from "@/components/idesign-technology"
import { ContactInfo } from "@/components/contact-info"
import { Footer } from "@/components/footer"

export default function IDesignHomePage() {
  return (
    <main className="min-h-screen">
      {/* IDesign Hero Section */}
      <IDesignHero />
      
      {/* IDesign Services Section */}
      <IDesignServices />
      
      {/* IDesign Process Section */}
      <IDesignProcess />
      
      {/* IDesign Portfolio Section */}
      <IDesignPortfolio />
      
      {/* IDesign Technology Section */}
      <IDesignTechnology />
      
      {/* Contact Information */}
      <ContactInfo />
      
      {/* Footer */}
      <Footer />
    </main>
  )
}
