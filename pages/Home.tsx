
import React from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Truck, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { BRANDS, PRODUCTS } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const trendingProducts = PRODUCTS.filter(p => p.isTrending);
  const astaberryProducts = PRODUCTS.filter(p => p.brand === 'Astaberry').slice(0, 3);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center overflow-hidden">
      
      {/* Brand Frames (Top) */}
      <div className="w-full max-w-7xl flex flex-wrap justify-center gap-4 mb-8 opacity-90">
         {["Astaberry", "Yuthika", "L'Oreal", "Lotus"].map((b, i) => (
           <motion.div 
             key={b}
             initial={{ y: -20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: i * 0.1 }}
             onClick={() => navigate(`/products?brand=${b}`)}
             className="cursor-pointer px-6 py-2 rounded-full bg-white/5 border border-white/20 hover:bg-white/20 transition-all font-mono text-sm tracking-wider text-pink-200"
           >
             {b}
           </motion.div>
         ))}
      </div>

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center mb-16"
      >
        <div className="text-left space-y-6 relative z-10">
          <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-purple-500/30 to-pink-500/30 border border-white/20 text-sm font-mono text-cyan-300 backdrop-blur-md">
            Authorized Distributor & Retailer
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-pink-300 drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]">
            Redefining <br/> Beauty Supply
          </h1>
          <p className="text-lg text-gray-300 max-w-lg">
            Shanti Enterprises connects you with premium cosmetic brands like Astaberry, Yuthika, L'Oreal, and Lotus. 
            Experience reliable distribution at market-best prices.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/order">
              <button className="relative group px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                <span className="relative z-10 flex items-center gap-2">Order Now <ArrowRight size={18} /></span>
                <div className="absolute inset-0 bg-white/20 group-hover:scale-x-100 scale-x-0 transition-transform origin-left duration-500"></div>
              </button>
            </Link>
            <Link to="/categories">
              <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/20 text-white font-semibold hover:bg-white/10 transition-all">
                Browse Brands
              </button>
            </Link>
          </div>
        </div>

        {/* Visual with Recommended Frames */}
        <div className="relative h-[400px] w-full flex items-center justify-center">
             <div className="absolute w-72 h-72 bg-purple-500/30 rounded-full blur-[90px] animate-pulse"></div>
             <div className="absolute w-72 h-72 bg-blue-500/20 rounded-full blur-[80px] top-0 right-0 animate-pulse delay-700"></div>
             
             <GlassCard className="p-6 w-72 absolute z-10 top-10 left-10 md:left-20 border-pink-500/30" hoverEffect>
                <div className="flex justify-between mb-2">
                   <h3 className="font-bold text-lg">Astaberry</h3>
                   <span className="text-xs bg-pink-500 text-white px-2 py-0.5 rounded-full">Hot</span>
                </div>
                <div className="h-32 bg-gray-800 rounded mb-2 overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Astaberry" />
                </div>
                <button onClick={() => navigate('/products?brand=Astaberry')} className="text-xs text-pink-300 hover:text-white transition-colors">View Products &rarr;</button>
             </GlassCard>

             <GlassCard className="p-6 w-72 absolute z-0 bottom-0 right-10 md:right-20 border-cyan-500/30" hoverEffect>
                <div className="flex justify-between mb-2">
                   <h3 className="font-bold text-lg">Yuthika</h3>
                   <span className="text-xs bg-cyan-500 text-black px-2 py-0.5 rounded-full">New</span>
                </div>
                <div className="h-32 bg-gray-800 rounded mb-2 overflow-hidden">
                   <img src="https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Yuthika" />
                </div>
                <button onClick={() => navigate('/products?brand=Yuthika')} className="text-xs text-cyan-300 hover:text-white transition-colors">View Products &rarr;</button>
             </GlassCard>
        </div>
      </motion.section>

      {/* Flash Deals Banner */}
      <section className="w-full max-w-7xl mb-20 px-4">
        <GlassCard className="p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-pink-900/50 -z-10"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left">
              <div className="flex items-center gap-2 mb-2 text-yellow-400">
                <Zap className="fill-current" /> <span className="font-bold tracking-widest uppercase">Flash Deals</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Limited Time Offers</h2>
              <div className="flex gap-4">
                <span className="px-3 py-1 bg-white/10 rounded border border-white/20 text-sm">Best Seller</span>
                <span className="px-3 py-1 bg-white/10 rounded border border-white/20 text-sm">Trending</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div onClick={() => navigate('/products?brand=Astaberry')} className="cursor-pointer group">
                <div className="w-40 h-24 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center relative overflow-hidden">
                   <span className="relative z-10 font-bold text-xl">Astaberry</span>
                   <div className="absolute inset-0 bg-pink-600/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                </div>
              </div>
              <div onClick={() => navigate('/products?brand=Yuthika')} className="cursor-pointer group">
                 <div className="w-40 h-24 bg-white/10 rounded-lg border border-white/20 flex items-center justify-center relative overflow-hidden">
                   <span className="relative z-10 font-bold text-xl">Yuthika</span>
                   <div className="absolute inset-0 bg-cyan-600/20 translate-y-full group-hover:translate-y-0 transition-transform"></div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </section>

      {/* Trending Products */}
      <section className="w-full max-w-7xl mb-20">
        <h2 className="text-3xl font-bold mb-8 pl-4 flex items-center gap-2">
          <Sparkles className="text-yellow-400" /> Trending Now
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {trendingProducts.map(p => (
            <GlassCard key={p.id} className="p-4 flex flex-col group cursor-pointer" hoverEffect>
              <div onClick={() => navigate(`/product/${p.id}`)} className="flex-grow flex flex-col">
                  <div className="h-48 rounded-lg overflow-hidden mb-4 relative">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
                    <div className="absolute top-2 right-2 bg-pink-600 text-white text-xs px-2 py-1 rounded">Trending</div>
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-sm text-gray-400">{p.brand}</h4>
                    <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                    <p className="text-cyan-300 font-mono">{p.price}</p>
                  </div>
              </div>
              <button 
                onClick={(e) => {
                    e.stopPropagation();
                    navigate('/order', {
                      state: {
                        brandName: p.brand,
                        category: p.category,
                        productName: p.name,
                      }
                    });
                }}
                className="mt-4 w-full py-2 rounded bg-white/10 hover:bg-white/20 border border-white/10 transition-all text-sm"
              >
                Order Now
              </button>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Promo Banner 20% OFF */}
      <section className="w-full max-w-7xl mb-20 px-4">
        <div className="relative rounded-3xl overflow-hidden min-h-[300px] flex items-center p-8 md:p-16">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-black z-0"></div>
          <img src="https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay z-0" alt="Spa bg"/>
          
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">UP TO 20% OFF</h2>
            <h3 className="text-2xl text-gray-200 mb-6 font-light">PREMIUM Face care, hair care collections.</h3>
            <button onClick={() => navigate('/categories')} className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
              Shop Sale
            </button>
          </div>
        </div>
      </section>

      {/* Astaberry Recommended */}
      <section className="w-full max-w-7xl mb-20">
        <div className="flex items-center justify-between px-4 mb-8">
           <h2 className="text-3xl font-bold">Astaberry Recommended</h2>
           <Link to="/products?brand=Astaberry" className="text-pink-400 hover:text-white transition-colors">View All &rarr;</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {astaberryProducts.map(p => (
            <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="cursor-pointer">
                <GlassCard className="p-4 flex gap-4 items-center h-full" hoverEffect>
                   <img src={p.image} alt={p.name} className="w-24 h-24 object-cover rounded-lg shrink-0"/>
                   <div>
                     <h4 className="font-bold text-lg leading-tight">{p.name}</h4>
                     <p className="text-sm text-gray-400 line-clamp-2 my-1">{p.description}</p>
                     <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate('/order', { state: { brandName: p.brand, category: p.category, productName: p.name } });
                        }}
                        className="text-pink-400 text-sm hover:underline"
                     >
                        Order Now
                     </button>
                   </div>
                </GlassCard>
            </div>
          ))}
        </div>
      </section>

      {/* Features Footerish */}
      <section className="w-full max-w-7xl grid md:grid-cols-3 gap-6 mb-12 px-4">
        {[
          { icon: <Star size={32} className="text-yellow-400"/>, title: "Premium Quality", desc: "100% Authentic products sourced directly." },
          { icon: <Truck size={32} className="text-blue-400"/>, title: "Fast Delivery", desc: "Efficient supply chain across Odisha." },
          { icon: <ShieldCheck size={32} className="text-green-400"/>, title: "Reliable Pricing", desc: "Best market rates guaranteed." },
        ].map((feat, idx) => (
          <GlassCard key={idx} className="p-8 text-center space-y-4" hoverEffect>
            <div className="mx-auto w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              {feat.icon}
            </div>
            <h3 className="text-xl font-bold">{feat.title}</h3>
            <p className="text-gray-400">{feat.desc}</p>
          </GlassCard>
        ))}
      </section>

    </div>
  );
};

export default Home;
