import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X } from 'lucide-react'
import logo from '../assets/Keyd-logo.PNG'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={logo} 
              alt="Keyd Solutions" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Home
            </a>
            <a href="#about" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              About Us
            </a>
            <a href="#services" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Our Services
            </a>
            <a href="#case-studies" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Case Studies
            </a>
            <a href="#courses" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Courses
            </a>
            <a href="#contact" className="text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors">
              Contact Us
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              Login
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="text-gray-700"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200">
              <a href="#home" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                Home
              </a>
              <a href="#about" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                About Us
              </a>
              <a href="#services" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                Our Services
              </a>
              <a href="#case-studies" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                Case Studies
              </a>
              <a href="#courses" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                Courses
              </a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 block px-3 py-2 text-base font-medium">
                Contact Us
              </a>
              <div className="px-3 py-2">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Login
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
