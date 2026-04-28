"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, User, X, Minimize2, Maximize2, Circle } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ChatWindow() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { id: '1', senderId: 'system', text: 'Welcome to the System. How can I assist you today?', timestamp: Date.now() }
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isOpen, isMinimized])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return
    
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: 'user',
      text: message,
      timestamp: Date.now()
    }
    
    setMessages(prev => [...prev, newMessage])
    setMessage('')
    
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        senderId: 'system',
        text: 'Message received. Processing...',
        timestamp: Date.now()
      }])
    }, 1000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsOpen(true)}
            className="status-border w-16 h-16 rounded-full bg-black/80 flex items-center justify-center text-status-blue hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,242,255,0.3)]"
          >
            <div className="absolute inset-0 rounded-full border border-status-blue/30 animate-ping" />
            <MessageSquare size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9, rotateX: 20 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1, 
              rotateX: 0,
              height: isMinimized ? '60px' : '500px'
            }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className={cn(
              "glassmorphism w-[350px] flex flex-col overflow-hidden shadow-2xl transition-all duration-300",
              isMinimized ? "rounded-t-lg" : "rounded-xl"
            )}
          >
            {/* Header */}
            <div className="p-4 border-b border-status-blue/20 flex justify-between items-center bg-status-blue/5">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <User size={20} className="text-status-blue" />
                  <Circle size={8} className="absolute -bottom-0.5 -right-0.5 fill-green-500 text-green-500" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    System Chat
                    <span className="text-[10px] text-status-blue animate-pulse">LIVE</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setIsMinimized(!isMinimized)} className="text-gray-400 hover:text-white">
                  {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Messages */}
            {!isMinimized && (
              <>
                <div 
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin"
                >
                  {messages.map((msg) => (
                    <div 
                      key={msg.id} 
                      className={cn(
                        "flex flex-col max-w-[80%]",
                        msg.senderId === 'user' ? "ml-auto items-end" : "items-start"
                      )}
                    >
                      <div className={cn(
                        "p-3 rounded-lg text-sm",
                        msg.senderId === 'user' 
                          ? "bg-status-blue/20 border border-status-blue/40 text-white rounded-br-none" 
                          : "bg-white/5 border border-white/10 text-gray-300 rounded-bl-none"
                      )}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-gray-500 mt-1 uppercase">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="p-4 border-t border-status-blue/20">
                  <div className="relative">
                    <input 
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Input command..."
                      className="w-full bg-white/5 border border-status-blue/30 rounded-lg py-2 px-4 pr-10 text-sm focus:outline-none focus:border-status-blue transition-colors"
                    />
                    <button 
                      type="submit"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-status-blue hover:text-white transition-colors"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                  <div className="mt-2 flex justify-between items-center px-1">
                    <span className="text-[9px] text-status-blue/60 uppercase tracking-tighter">Level 1 - Shadow Monarch</span>
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-status-blue animate-bounce" />
                      <div className="w-1.5 h-1.5 rounded-full bg-status-blue animate-bounce [animation-delay:0.2s]" />
                      <div className="w-1.5 h-1.5 rounded-full bg-status-blue animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { MessageSquare } from 'lucide-react'
