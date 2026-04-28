"use client"

import { motion } from 'framer-motion'
import { ShoppingCart, Zap } from 'lucide-react'

interface ProductCardProps {
  name: string;
  category: string;
  packages: { name: string; price: string }[];
  rank: string;
}

export default function ProductCard({ name, category, packages, rank }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -5 }}
      className="status-border p-6 glassmorphism flex flex-col h-full group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 bg-status-blue/20 text-status-blue text-[10px] px-2 py-1 uppercase tracking-tighter">
        {rank} RANK
      </div>
      
      <div className="mb-4">
        <span className="text-xs text-status-blue/60 uppercase tracking-widest">{category}</span>
        <h3 className="text-2xl font-black status-text-glow">{name}</h3>
      </div>

      <div className="space-y-3 mb-8 flex-1">
        {packages.map((pkg, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
            <span className="text-gray-400">{pkg.name}</span>
            <span className="text-status-blue font-bold">{pkg.price}</span>
          </div>
        ))}
      </div>

      <button className="w-full status-border py-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest hover:bg-status-blue hover:text-black transition-all group-hover:shadow-[0_0_15px_rgba(0,242,255,0.4)]">
        <ShoppingCart size={16} /> Purchase Package
      </button>
      
      <div className="mt-4 flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-tighter">
        <Zap size={12} className="text-status-blue" /> +100 EXP ON SUCCESSFUL PURCHASE
      </div>
    </motion.div>
  )
}
