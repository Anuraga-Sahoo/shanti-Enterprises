import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Get in Touch</h1>
        <p className="text-gray-400">We'd love to hear from you. Reach out for bulk orders or queries.</p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
           <GlassCard className="p-6 flex items-center gap-4" hoverEffect>
             <div className="p-4 bg-purple-500/20 rounded-full text-purple-400"><Phone size={24}/></div>
             <div>
               <h3 className="text-sm text-gray-400 uppercase tracking-wider">Phone</h3>
               <p className="text-xl font-bold">9853035781</p>
             </div>
           </GlassCard>

           <GlassCard className="p-6 flex items-center gap-4" hoverEffect>
             <div className="p-4 bg-pink-500/20 rounded-full text-pink-400"><Mail size={24}/></div>
             <div>
               <h3 className="text-sm text-gray-400 uppercase tracking-wider">Email</h3>
               <p className="text-lg font-bold break-all">shantienterprises.0205@gmail.com</p>
             </div>
           </GlassCard>

           <GlassCard className="p-6 flex items-start gap-4" hoverEffect>
             <div className="p-4 bg-cyan-500/20 rounded-full text-cyan-400"><MapPin size={24}/></div>
             <div>
               <h3 className="text-sm text-gray-400 uppercase tracking-wider">Address</h3>
               <p className="text-lg font-bold">
                 Plot No-24/1739, Behind Gudakhu Factory<br/>
                 PJ College Road, Kesura<br/>
                 Bhubaneshwar, Odisha – 752101
               </p>
             </div>
           </GlassCard>
        </div>

        {/* Contact Form */}
        <GlassCard className="p-8">
          <h2 className="text-2xl font-bold mb-6">Send Message</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message Sent!'); }}>
            <div>
               <label className="block text-sm text-gray-400 mb-1">Name</label>
               <input type="text" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-pink-500 focus:outline-none" />
            </div>
            <div>
               <label className="block text-sm text-gray-400 mb-1">Email</label>
               <input type="email" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-pink-500 focus:outline-none" />
            </div>
            <div>
               <label className="block text-sm text-gray-400 mb-1">Message</label>
               <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 focus:border-pink-500 focus:outline-none"></textarea>
            </div>
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              Send Message <Send size={18}/>
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Map Placeholder */}
      <GlassCard className="mt-12 h-64 flex items-center justify-center bg-white/5 relative overflow-hidden group">
         <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center z-10">
            <p className="text-gray-300 font-mono flex items-center gap-2"><MapPin/> Google Map Integration Ready</p>
         </div>
         {/* Abstract map pattern */}
         <div className="absolute inset-0 opacity-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center"></div>
      </GlassCard>
    </div>
  );
};

export default Contact;