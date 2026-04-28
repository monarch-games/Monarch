"use client"

import { motion } from 'framer-motion'
import { User, Shield, Zap, TrendingUp } from 'lucide-react'

export default function StatusWindow() {
  const stats = [
    { label: 'LEVEL', value: '18', icon: <TrendingUp size={14} /> },
    { label: 'RANK', value: 'S-CLASS', icon: <Shield size={14} /> },
    { label: 'EXP', value: '2,450 / 5,000', icon: <Zap size={14} /> },
    { label: 'JOB', value: 'SHADOW MONARCH', icon: <User size={14} /> },
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, x: -100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:block z-40"
    >
      <div className="status-border p-6 glassmorphism w-64 space-y-6">
        <div className="border-b border-status-blue/30 pb-2">
          <div className="text-[10px] text-status-blue uppercase tracking-widest mb-1">Status Window</div>
          <div className="text-xl font-black status-text-glow uppercase">Sung Jin-Woo</div>
        </div>

        <div className="space-y-4">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                {stat.icon} {stat.label}
              </div>
              <div className="text-sm font-bold text-status-blue tracking-tighter">
                {stat.value}
              </div>
              {stat.label === 'EXP' && (
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-status-blue w-[49%] shadow-[0_0_10px_rgba(0,242,255,1)]" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-status-blue/20">
          <div className="text-[9px] text-gray-500 uppercase mb-2">Active Skills</div>
          <div className="flex flex-wrap gap-2">
            {['Bloodlust', 'Stealth', 'Dominator'].map(skill => (
              <span key={skill} className="text-[9px] px-2 py-0.5 bg-status-blue/10 border border-status-blue/30 text-status-blue rounded uppercase tracking-tighter">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
