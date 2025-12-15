'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { addToCart } from '@/lib/cart'

const products = [
  {
    id: '1',
    name: 'Wireless Earbuds Pro',
    price: 99.99,
    originalPrice: 129.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 4.5,
    reviews: 42,
    badge: 'TRENDING',
    description: 'Premium sound quality with active noise cancellation and 24-hour battery life.',
    inStock: true,
    freeShipping: true
  },
  {
    id: '2',
    name: 'Smart Watch Series 5',
    price: 199.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 5.0,
    reviews: 87,
    badge: 'NEW',
    description: 'Health tracking & notifications',
    inStock: true,
    freeShipping: true
  },
  {
    id: '3',
    name: 'Premium Laptop Backpack',
    price: 69.99,
    originalPrice: 89.99,
    image: '/images/product-placeholder.svg',
    category: 'Fashion',
    rating: 4.0,
    reviews: 35,
    badge: 'HOT',
    description: 'Water-resistant with USB port',
    inStock: true,
    freeShipping: false
  },
  {
    id: '4',
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 3.5,
    reviews: 19,
    description: 'Waterproof with 20hr battery',
    inStock: true,
    freeShipping: true
  }
]

const filterOptions = ['All', 'New Arrivals', 'Best Sellers', 'Featured']

export default function TrendingProducts() {
  const [activeFilter, setActiveFilter] = useState('All')
  
  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    })
    
    // Dispatch cart update event
    window.dispatchEvent(new Event('cartUpdated'))
    
    // Show notification (you can implement this)
    alert('Product added to cart!')
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold mb-3">
            POPULAR CHOICES
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Products</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our most popular items that customers are loving right now. Updated weekly based on sales and reviews.
          </p>
        </div>
        
        <div className="flex justify-between items-center mb-8">
          <div className="flex space-x-2">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  activeFilter === filter
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <Link 
            href="/shop" 
            className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center"
          >
            <span>View All</span>
            <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="relative">
                <Image src={product.image} alt={product.name} width={300} height={256} className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500" />
                {product.originalPrice && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white font-bold px-3 py-1 rounded-full shadow-md">
                    <span className="text-sm">{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF</span>
                  </div>
                )}
                <div className="absolute top-3 right-3">
                  <button className="bg-white p-2 rounded-full shadow-md hover:bg-indigo-500 hover:text-white transition">
                    <i className="fas fa-heart"></i>
                  </button>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
                  <button className="bg-white p-3 rounded-full shadow-md hover:bg-indigo-500 hover:text-white transition transform hover:scale-110">
                    <i className="fas fa-eye"></i>
                  </button>
                  <button className="bg-indigo-600 p-3 rounded-full shadow-md hover:bg-indigo-700 text-white transition transform hover:scale-110">
                    <i className="fas fa-shopping-cart"></i>
                  </button>
                </div>
                {product.badge && (
                  <div className="absolute bottom-3 left-3 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full flex items-center">
                    <i className="fas fa-bolt mr-1"></i>
                    <span>{product.badge}</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">{product.category}</span>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className={`fas ${i < Math.floor(product.rating) ? 'fa-star' : i < product.rating ? 'fa-star-half-alt' : 'fa-star text-gray-300'}`}></i>
                    ))}
                    <span className="text-gray-500 text-sm ml-1">({product.reviews})</span>
                  </div>
                </div>
                <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-indigo-600 transition">{product.name}</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                <div className="flex justify-between items-center">
                  <div className="flex flex-col">
                    {product.originalPrice && (
                      <span className="text-gray-400 line-through text-sm">${product.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="text-indigo-600 font-bold text-xl">${product.price.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center"
                  >
                    <i className="fas fa-shopping-cart mr-2"></i>
                    <span>Add to Cart</span>
                  </button>
                </div>
                <div className="mt-4 text-sm text-gray-500 flex items-center">
                  <i className="fas fa-truck mr-2"></i>
                  <span>{product.freeShipping ? 'Free shipping' : 'Standard shipping'}</span>
                  <span className="mx-2">•</span>
                  <i className="fas fa-box-open mr-2"></i>
                  <span>{product.inStock ? 'In stock' : 'Out of stock'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}