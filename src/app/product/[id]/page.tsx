'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Product, Review } from '@/types'

const mockProduct: Product = {
  id: '1',
  name: 'Premium Wireless Headphones',
  price: 299,
  originalPrice: 399,
  image: '/api/placeholder/600/600',
  category: 'Electronics',
  rating: 4.5,
  reviews: 128,
  discount: 25,
  description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
  inStock: true,
  freeShipping: true
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('M')

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="aspect-square bg-white rounded-lg overflow-hidden">
            <img src={mockProduct.image} alt={mockProduct.name} className="w-full h-full object-cover" />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{mockProduct.name}</h1>
              <div className="flex items-center space-x-2 mt-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`fas fa-star ${i < Math.floor(mockProduct.rating) ? '' : 'text-gray-300'}`}></i>
                  ))}
                </div>
                <span className="text-gray-600">({mockProduct.reviews} reviews)</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">${mockProduct.price}</span>
              {mockProduct.originalPrice && (
                <span className="text-xl text-gray-500 line-through">${mockProduct.originalPrice}</span>
              )}
            </div>

            <p className="text-gray-600">{mockProduct.description}</p>

            <div>
              <h3 className="font-medium mb-2">Quantity</h3>
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center"
                >
                  <i className="fas fa-minus"></i>
                </button>
                <span className="text-xl font-medium w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center"
                >
                  <i className="fas fa-plus"></i>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Add to Cart
              </button>
              <button className="w-full border border-gray-300 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                <i className="fas fa-heart mr-2"></i>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}