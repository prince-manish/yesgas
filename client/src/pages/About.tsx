import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Users, Shield, Award, Target } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar />
      
      {/* Header */}
      <div className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-display font-bold text-gray-900 mb-6">About Yes GAS</h1>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto">
            Pioneering safe and sustainable energy solutions for a brighter tomorrow.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
               {/* team working on gas pipeline */}
               <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=800" 
                alt="Our Team" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="space-y-8">
              <div>
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Mission</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To provide accessible, affordable, and clean energy to every household and business. We strive to set the benchmark for safety and customer service in the LPG distribution industry.
                </p>
              </div>
              
              <div>
                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Our Vision</h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the nation's most trusted energy partner, driving industrial growth and domestic comfort through innovation and unwavering commitment to quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Core Values</h2>
            <p className="text-blue-100 max-w-2xl mx-auto">The principles that guide every decision we make.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <Shield className="w-10 h-10 text-secondary mb-6" />
              <h3 className="text-xl font-bold mb-3">Safety First</h3>
              <p className="text-blue-100">We never compromise on safety. Every cylinder and connection undergoes rigorous checks.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <Users className="w-10 h-10 text-secondary mb-6" />
              <h3 className="text-xl font-bold mb-3">Customer Centric</h3>
              <p className="text-blue-100">Your comfort is our priority. Our support team is always ready to assist you.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
              <Award className="w-10 h-10 text-secondary mb-6" />
              <h3 className="text-xl font-bold mb-3">Integrity</h3>
              <p className="text-blue-100">We believe in transparent business practices and honest relationships with our partners.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
