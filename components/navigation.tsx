"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Sparkles } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl border-b border-white/20 dark:border-gray-700/20 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-blue-500/25 transition-all duration-300 transform group-hover:scale-110">
                <span className="text-white font-bold text-lg">I</span>
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-pulse"></div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">IDesign</span>
              <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link href="/about" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              About
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link href="/services" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              Services
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link href="/portfolio" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              Portfolio
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link href="/process" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              Process
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-teal-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link href="/technology" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              Technology
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-orange-400 to-red-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            <Link href="/contact" className="relative group text-white/90 hover:text-white transition-colors duration-300">
              Contact
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full transition-all duration-300"></div>
            </Link>
            
            {/* Contact Info */}
            <div className="flex items-center space-x-3 ml-8 p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-white">+213 770 844 572</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 px-6 py-3 rounded-xl border-0">
              <Link href="/contact" className="flex items-center">
                Get Started
                <Sparkles className="w-4 h-4 ml-2 group-hover:rotate-12 transition-transform duration-300" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 rounded-2xl text-white hover:bg-white/10 transition-all duration-300 border border-white/20"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mb-6">
            <div className="px-4 py-6 space-y-3 bg-white/10 dark:bg-gray-900/10 backdrop-blur-2xl rounded-2xl border border-white/20 dark:border-gray-700/20">
              <Link
                href="/about"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="/services"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/portfolio"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Portfolio
              </Link>
              <Link
                href="/process"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Process
              </Link>
              <Link
                href="/technology"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Technology
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-3 rounded-xl text-white/90 hover:text-white hover:bg-white/10 transition-all duration-300"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              
              {/* Mobile Contact Info */}
              <div className="px-4 py-3">
                <div className="flex items-center space-x-3 p-3 bg-white/10 rounded-xl border border-white/20">
                  <Phone className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm font-medium text-white">+213 770 844 572</span>
                </div>
              </div>
              
              {/* Mobile CTA */}
              <div className="px-4">
                <Button asChild className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 py-3 rounded-xl border-0">
                  <Link href="/contact" className="flex items-center justify-center">
                    Get Started
                    <Sparkles className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
