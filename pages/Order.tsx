
import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import { BRANDS, PRODUCTS } from '../types';
import { useOrder } from '../context/OrderContext';
import { CheckCircle, AlertCircle } from 'lucide-react';
import { sendOrderEmail } from '../utils/emailService';
import { OrderDetails } from '../types';

const Order: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setOrder } = useOrder();
  
  const [formData, setFormData] = useState({
    customerName: '',
    contactNumber: '',
    email: '',
    address: '',
    brandName: '',
    category: '',
    productName: '',
    quantity: '1',
    details: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Pre-fill form from navigation state (e.g., coming from Product Detail or Card)
  useEffect(() => {
    if (location.state) {
        const { brandName, category, productName } = location.state as any;
        setFormData(prev => ({
            ...prev,
            brandName: brandName || prev.brandName,
            category: category || prev.category,
            productName: productName || prev.productName
        }));
    }
  }, [location.state]);

  // --- Dynamic Filtering Logic ---
  const availableCategories = useMemo(() => {
    if (!formData.brandName) return [];
    const cats = PRODUCTS
      .filter(p => p.brand === formData.brandName)
      .map(p => p.category);
    return Array.from(new Set(cats));
  }, [formData.brandName]);

  const availableProducts = useMemo(() => {
    if (!formData.brandName || !formData.category) return [];
    return PRODUCTS.filter(p => p.brand === formData.brandName && p.category === formData.category);
  }, [formData.brandName, formData.category]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName) newErrors.customerName = 'Name is required';
    if (!formData.contactNumber || formData.contactNumber.length < 10) newErrors.contactNumber = 'Valid number required';
    if (!formData.email.includes('@')) newErrors.email = 'Valid email required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.brandName) newErrors.brandName = 'Select a brand';
    if (!formData.category) newErrors.category = 'Select a category';
    if (!formData.productName) newErrors.productName = 'Product name required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => {
      // Cascading Reset Logic
      if (name === 'brandName') {
        return { ...prev, brandName: value, category: '', productName: '' }; // Reset Cat & Prod on Brand change
      }
      if (name === 'category') {
        return { ...prev, category: value, productName: '' }; // Reset Prod on Cat change
      }
      return { ...prev, [name]: value };
    });

    // Clear error on change
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      const newOrder: OrderDetails = {
        ...formData,
        quantity: parseInt(formData.quantity),
        orderId: `ORD-${Date.now()}`,
        timestamp: new Date().toLocaleDateString(),
        paymentStatus: 'Pending', // Initial State
        paymentMode: 'UPI'
      };
      
      // Attempt to send email
      await sendOrderEmail(newOrder);

      // Save to context and redirect
      setOrder(newOrder);
      setIsSubmitting(false);
      navigate('/payment');
    }
  };

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-pink-500 focus:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed";
  const labelClass = "block text-sm font-medium text-gray-400 mb-1";
  const errorClass = "text-xs text-red-400 mt-1 flex items-center gap-1";

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-4xl mx-auto flex items-center justify-center">
      <GlassCard className="w-full p-8 md:p-12 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-pink-500/20 blur-3xl -z-10"></div>

        <h2 className="text-3xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-200 to-pink-200">
          Place Your Order
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Personal Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-pink-400 border-b border-white/10 pb-2">Your Details</h3>
              
              <div>
                <label className={labelClass}>Full Name</label>
                <input name="customerName" type="text" className={inputClass} value={formData.customerName} onChange={handleChange} placeholder="John Doe" />
                {errors.customerName && <p className={errorClass}><AlertCircle size={12}/>{errors.customerName}</p>}
              </div>

              <div>
                <label className={labelClass}>Contact Number</label>
                <input name="contactNumber" type="tel" className={inputClass} value={formData.contactNumber} onChange={handleChange} placeholder="9853XXXXXX" />
                {errors.contactNumber && <p className={errorClass}><AlertCircle size={12}/>{errors.contactNumber}</p>}
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input name="email" type="email" className={inputClass} value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                {errors.email && <p className={errorClass}><AlertCircle size={12}/>{errors.email}</p>}
              </div>

              <div>
                <label className={labelClass}>Delivery Address</label>
                <textarea name="address" rows={3} className={inputClass} value={formData.address} onChange={handleChange} placeholder="Street, City, Pincode" />
                {errors.address && <p className={errorClass}><AlertCircle size={12}/>{errors.address}</p>}
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-cyan-400 border-b border-white/10 pb-2">Product Selection</h3>

              <div>
                <label className={labelClass}>1. Select Brand</label>
                <select name="brandName" className={inputClass} value={formData.brandName} onChange={handleChange}>
                  <option value="" className="bg-gray-900 text-gray-400">Choose Brand</option>
                  {BRANDS.map(b => <option key={b} value={b} className="bg-gray-900">{b}</option>)}
                </select>
                {errors.brandName && <p className={errorClass}><AlertCircle size={12}/>{errors.brandName}</p>}
              </div>

              <div>
                <label className={labelClass}>2. Select Category</label>
                <select 
                  name="category" 
                  className={inputClass} 
                  value={formData.category} 
                  onChange={handleChange}
                  disabled={!formData.brandName}
                >
                  <option value="" className="bg-gray-900 text-gray-400">
                    {formData.brandName ? "Choose Category" : "Select Brand First"}
                  </option>
                  {availableCategories.map(c => <option key={c} value={c} className="bg-gray-900">{c}</option>)}
                </select>
                {errors.category && <p className={errorClass}><AlertCircle size={12}/>{errors.category}</p>}
              </div>

              <div>
                <label className={labelClass}>3. Select Product</label>
                <select 
                  name="productName" 
                  className={inputClass} 
                  value={formData.productName} 
                  onChange={handleChange}
                  disabled={!formData.category}
                >
                  <option value="" className="bg-gray-900 text-gray-400">
                     {formData.category ? "Choose Product" : "Select Category First"}
                  </option>
                  {availableProducts.map(p => (
                    <option key={p.id} value={p.name} className="bg-gray-900">
                      {p.name} - {p.price}
                    </option>
                  ))}
                </select>
                {errors.productName && <p className={errorClass}><AlertCircle size={12}/>{errors.productName}</p>}
              </div>

              <div>
                <label className={labelClass}>Quantity</label>
                <select name="quantity" className={inputClass} value={formData.quantity} onChange={handleChange}>
                   {Array.from({length: 100}, (_, i) => i + 1).map(num => (
                     <option key={num} value={num} className="bg-gray-900">{num}</option>
                   ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Additional Details (Optional)</label>
                <textarea name="details" rows={2} className={inputClass} value={formData.details} onChange={handleChange} placeholder="Specific variation or notes" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-center">
            <button 
              type="submit" 
              disabled={isSubmitting}
              className={`
                w-full md:w-1/2 py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2
                ${isSubmitting ? 'bg-gray-600 cursor-not-allowed' : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-pink-500/40 transition-all'}
              `}
            >
              {isSubmitting ? (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>Submit Order <CheckCircle size={20}/></>
              )}
            </button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default Order;
