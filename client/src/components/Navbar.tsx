import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Flame, Phone } from "lucide-react";
import logoImg from "@assets/WhatsApp_Image_2026-02-15_at_19.10.23_1771162866244.jpeg";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/booking", label: "Book Now" },
    { href: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group cursor-pointer">
            <div className="relative h-12 w-12 overflow-hidden rounded-lg shadow-md group-hover:shadow-lg transition-all duration-300">
              <img src={logoImg} alt="Yes GAS Logo" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-display font-bold text-primary tracking-tight leading-none group-hover:text-secondary transition-colors">
                Yes GAS
              </span>
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                Reliable Energy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`
                  px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200
                  ${isActive(link.href) 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-gray-600 hover:text-primary hover:bg-gray-50"}
                `}
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-4 pl-4 border-l border-gray-200">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-secondary font-bold hover:text-orange-600 transition-colors">
                <div className="bg-secondary/10 p-2 rounded-full">
                  <Phone className="w-4 h-4 text-secondary" />
                </div>
                <span className="hidden lg:inline">Call Us</span>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg animate-in slide-in-from-top-5">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`
                  block px-4 py-3 rounded-xl text-base font-semibold transition-all
                  ${isActive(link.href)
                    ? "bg-primary text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-50 hover:text-primary"}
                `}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-100">
               <a href="tel:+919876543210" className="flex items-center justify-center gap-2 w-full bg-secondary/10 py-3 rounded-xl text-secondary font-bold">
                 <Phone className="w-4 h-4" /> Call Support
               </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
