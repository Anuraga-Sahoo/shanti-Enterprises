import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useOrder } from '../context/OrderContext';
import GlassCard from '../components/GlassCard';
import { Download, CheckCircle, ArrowLeft, CreditCard, FileText } from 'lucide-react';
import { generateInvoice } from '../utils/invoiceGenerator';
import { OrderDetails } from '../types';

const Payment: React.FC = () => {
  const { currentOrder, setOrder } = useOrder();
  const navigate = useNavigate();
  const [paymentDone, setPaymentDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!currentOrder) {
      navigate('/order');
    }
  }, [currentOrder, navigate]);

  const handleConfirmOrder = () => {
    if (currentOrder) {
        setLoading(true);
        // Simulate processing time
        setTimeout(() => {
            const updatedOrder: OrderDetails = {
                ...currentOrder,
                paymentStatus: 'Pending', // Pending invoice payment
                paymentMode: 'Cash'
            };
            setOrder(updatedOrder);
            
            // Auto generate invoice for user convenience
            generateInvoice(updatedOrder); 
            
            setLoading(false);
            setPaymentDone(true);
        }, 1500);
    }
  }

  if (!currentOrder) return null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
      <AnimatePresence mode='wait'>
        {!paymentDone ? (
          <motion.div
            key="selection-step"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -50 }}
            className="w-full max-w-3xl"
          >
            <GlassCard className="p-8 relative overflow-hidden">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold mb-2">Confirm Your Order</h2>
                    <p className="text-gray-300">Order ID: <span className="font-mono text-pink-400">{currentOrder.orderId}</span></p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-start">
                    
                    {/* Order Info */}
                    <div className="bg-white/5 rounded-xl p-6 border border-white/10 h-full">
                        <h3 className="font-bold text-lg mb-4 text-cyan-300">Order Summary</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Customer</span>
                                <span>{currentOrder.customerName}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Product</span>
                                <span>{currentOrder.productName}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Quantity</span>
                                <span>{currentOrder.quantity}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/10 pb-2">
                                <span className="text-gray-400">Brand</span>
                                <span>{currentOrder.brandName}</span>
                            </div>
                             <div className="mt-4 pt-2">
                                <p className="text-xs text-gray-400 mb-1">Total</p>
                                <div className="flex items-end gap-2">
                                    <span className="text-2xl font-bold text-white">Market Price</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Area */}
                    <div className="space-y-6 flex flex-col justify-center h-full">
                        <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl text-center">
                            <FileText className="mx-auto text-purple-400 mb-2" size={32} />
                            <h4 className="font-bold text-white">Invoice Based Order</h4>
                            <p className="text-xs text-gray-400 mt-1">
                                Confirm your order now. An invoice will be generated automatically. 
                                Payment can be settled via Cash or Bank Transfer upon delivery.
                            </p>
                        </div>

                        <button 
                            onClick={handleConfirmOrder}
                            disabled={loading}
                            className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-[0_0_25px_rgba(219,39,119,0.4)] text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <>
                                  <CheckCircle size={20}/> Confirm Order
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </GlassCard>
          </motion.div>
        ) : (
          <motion.div
            key="success-step"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <GlassCard className="p-12 flex flex-col items-center">
              <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(34,197,94,0.3)] bg-green-500">
                 <CheckCircle size={48} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-2">Order Placed Successfully!</h2>
              <p className="text-sm font-mono text-pink-400 mb-6">Order #{currentOrder.orderId}</p>
              
              <p className="text-gray-300 mb-8 max-w-sm">
                Thank you for your business. Your invoice has been downloaded.
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                <button 
                  onClick={() => navigate('/')}
                  className="px-6 py-3 rounded-xl bg-white/10 border border-white/20 hover:bg-white/20 transition-all flex items-center gap-2 justify-center font-semibold"
                >
                  <ArrowLeft size={18}/> Back Home
                </button>
                <button 
                  onClick={() => generateInvoice(currentOrder)}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-lg transition-all flex items-center gap-2 justify-center"
                >
                  <Download size={18}/> Download Invoice Again
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Payment;