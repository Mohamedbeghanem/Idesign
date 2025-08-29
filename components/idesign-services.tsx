"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Box, Eye, Palette, Zap, Cpu, Globe, Smartphone, Monitor } from "lucide-react"
import Link from "next/link"

export function IDesignServices() {
  const services = [
    {
      icon: Box,
      title: "3D Modeling & Design",
      description: "Advanced digital design and visualization for dental implants and restorations",
      features: ["Custom implant designs", "3D visualization", "Precision modeling", "Digital workflows"],
      category: "Core"
    },
    {
      icon: Eye,
      title: "Virtual Reality Planning",
      description: "Immersive treatment planning experience with VR technology",
      features: ["VR treatment planning", "Interactive 3D models", "Patient education", "Surgical simulation"],
      category: "Innovation"
    },
    {
      icon: Palette,
      title: "Custom Design Solutions",
      description: "Personalized implant and restoration concepts tailored to patient needs",
      features: ["Patient-specific designs", "Custom aesthetics", "Functional optimization", "Material selection"],
      category: "Premium"
    },
    {
      icon: Zap,
      title: "Real-time Preview",
      description: "Instant visualization of treatment outcomes and modifications",
      features: ["Live preview", "Instant feedback", "Real-time editing", "Collaborative design"],
      category: "Technology"
    },
    {
      icon: Cpu,
      title: "AI-Powered Analysis",
      description: "Intelligent analysis and optimization of dental designs",
      features: ["AI optimization", "Predictive modeling", "Quality assurance", "Performance analysis"],
      category: "Advanced"
    },
    {
      icon: Globe,
      title: "Cloud Collaboration",
      description: "Seamless collaboration with dental teams worldwide",
      features: ["Cloud storage", "Team collaboration", "Version control", "Remote access"],
      category: "Collaboration"
    }
  ]

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 via-white to-sky-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Our Design Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive 3D design solutions that transform dental treatment planning and patient outcomes
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-gray-200/50 dark:border-gray-700/50">
              <CardHeader className="text-center pb-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 transform group-hover:scale-110">
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="flex items-center justify-center mb-2">
                  <Badge className={`${
                    service.category === "Core" ? "bg-blue-600" :
                    service.category === "Innovation" ? "bg-purple-600" :
                    service.category === "Premium" ? "bg-green-600" :
                    service.category === "Technology" ? "bg-sky-600" :
                    service.category === "Advanced" ? "bg-orange-600" :
                    "bg-indigo-600"
                  } text-white`}>
                    {service.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <Card className="p-8 bg-blue-600 text-white border-0 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Design Process?
            </h3>
            <p className="text-blue-100 mb-6">
              Experience the future of dental design with our cutting-edge 3D technology and expert team
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="lg">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Link href="/contact">Get Started</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
