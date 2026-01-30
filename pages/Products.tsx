
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { PRODUCTS, BRANDS } from '../types';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, ArrowUpDown, ChevronDown } from 'lucide-react';

const Products: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialBrand = searchParams.get('brand') || 'All';
  
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');

  // Update selected brand if URL param changes
  useEffect(() => {
    const brandParam = searchParams.get('brand');
    if (brandParam) {
      setSelectedBrand(brandParam);
      setSelectedCategory('All'); // Reset category when switching brands via URL
    }
  }, [searchParams]);

  // Extract unique categories dynamically from the product list
  const categories = useMemo(() => {
    const cats = new Set(PRODUCTS.map(p => p.category));
    return ['All', ...Array.from(cats)];
  }, []);

  // Helper to parse price string (e.g., "₹1,250" -> 1250)
  const getPrice = (priceStr: string) => {
    return parseFloat(priceStr.replace(/[^0-9.]/g, ''));
  };

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    // 1. Filter by Brand
    if (selectedBrand !== 'All') {
      result = result.filter(p => p.brand === selectedBrand);
    }

    // 2. Filter by Category
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 3. Sort by Price
    if (sortOrder === 'low-high') {
      result = [...result].sort((a, b) => getPrice(a.price) - getPrice(b.price));
    } else if (sortOrder === 'high-low') {
      result = [...result].sort((a, b) => getPrice(b.price) - getPrice(a.price));
    }

    return result;
  }, [selectedBrand, selectedCategory, sortOrder]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center mb-10"
      >
         <h1 className="text-4xl font-bold mb-4">
           {selectedBrand === 'All' ? 'Our Collection' : `${selectedBrand} Collection`}
         </h1>
         <p className="text-gray-400">Discover premium beauty products</p>
      </motion.div>

      {/* Brand Tabs */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          onClick={() => { setSelectedBrand('All'); setSelectedCategory('All'); }}
          className={`px-6 py-2 rounded-full transition-all border ${
            selectedBrand === 'All' 
            ? 'bg-pink-500/20 border-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
            : 'bg-white/5 border-white/10 hover:bg-white/10'
          }`}
        >
          All Brands
        </button>
        {BRANDS.map(brand => (
          <button
            key={brand}
            onClick={() => { setSelectedBrand(brand); setSelectedCategory('All'); }}
            className={`px-6 py-2 rounded-full transition-all border ${
              selectedBrand === brand
              ? 'bg-pink-500/20 border-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.3)]' 
              : 'bg-white/5 border-white/10 hover:bg-white/10'
            }`}
          >
            {brand}
          </button>
        ))}
      </div>

      {/* Filter & Sort Controls */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-4 mb-12 max-w-2xl mx-auto">
        
        {/* Category Filter */}
        <div className="relative w-full md:w-1/2 group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400 pointer-events-none">
            <Filter size={18} />
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 appearance-none focus:outline-none focus:border-pink-500 text-white cursor-pointer hover:bg-white/10 transition-colors"
          >
            {categories.map(cat => (
              <option key={cat} value={cat} className="bg-gray-900 text-gray-200">
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Price Sort */}
        <div className="relative w-full md:w-1/2 group">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none">
            <ArrowUpDown size={18} />
          </div>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-10 appearance-none focus:outline-none focus:border-cyan-500 text-white cursor-pointer hover:bg-white/10 transition-colors"
          >
            <option value="default" className="bg-gray-900 text-gray-200">Sort by: Default</option>
            <option value="low-high" className="bg-gray-900 text-gray-200">Price: Low to High</option>
            <option value="high-low" className="bg-gray-900 text-gray-200">Price: High to Low</option>
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            <ChevronDown size={16} />
          </div>
        </div>

      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-center py-20"
        >
          <p className="text-gray-400 text-lg">No products found matching your criteria.</p>
          <button 
            onClick={() => { setSelectedBrand('All'); setSelectedCategory('All'); setSortOrder('default'); }}
            className="mt-4 text-pink-400 hover:text-pink-300 underline"
          >
            Clear all filters
          </button>
        </motion.div>
      ) : (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="h-full flex flex-col overflow-hidden group cursor-pointer" hoverEffect>
                  {/* Click on Card Body -> Details Page */}
                  <div onClick={() => navigate(`/product/${product.id}`)} className="flex-grow flex flex-col">
                      <div className="relative h-60 overflow-hidden">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {product.isTrending && (
                          <div className="absolute top-2 right-2 bg-pink-600/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                            Trending
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <p className="text-sm text-gray-200 line-clamp-2">{product.description}</p>
                        </div>
                      </div>
                      <div className="p-6 flex-grow flex flex-col">
                        <div className="flex-grow">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs text-pink-400 font-mono bg-pink-500/10 px-2 py-0.5 rounded uppercase tracking-wider">{product.brand}</span>
                            <span className="text-xs text-gray-400">{product.category}</span>
                          </div>
                          <h3 className="text-lg font-bold mb-2 leading-tight group-hover:text-pink-300 transition-colors">{product.name}</h3>
                        </div>
                        <div className="mt-2">
                           <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
                             {product.price}
                           </span>
                        </div>
                      </div>
                  </div>
                  
                  {/* Action Area */}
                  <div className="px-6 pb-6 pt-0 mt-auto">
                     <button 
                        onClick={(e) => {
                          e.stopPropagation(); // Prevent navigating to detail page
                          navigate('/order', {
                            state: {
                              brandName: product.brand,
                              category: product.category,
                              productName: product.name,
                            }
                          });
                        }}
                        className="w-full py-2.5 text-sm bg-white/5 hover:bg-pink-600 hover:text-white border border-white/10 rounded-lg transition-all font-medium"
                      >
                        Order Now
                      </button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Products;
