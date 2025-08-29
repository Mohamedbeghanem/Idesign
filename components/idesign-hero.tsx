"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Box, Eye, Palette, Zap, ArrowRight, Play, Star } from "lucide-react"
import Link from "next/link"
import { useMemo } from 'react'

export function IDesignHero() {
  const features = useMemo(() => [
    {
      icon: Box,
      title: "3D Modeling",
      description: "Advanced digital design and visualization",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Eye,
      title: "Virtual Reality",
      description: "Immersive treatment planning experience",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Palette,
      title: "Custom Design",
      description: "Personalized implant and restoration concepts",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: Zap,
      title: "Real-time Preview",
      description: "Instant visualization of treatment outcomes",
      gradient: "from-orange-500 to-red-500"
    },
  ], [])

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 animate-pulse"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-blue-500/30 to-cyan-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute -bottom-8 left-40 w-80 h-80 bg-gradient-to-r from-emerald-500/30 to-teal-500/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '4s' }}></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        {/* Main Hero Content */}
        <div className="text-center mb-20">
          <div className="space-y-8 max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-full border border-white/20 text-blue-200 text-sm font-medium mb-6 animate-fade-in">
              <Box className="w-4 h-4 mr-2" />
              IDesign - 3D Dental Design Division
            </div>
            
            {/* Main Title */}
            <h1 className="font-bold text-6xl lg:text-8xl text-white leading-tight animate-fade-in-up">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                3D Dental Design
              </span>
              <br />
              <span className="text-white/90">Studio</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-white/80 leading-relaxed max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Professional 3D dental design and concept development services that transform treatment planning and patient outcomes
            </p>
            
            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Button size="lg" asChild className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 px-10 py-4 text-lg font-semibold rounded-xl border-0">
                <Link href="/portfolio" className="flex items-center">
                  View Portfolio
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </Button>
              
              <Button variant="outline" size="lg" asChild className="group border-2 border-white/30 hover:bg-white/10 hover:border-white/50 transition-all duration-300 transform hover:scale-105 px-10 py-4 text-lg font-semibold rounded-xl backdrop-blur-xl">
                <Link href="/contact" className="flex items-center text-white">
                  <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Watch Demo
                </Link>
              </Button>
            </div>

            {/* Enhanced Status Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-12 pt-12 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full animate-pulse"></div>
                <span className="text-white/80 font-medium">3D Visualization</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <span className="text-white/80 font-medium">VR Experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
                <span className="text-white/80 font-medium">Real-time Preview</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Image Section */}
        <div className="flex justify-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <div className="relative max-w-4xl">
            <div className="relative group">
              {/* Main image container */}
              <div className="aspect-[16/9] rounded-3xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-1 backdrop-blur-xl">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src="/placeholder-kk841.png"
                    alt="3D dental design and visualization"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 animate-float">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Star className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Box className="w-10 h-10 text-white" />
                </div>
              </div>
            </div>
            
            {/* Enhanced Floating Stats Card */}
            <div className="absolute -bottom-12 -left-12 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
              <Card className="p-8 bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl shadow-2xl border-0 border-white/20 rounded-3xl">
                <div className="flex items-center space-x-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">500+</div>
                    <div className="text-sm text-gray-600 font-medium">3D Models</div>
                  </div>
                  <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">98%</div>
                    <div className="text-sm text-gray-600 font-medium">Accuracy</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-2xl bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 hover:bg-white/20 dark:hover:bg-gray-800/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              style={{ animationDelay: `${1.6 + index * 0.1}s` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-2xl mb-4 group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">{feature.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
