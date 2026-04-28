"use client"

import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const openWhatsApp = () => {
    window.open('https://wa.me/16582013679', '_blank')
  }

  return (
    <button 
      onClick={openWhatsApp}
      className="fixed bottom-6 left-6 z-[100] status-border p-4 bg-green-500/20 text-green-400 hover:bg-green-500 hover:text-black transition-all flex items-center gap-2 uppercase text-xs font-bold tracking-widest shadow-[0_0_20px_rgba(34,197,94,0.3)]"
    >
      <MessageCircle size={20} /> Contact Me
    </button>
  )
}
