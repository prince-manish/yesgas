import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useProducts } from "@/hooks/use-products";
import { Flame, ArrowRight, Loader2 } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const { data: products, isLoading } = useProducts();

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <Navbar />

      <div className="bg-primary py-24 text-center">
        <h1 className="text-5xl font-display font-bold text-white mb-6">Our Services & Products</h1>
        <p className="text-xl text-blue-100 max-w-2xl mx-auto px-4">
          Comprehensive LPG solutions for every need - from domestic kitchens to industrial furnaces.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Render products from DB if available, else show static content as fallback/demo */}
            {products && products.length > 0 ? (
              products.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all group">
                  <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <Flame className="w-16 h-16 text-slate-300" />
                    )}
                    <div className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                      {product.type}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-sm font-semibold text-primary mb-4">{product.capacity}</p>
                    <p className="text-gray-500 mb-6">{product.description}</p>
                    <Link href="/booking">
                      <button className="w-full py-3 rounded-xl bg-slate-50 text-primary font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                        Book Now <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              // Fallback Static Content if DB is empty
              <>
                <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all group">
                   <div className="h-48 bg-orange-50 relative overflow-hidden flex items-center justify-center">
                     <Flame className="w-20 h-20 text-orange-200" />
                     <div className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Domestic</div>
                   </div>
                   <div className="p-6">
                     <h3 className="text-xl font-bold text-gray-900 mb-2">12kg Domestic Cylinder</h3>
                     <p className="text-sm font-semibold text-primary mb-4">Ideal for families</p>
                     <p className="text-gray-500 mb-6">Standard size domestic LPG cylinder perfect for household cooking needs. Safe and reliable.</p>
                     <Link href="/booking">
                       <button className="w-full py-3 rounded-xl bg-slate-50 text-primary font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                         Book Now <ArrowRight className="w-4 h-4" />
                       </button>
                     </Link>
                   </div>
                 </div>

                 <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all group">
                   <div className="h-48 bg-blue-50 relative overflow-hidden flex items-center justify-center">
                     <Flame className="w-20 h-20 text-blue-200" />
                     <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Commercial</div>
                   </div>
                   <div className="p-6">
                     <h3 className="text-xl font-bold text-gray-900 mb-2">19kg Commercial Cylinder</h3>
                     <p className="text-sm font-semibold text-primary mb-4">For Hotels & Restaurants</p>
                     <p className="text-gray-500 mb-6">High-capacity cylinders designed for commercial kitchens, catering services, and small industries.</p>
                     <Link href="/booking">
                       <button className="w-full py-3 rounded-xl bg-slate-50 text-primary font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                         Book Now <ArrowRight className="w-4 h-4" />
                       </button>
                     </Link>
                   </div>
                 </div>

                 <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-xl transition-all group">
                   <div className="h-48 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                     <Flame className="w-20 h-20 text-slate-300" />
                     <div className="absolute top-4 right-4 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Industrial</div>
                   </div>
                   <div className="p-6">
                     <h3 className="text-xl font-bold text-gray-900 mb-2">33kg / 47.5kg Industrial</h3>
                     <p className="text-sm font-semibold text-primary mb-4">Heavy Duty Usage</p>
                     <p className="text-gray-500 mb-6">Bulk supply for manufacturing units, factories, and large-scale industrial applications.</p>
                     <Link href="/booking">
                       <button className="w-full py-3 rounded-xl bg-slate-50 text-primary font-bold hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2">
                         Book Now <ArrowRight className="w-4 h-4" />
                       </button>
                     </Link>
                   </div>
                 </div>
              </>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
