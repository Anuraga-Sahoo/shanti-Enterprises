
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { BRANDS, PRODUCTS } from '../types';
import { ArrowRight, TrendingUp } from 'lucide-react';

const Categories: React.FC = () => {
  const navigate = useNavigate();

  const brandImages: Record<string, string> = {
    "Astaberry": "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400",
    "Yuthika": "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=400",
    "L'Oreal": "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400",
    "Lotus": "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400"
  };

  const trendingProducts = PRODUCTS.filter(p => p.isTrending).slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Browse by Brand</h1>
        <p className="text-gray-400">Select a brand to view its exclusive collection</p>
      </motion.div>

      {/* Brands Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {BRANDS.map((brand, i) => (
          <motion.div
            key={brand}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(`/products?brand=${brand}`)}
            className="cursor-pointer"
          >
            <GlassCard className="h-64 relative overflow-hidden group" hoverEffect>
              <img 
                src={brandImages[brand] || "https://picsum.photos/400/300"} 
                alt={brand} 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full">
                 <h2 className="text-3xl font-bold mb-2 text-white">{brand}</h2>
                 <div className="flex items-center gap-2 text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                    <span>View Products</span> <ArrowRight size={16}/>
                 </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Direct to Trending Products Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex items-center gap-2 mb-8">
           <TrendingUp className="text-yellow-400" size={28} />
           <h2 className="text-3xl font-bold">Trading on Market</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {trendingProducts.map((product) => (
             <div key={product.id} onClick={() => navigate(`/product/${product.id}`)} className="cursor-pointer">
                 <GlassCard className="p-4 flex gap-4 cursor-pointer group h-full" hoverEffect>
                    <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                       <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col justify-center flex-grow">
                       <span className="text-xs text-pink-400 font-mono mb-1">{product.brand}</span>
                       <h3 className="font-bold text-lg leading-tight mb-2 group-hover:text-pink-300 transition-colors">{product.name}</h3>
                       <div className="flex justify-between items-center mt-auto">
                          <span className="text-sm text-gray-400">Market Price</span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate('/order', {
                                state: {
                                    brandName: product.brand,
                                    category: product.category,
                                    productName: product.name,
                                }
                              });
                            }}
                            className="p-2 rounded-full bg-white/10 hover:bg-pink-600 transition-colors"
                          >
                            <ArrowRight size={16} />
                          </button>
                       </div>
                    </div>
                 </GlassCard>
             </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Categories;
