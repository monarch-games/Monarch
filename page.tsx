"use client"

import { useState } from 'react'
import { Shield, LayoutDashboard, ShoppingBag, Users, Terminal, Bell, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('orders')

  const sidebarItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingBag size={20} /> },
    { id: 'users', label: 'Players', icon: <Users size={20} /> },
    { id: 'terminal', label: 'System CLI', icon: <Terminal size={20} /> },
  ]

  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-status-blue/20 flex flex-col p-6 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 status-border flex items-center justify-center text-status-blue">
            <Shield size={24} />
          </div>
          <div className="font-black tracking-tighter uppercase">
            ADMIN <span className="text-status-blue">PANEL</span>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded text-sm font-bold uppercase tracking-widest transition-all",
                activeTab === item.id 
                  ? "bg-status-blue/20 text-status-blue border-l-2 border-status-blue" 
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              )}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>

        <button className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:text-red-500 transition-colors text-sm font-bold uppercase tracking-widest">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter mb-1">
              SYSTEM <span className="text-status-blue">MANAGEMENT</span>
            </h1>
            <p className="text-gray-500 text-xs uppercase tracking-widest">Authorized Access Only</p>
          </div>
          <div className="flex items-center gap-6">
            <button className="relative p-2 text-gray-400 hover:text-status-blue transition-colors">
              <Bell size={24} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-status-blue rounded-full" />
            </button>
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <div className="text-right">
                <div className="text-xs font-bold uppercase">Administrator</div>
                <div className="text-[10px] text-status-blue uppercase">S-Rank Admin</div>
              </div>
              <div className="w-10 h-10 status-border bg-status-blue/20 overflow-hidden rounded">
                <Image src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" width={40} height={40} />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Pending Orders', value: '12', color: 'text-yellow-500' },
                { label: 'Today Revenue', value: '$458.20', color: 'text-status-blue' },
                { label: 'Active Sessions', value: '142', color: 'text-green-500' },
              ].map((stat, i) => (
                <div key={i} className="status-border p-6 glassmorphism">
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">{stat.label}</div>
                  <div className={cn("text-2xl font-black", stat.color)}>{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="status-border glassmorphism overflow-hidden">
              <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-bold uppercase tracking-widest text-sm">Incoming Requests</h3>
                <span className="text-[10px] bg-status-blue/10 text-status-blue px-2 py-1 rounded uppercase">Real-time Sync Active</span>
              </div>
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5">
                    <th className="p-6">Order ID</th>
                    <th className="p-6">User</th>
                    <th className="p-6">Item</th>
                    <th className="p-6">Amount</th>
                    <th className="p-6">Status</th>
                    <th className="p-6">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { id: 'ORD-9921', user: 'JinWoo42', item: '400 Robux', price: '$4.99', status: 'Pending' },
                    { id: 'ORD-9920', user: 'Shadow_01', item: '1 Month YT Premium', price: '$2.99', status: 'Completed' },
                    { id: 'ORD-9919', user: 'Hunter_X', item: '800 CP', price: '$9.99', status: 'Pending' },
                  ].map((order, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-6 font-mono text-status-blue">{order.id}</td>
                      <td className="p-6 font-bold">{order.user}</td>
                      <td className="p-6 text-gray-400">{order.item}</td>
                      <td className="p-6 text-status-blue font-bold">{order.price}</td>
                      <td className="p-6">
                        <span className={cn(
                          "text-[10px] px-2 py-1 rounded uppercase font-bold",
                          order.status === 'Pending' ? "bg-yellow-500/20 text-yellow-500" : "bg-green-500/20 text-green-500"
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-6">
                        <button className="text-[10px] text-status-blue uppercase font-bold hover:underline">Process &rarr;</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'terminal' && (
          <div className="status-border bg-black p-6 font-mono h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-2 text-green-500/80 text-sm">
              <div>[SYSTEM] Initializing shadow-sync protocol...</div>
              <div>[SYSTEM] Connection established with secure gate.</div>
              <div>[ADMIN] Waiting for commands...</div>
              <div className="text-status-blue">{'>>>'} /list-pending</div>
              <div className="text-white">- 12 orders found.</div>
              <div className="text-status-blue">{'>>>'} /send-notification &quot;System upgrade in 5 minutes&quot;</div>
              <div className="text-white">- Notification broadcasted to all active hunters.</div>
            </div>
            <div className="flex items-center gap-2 border-t border-white/10 pt-4 mt-4">
              <span className="text-status-blue font-bold">{'>>'}</span>
              <input 
                type="text" 
                placeholder="Enter system command..."
                className="bg-transparent border-none outline-none flex-1 text-white text-sm"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
