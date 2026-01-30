import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import { User, Heart, TrendingUp, Handshake } from 'lucide-react';

const About: React.FC = () => {
  const team = [
    { name: "Ashok Kumar Sahoo", role: "Proprietor", color: "from-blue-500 to-cyan-500" },
    { name: "Anurag Sahoo", role: "Management & Marketing Executive", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Who We Are</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          Shanti Enterprises is a leading name in cosmetic distribution in Odisha. 
          We are dedicated to bringing high-quality beauty products to retailers and consumers 
          with unmatched service and integrity.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-20">
        {team.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
          >
            <GlassCard className="p-8 flex flex-col items-center text-center h-full relative overflow-hidden" hoverEffect>
              <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${member.color}`}></div>
              <div className="w-32 h-32 rounded-full bg-white/5 border border-white/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                <User size={48} className="text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
              <p className="text-pink-400 font-mono tracking-wide">{member.role}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-20">
         <GlassCard className="p-6">
            <Heart className="w-10 h-10 text-pink-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Our Core Values</h3>
            <p className="text-gray-400">Integrity, Quality, and Customer Satisfaction are at the heart of everything we do. We believe in building lasting relationships through trust.</p>
         </GlassCard>
         <GlassCard className="p-6">
            <TrendingUp className="w-10 h-10 text-cyan-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Our Journey</h3>
            <p className="text-gray-400">Starting from humble beginnings, we have grown into one of Odisha's most trusted cosmetic distributors, expanding our portfolio with top-tier brands.</p>
         </GlassCard>
         <GlassCard className="p-6">
            <Handshake className="w-10 h-10 text-yellow-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Why Partner With Us?</h3>
            <p className="text-gray-400">We offer reliable supply chains, authentic products, competitive pricing, and dedicated support to help our retail partners grow.</p>
         </GlassCard>
      </div>
      
      <motion.div 
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         className="mt-20 p-8 rounded-2xl bg-white/5 border border-white/10 text-center"
      >
        <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
        <p className="text-gray-400 italic">"To empower beauty and confidence through reliable distribution of world-class cosmetic products."</p>
      </motion.div>
    </div>
  );
};

export default About;