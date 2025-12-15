'use client'
import { useState } from 'react'

export default function Notification() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-indigo-600 text-white py-2 px-4 text-center text-sm relative">
      <div className="flex items-center justify-center">
        <i className="fas fa-shipping-fast mr-2"></i>
        <span>Free shipping on orders over $50! Limited time offer.</span>
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute right-4 text-white hover:text-gray-200 transition"
        >
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  )
}