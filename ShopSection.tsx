"use client"

import ProductCard from './ProductCard'

const GAMES = [
  {
    name: 'ROBLOX',
    category: 'Game',
    rank: 'S',
    packages: [{ name: '400 Robux', price: '.99' }, { name: '800 Robux', price: '.99' }, { name: '1700 Robux', price: '9.99' }]
  },
  {
    name: 'CODM',
    category: 'Game',
    rank: 'A',
    packages: [{ name: '80 CP', price: '-bash.99' }, { name: '400 CP', price: '.99' }, { name: '800 CP', price: '.99' }]
  },
  {
    name: 'PUBG MOBILE',
    category: 'Game',
    rank: 'S',
    packages: [{ name: '60 UC', price: '-bash.99' }, { name: '300 UC', price: '.99' }, { name: '600 UC', price: '.99' }]
  },
  {
    name: 'BLOOD STRIKE',
    category: 'Game',
    rank: 'B',
    packages: [{ name: '100 Gold', price: '-bash.99' }, { name: '500 Gold', price: '.99' }, { name: '1000 Gold', price: '.99' }]
  }
]

const APPS = [
  {
    name: 'YT PREMIUM',
    category: 'App',
    rank: 'S',
    packages: [{ name: '1 Month', price: '.99' }, { name: '3 Months', price: '.99' }, { name: '1 Year', price: '4.99' }]
  },
  {
    name: 'AMAZON PRIME',
    category: 'App',
    rank: 'A',
    packages: [{ name: '1 Month', price: '.99' }, { name: '6 Months', price: '9.99' }, { name: '1 Year', price: '4.99' }]
  },
  {
    name: 'YT MUSIC',
    category: 'App',
    rank: 'B',
    packages: [{ name: '1 Month', price: '.99' }, { name: '1 Year', price: '5.99' }]
  },
  {
    name: 'AMAZON LUNA',
    category: 'App',
    rank: 'A',
    packages: [{ name: '1 Month', price: '.99' }]
  }
]

export default function ShopSection() {
  return (
    <div className="space-y-24 py-12">
      <section id="games" className="px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-4xl font-black uppercase tracking-tighter">GAMES <span className="text-status-blue">CATALOG</span></h2>
          <div className="h-px flex-1 bg-gradient-to-r from-status-blue/50 to-transparent" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAMES.map((game, i) => <ProductCard key={i} {...game} />)}
        </div>
      </section>

      <section id="apps" className="px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-4xl font-black uppercase tracking-tighter">APPS <span className="text-status-blue">SUBSCRIPTIONS</span></h2>
          <div className="h-px flex-1 bg-gradient-to-r from-status-blue/50 to-transparent" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPS.map((app, i) => <ProductCard key={i} {...app} />)}
        </div>
      </section>
    </div>
  )
}
