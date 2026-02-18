import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { Flame, Truck, ShieldCheck, Factory, Home as HomeIcon, ChefHat, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary pt-16 pb-32 lg:pt-32 lg:pb-48">
        {/* Abstract Background Shapes */}
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground border border-secondary/30 mb-6 font-semibold text-sm">
                <Flame className="w-4 h-4 text-secondary fill-secondary" />
                <span>India's Trusted LPG Partner</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
                Fueling your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-300">
                  Home & Future
                </span>
              </h1>
              
              <p className="text-lg text-blue-100 mb-8 max-w-lg leading-relaxed">
                Safe, reliable, and efficient LPG solutions for domestic, commercial, and industrial needs. Experience the difference with Yes GAS.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking">
                  <Button size="lg" className="bg-secondary hover:bg-orange-600 text-white border-0 shadow-lg shadow-orange-900/20 text-lg h-14 px-8 rounded-full">
                    Book New Connection
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="text-primary-foreground border-white/20 hover:bg-white/10 text-lg h-14 px-8 rounded-full">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-transparent opacity-50 rounded-3xl z-10 mix-blend-multiply" />
              {/* Using a placeholder Unsplash image for a gas flame/energy concept */}
              {/* gas flame blue fire energy */}
              <img 
                src="https://pixabay.com/get/g3834866d2209b45e40d96c69fe8b76575030f7283e91986a839a0233ba25c7b0949fd99cf7bb5fbe84906dc0a8a38d6b38d364d9871902f849e0585e59bc22f6_1280.jpg" 
                alt="Blue Gas Flame" 
                className="rounded-3xl shadow-2xl border-8 border-white/10 w-full h-[600px] object-cover animate-float"
              />
              
              {/* Floating Stat Card */}
              <div className="absolute bottom-10 left-10 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl z-20 max-w-xs border border-white/50">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <ShieldCheck className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Safety Guaranteed</p>
                    <p className="text-xl font-bold text-gray-900">100% Certified</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">Our Premium Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">We provide tailored LPG solutions designed to meet the unique energy requirements of every sector.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="Domestic LPG"
              description="Safe and efficient cooking gas solutions for your home kitchen. 12kg and 15kg cylinders available."
              icon={<HomeIcon className="w-6 h-6" />}
              delay={0}
            />
            <ServiceCard 
              title="Commercial LPG"
              description="High-performance cylinders for hotels, restaurants, and caterers. 19kg and 33kg options."
              icon={<ChefHat className="w-6 h-6" />}
              delay={100}
            />
            <ServiceCard 
              title="Industrial Solutions"
              description="Bulk LPG supply and installation for manufacturing units and industrial plants."
              icon={<Factory className="w-6 h-6" />}
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* Features/Why Choose Us */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              {/* industrial gas plant pipes */}
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
                alt="Industrial Gas Plant"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-8 -right-8 bg-secondary p-8 rounded-2xl shadow-lg hidden md:block">
                <p className="text-5xl font-bold text-white font-display">10k+</p>
                <p className="text-orange-100 font-medium mt-1">Happy Customers</p>
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">Why Choose Yes GAS?</h2>
              <p className="text-gray-600 mb-8 text-lg">
                We are committed to providing uninterrupted energy supply with the highest safety standards in the industry.
              </p>
              
              <ul className="space-y-6">
                {[
                  "24/7 Emergency Support & Maintenance",
                  "Timely Delivery & Quick Installation",
                  "Transparent Pricing with No Hidden Costs",
                  "ISO Certified Safety Standards"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-gray-800 font-medium text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="mt-10">
                <Link href="/about">
                  <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 py-6 text-base shadow-lg shadow-primary/25">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Flame className="w-64 h-64 text-white" />
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Ready to switch to Yes GAS?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Experience reliable service and premium support. Book your new connection today in just a few clicks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-secondary hover:bg-orange-600 text-white font-bold h-14 px-10 rounded-full shadow-xl">
                Get New Connection
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-bold h-14 px-10 rounded-full">
                Talk to Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
