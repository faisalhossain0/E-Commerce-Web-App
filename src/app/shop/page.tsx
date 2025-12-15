'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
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
    badge: '20% OFF',
    badgeColor: 'bg-gradient-to-r from-red-500 to-pink-500',
    description: 'Premium sound quality with ANC and 24-hour battery life',
    inStock: true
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
    badgeColor: 'bg-gradient-to-r from-green-500 to-emerald-500',
    description: 'Health tracking, GPS, and 7-day battery life',
    inStock: true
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
    badgeColor: 'bg-gradient-to-r from-orange-500 to-red-500',
    description: 'Water-resistant with USB charging port and anti-theft design',
    inStock: true
  },
  {
    id: '4',
    name: 'Portable Bluetooth Speaker',
    price: 79.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 3.5,
    reviews: 19,
    description: 'Waterproof with 20hr battery and 360° sound',
    inStock: true
  },
  {
    id: '5',
    name: 'Wireless Mechanical Keyboard',
    price: 119.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 4.0,
    reviews: 28,
    badge: 'POPULAR',
    badgeColor: 'bg-gradient-to-r from-blue-500 to-indigo-500',
    description: 'RGB backlit with customizable keys and 75% layout',
    inStock: true
  },
  {
    id: '6',
    name: 'Ergonomic Wireless Mouse',
    price: 49.99,
    originalPrice: 59.99,
    image: '/images/product-placeholder.svg',
    category: 'Electronics',
    rating: 4.5,
    reviews: 45,
    description: 'Precision tracking with long battery life and silent clicks',
    inStock: true
  }
]

const recentlyViewed = [
  { id: '1', name: 'Wireless Earbuds Pro', price: 99.99, rating: 4.5, reviews: 42, image: '/images/product-placeholder.svg' },
  { id: '2', name: 'Smart Watch Series 5', price: 199.99, rating: 5.0, reviews: 58, image: '/images/product-placeholder.svg' },
  { id: '3', name: 'Premium Laptop Backpack', price: 69.99, rating: 4.0, reviews: 35, image: '/images/product-placeholder.svg' },
  { id: '4', name: 'Portable Bluetooth Speaker', price: 79.99, rating: 3.5, reviews: 19, image: '/images/product-placeholder.svg' },
  { id: '5', name: 'Wireless Mechanical Keyboard', price: 119.99, rating: 4.0, reviews: 28, image: '/images/product-placeholder.svg' }
]

