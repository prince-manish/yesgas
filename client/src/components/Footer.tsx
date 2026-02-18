import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone, Flame } from "lucide-react";
import logoImg from "@assets/WhatsApp_Image_2026-02-15_at_19.10.23_1771162866244.jpeg";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 overflow-hidden rounded-lg bg-white p-0.5">
                <img src={logoImg} alt="Yes GAS" className="h-full w-full object-cover rounded-md" />
              </div>
              <span className="text-2xl font-display font-bold text-white">Yes GAS</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Fueling homes and industries with safe, reliable, and efficient LPG solutions. Your trusted partner in energy.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-secondary transition-colors group">
                <Facebook className="w-4 h-4 text-slate-400 group-hover:text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-secondary transition-colors group">
                <Twitter className="w-4 h-4 text-slate-400 group-hover:text-white" />
              </a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-secondary transition-colors group">
                <Instagram className="w-4 h-4 text-slate-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Quick Links</h3>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Services", href: "/services" },
                { label: "Book Connection", href: "/booking" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-slate-400 hover:text-white hover:translate-x-1 transition-all inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Our Services</h3>
            <ul className="space-y-4">
              <li className="text-slate-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-slate-600" /> Domestic LPG
              </li>
              <li className="text-slate-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-slate-600" /> Commercial LPG
              </li>
              <li className="text-slate-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-slate-600" /> Industrial Solutions
              </li>
              <li className="text-slate-400 flex items-center gap-2">
                <Flame className="w-4 h-4 text-slate-600" /> Safety Inspections
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-secondary">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <span>123 Gas Pipeline Road, Energy District, Industrial Area, City - 560001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-secondary shrink-0" />
                <span>support@yesgas.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} Yes GAS. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
