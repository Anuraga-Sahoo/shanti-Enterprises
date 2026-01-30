
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, ShoppingBag, Truck, ShieldCheck, Share2 } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { PRODUCTS } from '../types';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
          <button
            onClick={() => navigate('/products')}
            className="text-pink-400 hover:text-white underline"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  // Placeholder reviews data
  const reviews = [
    { user: "Priya S.", rating: 5, comment: "Absolutely love this! The quality is amazing for the price." },
    { user: "Rahul M.", rating: 4, comment: "Good product, delivery was fast within Bhubaneswar." },
    { user: "Sneha D.", rating: 5, comment: "Genuine product. Will order again!" },
  ];

  const handleOrder = () => {
    navigate('/order', {
      state: {
        brandName: product.brand,
        category: product.category,
        productName: product.name,
      }
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
      >
        <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} />
        </div>
        <span>Back to Collection</span>
      </button>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden group shadow-2xl shadow-purple-900/20 border border-white/10"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          
          {product.isTrending && (
             <div className="absolute top-6 right-6 bg-pink-600/90 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg flex items-center gap-1">
               <Star size={12} fill="currentColor" /> Trending
             </div>
          )}
        </motion.div>

        {/* Details Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col justify-center"
        >
          {/* Breadcrumbs / Tags */}
          <div className="mb-4 flex items-center gap-3">
            <span className="px-3 py-1 bg-purple-500/20 rounded-full text-xs font-mono text-purple-300 border border-purple-500/30 uppercase tracking-wider">
              {product.brand}
            </span>
            <span className="px-3 py-1 bg-cyan-500/20 rounded-full text-xs font-mono text-cyan-300 border border-cyan-500/30 uppercase tracking-wider">
              {product.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
            {product.name}
          </h1>

          {/* Price & Rating */}
          <div className="flex items-end gap-6 mb-8 pb-8 border-b border-white/10">
            <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 font-mono">
              {product.price}
            </span>
            <div className="flex items-center gap-2 mb-2">
               <div className="flex text-yellow-400">
                   {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor"/>)}
               </div>
               <span className="text-gray-400 text-sm">(4.8/5)</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-10 space-y-4">
            <h3 className="text-lg font-bold text-gray-200">Description</h3>
            <p className="text-gray-400 text-lg leading-relaxed">
                {product.description}
            </p>
            <p className="text-gray-400 leading-relaxed">
                Experience premium quality with {product.brand}'s signature formulation. 
                Designed to enhance your natural beauty, this product is a must-have in your daily routine.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={handleOrder}
              className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold text-lg shadow-[0_0_30px_rgba(219,39,119,0.3)] hover:shadow-[0_0_50px_rgba(219,39,119,0.5)] transition-all flex items-center justify-center gap-2 hover:-translate-y-1"
            >
              <ShoppingBag size={20} /> Order Now
            </button>
            <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
               <Share2 size={20} /> Share Product
            </button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-4">
             <GlassCard className="p-4 flex items-center gap-3">
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><Truck size={20} /></div>
                <div className="text-xs">
                   <p className="font-bold text-white text-sm">Fast Delivery</p>
                   <p className="text-gray-500">Across Odisha</p>
                </div>
             </GlassCard>
             <GlassCard className="p-4 flex items-center gap-3">
                <div className="p-2 bg-green-500/20 rounded-lg text-green-400"><ShieldCheck size={20} /></div>
                <div className="text-xs">
                   <p className="font-bold text-white text-sm">100% Authentic</p>
                   <p className="text-gray-500">Authorized Distributor</p>
                </div>
             </GlassCard>
          </div>
        </motion.div>
      </div>

      {/* Reviews Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24"
      >
        <h3 className="text-3xl font-bold mb-10 flex items-center gap-3">
            <Star className="text-yellow-400" fill="currentColor"/> Customer Reviews
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
           {reviews.map((r, i) => (
             <GlassCard key={i} className="p-6 relative group" hoverEffect>
                <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Star size={48} />
                </div>
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center font-bold text-gray-300">
                           {r.user.charAt(0)}
                       </div>
                       <div>
                           <div className="font-bold text-sm">{r.user}</div>
                           <div className="text-xs text-gray-500">Verified Buyer</div>
                       </div>
                   </div>
                   <div className="flex text-yellow-400 text-xs">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={12} fill={idx < r.rating ? "currentColor" : "none"} className={idx >= r.rating ? "text-gray-700" : ""} />
                      ))}
                   </div>
                </div>
                <p className="text-gray-400 text-sm italic leading-relaxed">"{r.comment}"</p>
             </GlassCard>
           ))}
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetail;
