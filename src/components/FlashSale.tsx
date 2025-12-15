'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const flashSaleProducts = [
  {
    id: '1',
    name: 'Wireless Charger',
    originalPrice: 49.99,
    salePrice: 14.99,
    discount: 70,
    sold: 12
  },
  {
    id: '2',
    name: 'Smart Bulb Set',
    originalPrice: 39.99,
    salePrice: 15.99,
    discount: 60,
    sold: 8
  },
  {
    id: '3',
    name: 'Phone Gimbal',
    originalPrice: 99.99,
    salePrice: 49.99,
    discount: 50,
    sold: 5
  },
  {
    id: '4',
    name: 'Fitness Tracker',
    originalPrice: 79.99,
    salePrice: 47.99,
    discount: 40,
    sold: 15
  }
]

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        } else {
          // Reset to 24 hours when countdown reaches 0
          hours = 24
          minutes = 0
          seconds = 0
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-xl overflow-hidden">
          <div className="flex flex-col md:flex-row items-center p-6 md:p-10">
            <div className="md:w-1/2 text-white mb-6 md:mb-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Flash Sale</h2>
              <p className="text-lg mb-4">Hurry up! These deals won't last long.</p>
              <div className="flex space-x-4 mb-6">
                <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                  <span className="block text-2xl font-bold">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-sm">Hours</span>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                  <span className="block text-2xl font-bold">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-sm">Minutes</span>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                  <span className="block text-2xl font-bold">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-sm">Seconds</span>
                </div>
              </div>
              <Link 
                href="/deals" 
                className="inline-block bg-white text-red-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Shop Flash Sale
              </Link>
            </div>
            <div className="md:w-1/2 grid grid-cols-2 gap-4">
              {flashSaleProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-lg p-4 transform hover:scale-105 transition">
                  <div className="relative">
                    <img src="/images/product-placeholder.svg" alt={product.name} className="w-full h-32 object-cover rounded" />
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                      -{product.discount}%
                    </div>
                  </div>
                  <h3 className="font-semibold mt-2">{product.name}</h3>
                  <div className="flex justify-between items-center mt-1">
                    <div>
                      <span className="text-gray-400 line-through text-xs">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                      <span className="text-red-500 font-bold ml-1">
                        ${product.salePrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">{product.sold} sold</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}