export default function Shop() {
  const [priceRange, setPriceRange] = useState(500)
  
  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    })
    window.dispatchEvent(new Event('cartUpdated'))
    alert('Product added to cart!')
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-indigo-50/80 to-purple-50/80 py-4 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center text-sm text-gray-600">
            <Link href="/" className="hover:text-indigo-600 transition-all duration-300 flex items-center hover:scale-105">
              <i className="fas fa-home mr-1"></i> Home
            </Link>
            <i className="fas fa-chevron-right text-xs mx-2 text-gray-400"></i>
            <span className="text-indigo-600 font-medium">Shop</span>
          </div>
        </div>
      </div>

      {/* Shop Banner */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white overflow-hidden">
        <div className="container mx-auto px-4 py-16 relative">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute top-40 right-32 w-40 h-40 bg-yellow-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-32 left-1/3 w-24 h-24 bg-pink-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          <div className="max-w-2xl relative z-10">
            <div className="mb-4">
              <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4 animate-pulse">
                <i className="fas fa-gift mr-2"></i> Special Offers Inside
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Discover Our <span className="bg-gradient-to-r from-yellow-200 to-pink-200 bg-clip-text text-transparent">Premium</span> Collection
            </h1>
            <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
              Browse through our carefully curated products designed to enhance your lifestyle. From electronics to fashion, we've got you covered with the latest trends and timeless classics.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#electronics" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:shadow-xl hover:scale-105 border border-white/30">
                <i className="fas fa-laptop-code mr-2"></i> Electronics
              </a>
              <a href="#fashion" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:shadow-xl hover:scale-105 border border-white/30">
                <i className="fas fa-tshirt mr-2"></i> Fashion
              </a>
              <a href="#home" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:shadow-xl hover:scale-105 border border-white/30">
                <i className="fas fa-home mr-2"></i> Home & Living
              </a>
              <a href="#beauty" className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300 hover:shadow-xl hover:scale-105 border border-white/30">
                <i className="fas fa-spa mr-2"></i> Beauty
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Shop Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <div className="lg:w-1/4 pr-0 lg:pr-8 mb-6 lg:mb-0">
              <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 sticky top-24 border border-gray-100/50">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                    <i className="fas fa-filter mr-3 text-indigo-600"></i> Filters
                  </h2>
                  <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center hover:scale-105 transition-all duration-300">
                    <i className="fas fa-redo-alt mr-1"></i> Reset All
                  </button>
                </div>
                
                {/* Categories Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-800 text-lg mb-4">Categories</h3>
                  <div className="space-y-3">
                    {['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports & Outdoors'].map((category, index) => (
                      <div key={category} className="flex items-center p-3 hover:bg-indigo-50 rounded-xl transition-all duration-300 group">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 mr-3" />
                        <label className="text-gray-700 cursor-pointer flex-1 group-hover:text-indigo-600">{category}</label>
                        <span className="text-gray-500 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium">({[42, 56, 38, 24, 19][index]})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Range Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-800 text-lg mb-4">Price Range</h3>
                  <div className="space-y-6">
                    <div>
                      <input 
                        type="range" 
                        min="0" 
                        max="1000" 
                        value={priceRange}
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      />
                      <div className="flex justify-between mt-3">
                        <span className="text-gray-600 text-sm font-medium">$0</span>
                        <span className="text-gray-600 text-sm font-medium">$1000</span>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <div className="w-1/2">
                        <label className="text-gray-600 text-sm font-medium">Min</label>
                        <div className="relative mt-1">
                          <span className="absolute left-3 top-3 text-gray-500">$</span>
                          <input type="number" placeholder="0" className="w-full pl-8 pr-3 py-3 border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-300" />
                        </div>
                      </div>
                      <div className="w-1/2">
                        <label className="text-gray-600 text-sm font-medium">Max</label>
                        <div className="relative mt-1">
                          <span className="absolute left-3 top-3 text-gray-500">$</span>
                          <input type="number" placeholder="1000" className="w-full pl-8 pr-3 py-3 border border-gray-200 rounded-xl text-sm focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 transition-all duration-300" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Brand Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-800 text-lg mb-4">Brands</h3>
                  <div className="space-y-3">
                    {['Apple', 'Samsung', 'Sony', 'Nike', 'Adidas'].map((brand, index) => (
                      <div key={brand} className="flex items-center p-3 hover:bg-indigo-50 rounded-xl transition-all duration-300 group">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 mr-3" />
                        <label className="text-gray-700 cursor-pointer flex-1 group-hover:text-indigo-600">{brand}</label>
                        <span className="text-gray-500 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium">({[18, 24, 12, 15, 9][index]})</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="mb-8">
                  <h3 className="font-semibold text-gray-800 text-lg mb-4">Customer Rating</h3>
                  <div className="space-y-3">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center p-3 hover:bg-indigo-50 rounded-xl transition-all duration-300 group">
                        <input type="checkbox" className="form-checkbox h-5 w-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 mr-3" />
                        <label className="flex items-center ml-2 w-full group-hover:text-indigo-600">
                          <div className="flex text-amber-400 mr-2">
                            {[...Array(5)].map((_, i) => (
                              <i key={i} className={`fas ${i < rating ? 'fa-star' : 'far fa-star'}`}></i>
                            ))}
                          </div>
                          <span className="text-sm text-gray-700">{rating}.0{rating < 5 ? ' & up' : ''}</span>
                          <span className="ml-auto text-gray-500 text-xs bg-gray-100 rounded-full px-3 py-1 font-medium">({[42, 65, 32, 12, 3][5-rating]})</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Apply Filters Button */}
                <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-4 rounded-2xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl w-full flex items-center justify-center text-lg hover:scale-105">
                  <i className="fas fa-filter mr-3"></i> Apply Filters
                </button>
              </div>
            </div>

            {/* Products Grid */}
            <div className="lg:w-3/4">
              {/* Sorting and View Options */}
              <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 mb-8 flex flex-col sm:flex-row justify-between items-center border border-gray-100/50">
                <div className="flex items-center mb-4 sm:mb-0">
                  <span className="text-gray-700 mr-4 font-semibold text-lg">Sort by:</span>
                  <select className="appearance-none bg-gray-50/80 backdrop-blur-sm border border-gray-200 rounded-xl pl-5 pr-12 py-3 focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 text-gray-700 font-medium transition-all duration-300 hover:bg-gray-100">
                    <option>Popularity</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest First</option>
                    <option>Rating</option>
                  </select>
                </div>
                <div className="flex items-center space-x-5">
                  <span className="text-gray-700 font-semibold text-lg hidden sm:inline">View:</span>
                  <div className="flex bg-gray-100/80 backdrop-blur-sm p-2 rounded-xl">
                    <button className="text-indigo-600 bg-white shadow-md p-3 rounded-xl hover:text-indigo-800 transition-all duration-300 hover:shadow-lg">
                      <i className="fas fa-th-large text-lg"></i>
                    </button>
                    <button className="text-gray-500 p-3 rounded-xl hover:text-indigo-600 hover:bg-gray-50/80 transition-all duration-300 hover:shadow-md ml-1">
                      <i className="fas fa-list text-lg"></i>
                    </button>
                  </div>
                  <span className="text-gray-500 ml-4 text-sm bg-gray-100/80 backdrop-blur-sm px-4 py-2 rounded-xl font-medium">Showing 1-6 of 156 products</span>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div key={product.id} className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden group border border-gray-100/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                    <div className="relative overflow-hidden">
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        width={400}
                        height={256}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {product.badge && (
                        <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg`}>
                          {product.badge}
                        </div>
                      )}
                      <div className="absolute top-4 right-4">
                        <button className="bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl">
                          <i className="fas fa-heart text-lg"></i>
                        </button>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-24 pb-6 px-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                        <div className="flex items-center justify-center space-x-4">
                          <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl">
                            <i className="fas fa-eye text-lg"></i>
                          </button>
                          <button 
                            onClick={() => handleAddToCart(product)}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex-grow text-center font-bold transform hover:scale-105"
                          >
                            <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <i key={i} className={`fas ${i < Math.floor(product.rating) ? 'fa-star' : i < product.rating ? 'fa-star-half-alt' : 'far fa-star'}`}></i>
                          ))}
                        </div>
                        <span className="text-gray-500 text-sm bg-gray-100/80 backdrop-blur-sm px-3 py-1 rounded-full font-medium">({product.reviews})</span>
                      </div>
                      <h3 className="font-bold text-xl mb-2 group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <div>
                          {product.originalPrice && (
                            <span className="text-gray-400 line-through text-sm font-medium">${product.originalPrice.toFixed(2)}</span>
                          )}
                          <span className="text-indigo-600 font-extrabold text-2xl ml-3">${product.price.toFixed(2)}</span>
                        </div>
                        <span className="text-xs text-green-600 font-bold">
                          <i className="fas fa-check-circle mr-2"></i> In Stock
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="mt-16 flex justify-center">
                <nav className="flex items-center space-x-3">
                  <a href="#" className="px-6 py-4 rounded-xl bg-white/90 backdrop-blur-md border border-gray-200 text-gray-500 hover:text-indigo-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl hover:bg-indigo-50 hover:scale-105">
                    <i className="fas fa-chevron-left mr-2"></i> Prev
                  </a>
                  <a href="#" className="px-6 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">1</a>
                  <a href="#" className="px-6 py-4 rounded-xl border border-gray-200 bg-white/90 backdrop-blur-md text-gray-700 hover:text-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-indigo-50 hover:scale-105">2</a>
                  <a href="#" className="px-6 py-4 rounded-xl border border-gray-200 bg-white/90 backdrop-blur-md text-gray-700 hover:text-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-indigo-50 hover:scale-105">3</a>
                  <span className="px-4 py-4 text-gray-600">...</span>
                  <a href="#" className="px-6 py-4 rounded-xl border border-gray-200 bg-white/90 backdrop-blur-md text-gray-700 hover:text-indigo-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-indigo-50 hover:scale-105">12</a>
                  <a href="#" className="px-6 py-4 rounded-xl bg-white/90 backdrop-blur-md border border-gray-200 text-gray-700 hover:text-indigo-600 transition-all duration-300 flex items-center shadow-lg hover:shadow-xl hover:bg-indigo-50 hover:scale-105">
                    Next <i className="fas fa-chevron-right ml-2"></i>
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed Products */}
      <section className="py-16 bg-gradient-to-b from-gray-50/80 to-gray-100/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl font-bold text-gray-800 relative">
              Recently Viewed
              <span className="absolute bottom-0 left-0 w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full animate-pulse"></span>
            </h2>
            <a href="#" className="text-indigo-600 hover:text-indigo-800 transition-all duration-300 flex items-center font-bold text-lg hover:scale-105">
              View All <i className="fas fa-arrow-right ml-3"></i>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {recentlyViewed.map((product) => (
              <div key={product.id} className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 z-10 transform hover:scale-110 hover:shadow-xl">
                    <i className="fas fa-heart text-lg"></i>
                  </button>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center space-x-3 p-4">
                    <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl">
                      <i className="fas fa-eye text-lg"></i>
                    </button>
                    <button className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-indigo-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-xl">
                      <i className="fas fa-shopping-cart text-lg"></i>
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex text-amber-400 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas ${i < Math.floor(product.rating) ? 'fa-star' : i < product.rating ? 'fa-star-half-alt' : 'far fa-star'}`}></i>
                      ))}
                    </div>
                    <span className="text-gray-500 text-xs bg-gray-100/80 backdrop-blur-sm px-3 py-1 rounded-full font-medium">({product.reviews})</span>
                  </div>
                  <h3 className="font-bold text-base group-hover:text-indigo-600 transition-colors">{product.name}</h3>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-indigo-600 font-extrabold text-lg">${product.price.toFixed(2)}</span>
                    <span className="text-xs text-green-600 font-bold">
                      <i className="fas fa-check-circle mr-2"></i> In Stock
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}