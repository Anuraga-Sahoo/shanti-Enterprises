
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Gem } from 'lucide-react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Categories from './pages/Categories';
import Order from './pages/Order';
import Payment from './pages/Payment';
import Contact from './pages/Contact';
import AIAdvisor from './components/AIAdvisor';
import { OrderProvider } from './context/OrderContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <OrderProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="font-sans text-white min-h-screen relative selection:bg-pink-500 selection:text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/order" element={<Order />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          
          <AIAdvisor />

          <footer className="w-full py-10 border-t border-white/10 bg-black/20 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8 text-center md:text-left">
               <div>
                  <h4 className="font-bold text-lg mb-4">Quick Links</h4>
                  <div className="flex flex-col gap-2 text-sm text-gray-400">
                    <Link to="/" className="hover:text-white transition-colors">Home</Link>
                    <Link to="/categories" className="hover:text-white transition-colors">Brands</Link>
                    <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
                    <Link to="/order" className="hover:text-white transition-colors">Order Now</Link>
                  </div>
               </div>
               <div>
                  <h4 className="font-bold text-lg mb-4">Contact Us</h4>
                  <div className="text-sm text-gray-400 space-y-2">
                    <p><span className="font-semibold text-gray-300">Phone:</span> 9853035781</p>
                    <p><span className="font-semibold text-gray-300">Email:</span> shantienterprises.0205@gmail.com</p>
                    <p><span className="font-semibold text-gray-300">Address:</span> Plot No-24/1739, Behind Gudakhu Factory, PJ College Road, Kesura, Bhubaneshwar, Odisha – 752101</p>
                  </div>
               </div>
               <div>
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4 group">
                    <div className="relative">
                      <div className="absolute inset-0 bg-pink-500 blur-lg opacity-20"></div>
                      <div className="relative bg-gradient-to-tr from-purple-600 to-pink-600 p-2 rounded-lg border border-white/10 shadow-xl">
                        <Gem className="text-white w-5 h-5" strokeWidth={2.5} />
                      </div>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-lg font-bold font-mono tracking-wider text-white leading-none">
                        SHANTI
                      </span>
                      <span className="text-[8px] text-pink-300 font-sans tracking-[0.2em] uppercase leading-tight mt-0.5">
                        Enterprises
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">Authorized distributor of premium beauty & cosmetic products. Delivering quality since inception.</p>
               </div>
            </div>
            <div className="text-center text-xs text-gray-600 mt-10">
              <p>&copy; {new Date().getFullYear()} Shanti Enterprises. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </OrderProvider>
  );
};

export default App;
