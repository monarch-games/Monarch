"use client"

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function GlitchText({ text, className }: { text: string; className?: string }) {
  return (
    <div className={cn("relative inline-block", className)}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative z-10"
      >
        {text}
      </motion.span>
      <motion.span
        animate={{ 
          x: [0, -2, 2, -1, 1, 0],
          opacity: [0, 0.5, 0.2, 0.5, 0]
        }}
        transition={{ repeat: Infinity, duration: 0.2 }}
        className="absolute inset-0 text-red-500 opacity-50 -z-10"
      >
        {text}
      </motion.span>
      <motion.span
        animate={{ 
          x: [0, 2, -2, 1, -1, 0],
          opacity: [0, 0.5, 0.2, 0.5, 0]
        }}
        transition={{ repeat: Infinity, duration: 0.2, delay: 0.1 }}
        className="absolute inset-0 text-status-blue opacity-50 -z-10"
      >
        {text}
      </motion.span>
    </div>
  )
}
