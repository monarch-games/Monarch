"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function LevelUpAnimation() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    // Trigger occasionally for demonstration
    const timer = setInterval(() => setShow(true), 15000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => setShow(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.5 }}
          className="fixed inset-0 pointer-events-none z-[200] flex items-center justify-center bg-status-blue/5"
        >
          <div className="text-center">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 10, 0],
                y: [0, -20, 0]
              }}
              className="text-6xl font-black text-status-blue status-text-glow mb-4"
            >
              LEVEL UP!
            </motion.div>
            <div className="text-xl uppercase tracking-[1em] text-white">Shadow Monarch Reached</div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-status-blue/20 to-transparent animate-pulse" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
