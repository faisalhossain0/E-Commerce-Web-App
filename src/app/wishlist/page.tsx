'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

interface WishlistItem {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  addedDate: string
  inStock: boolean
}

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: '1',
      name: 'Wireless Noise-Cancelling Headphones',
      price: 249.99,
      originalPrice: 299.99,
      image: '/images/product-placeholder.svg',
      category: 'Electronics',
      rating: 4.5,
      reviews: 42,
      addedDate: 'Aug 15, 2023',
      inStock: true
    },
    {
      id: '2',
      name: 'Smart Fitness Watch',
      price: 179.95,
      image: '/images/product-placeholder.svg',
      category: 'Wearables',
      rating: 4.0,
      reviews: 36,
      addedDate: 'Aug 18, 2023',
      inStock: true
    },
    {
      id: '3',
      name: 'Portable Bluetooth Speaker',
      price: 89.99,
      originalPrice: 119.99,
      image: '/images/product-placeholder.svg',
      category: 'Audio',
      rating: 3.5,
      reviews: 28,
      addedDate: 'Aug 20, 2023',
      inStock: true
    }
  ])

  const removeFromWishlist = (id: string) => {
    setWishlistItems(items => items.filter(item => item.id !== id))
  }

  const clearWishlist = () => {
    if (confirm('Are you sure you want to clear your wishlist?')) {
      setWishlistItems([])
    }
  }

  const totalValue = wishlistItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <main>
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/account" className="text-gray-600 hover:text-indigo-600 transition">My Account</Link>
            <span className="text-gray-400">/</span>
            <span className="text-indigo-600 font-medium">Wishlist</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Wishlist Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Wishlist</h1>
          <p className="text-gray-600">Save items you love and come back to them later.</p>
        </div>
        
        {/* Wishlist Summary */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-6 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                <i className="fas fa-heart text-indigo-600 text-xl"></i>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{wishlistItems.length} Saved Items</h2>
                <p className="text-gray-600">Total value: <span className="font-medium text-indigo-600">${totalValue.toFixed(2)}</span></p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={clearWishlist}
                className="flex items-center px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 transition-all duration-300"
              >
                <i className="fas fa-trash-alt mr-2"></i> Clear All
              </button>
              <button className="flex items-center px-6 py-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                <i className="fas fa-shopping-cart mr-2"></i> Add All to Cart
              </button>
            </div>
          </div>
        </div>
        
        {wishlistItems.length === 0 ? (
          /* Empty Wishlist State */
          <div className="text-center py-16">
            <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden p-8">
              <div className="bg-indigo-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <i className="far fa-heart text-indigo-500 text-4xl"></i>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Your wishlist is empty</h2>
              <p className="text-gray-600 mb-8 max-w-xs mx-auto">Save items you love and come back to them later when you're ready to make a purchase.</p>
              <Link href="/shop" className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-3 px-8 rounded-lg font-medium hover:from-indigo-700 hover:to-indigo-800 transition-all duration-300 inline-flex items-center justify-center shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
                <i className="fas fa-shopping-bag mr-2"></i> Explore Products
              </Link>
            </div>
          </div>
        ) : (
          /* Wishlist Items */
          <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
            <div className="border-b border-gray-100 bg-gray-50 px-6 py-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-700">Saved Items ({wishlistItems.length})</h3>
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 mr-2">Sort by:</span>
                  <select className="text-sm border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500">
                    <option>Date Added</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Name</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-600">Product</th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-600">Price</th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-600">Stock Status</th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-600">Added On</th>
                    <th className="py-3 px-6 text-left text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {wishlistItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-5 px-6">
                        <div className="flex items-center">
                          <div className="relative mr-4 flex-shrink-0">
                            <Link href={`/product/${item.id}`} className="block w-20 h-20 overflow-hidden rounded-lg shadow-sm">
                              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                                <i className="fas fa-image text-2xl text-gray-400"></i>
                              </div>
                            </Link>
                            {item.originalPrice && (
                              <span className="absolute top-0 left-0 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-br-lg">
                                -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                              </span>
                            )}
                          </div>
                          <div>
                            <Link href={`/product/${item.id}`} className="font-medium text-gray-800 hover:text-indigo-600 transition block mb-1">
                              {item.name}
                            </Link>
                            <div className="flex items-center mb-1">
                              <div className="flex text-yellow-400 text-xs mr-2">
                                {[...Array(5)].map((_, i) => (
                                  <i key={i} className={`fas ${i < Math.floor(item.rating) ? 'fa-star' : i < item.rating ? 'fa-star-half-alt' : 'far fa-star'}`}></i>
                                ))}
                              </div>
                              <span className="text-xs text-gray-500">({item.reviews} reviews)</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-500">
                              <span><i className="fas fa-tag text-xs mr-1"></i> {item.category}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="font-bold text-indigo-600">${item.price.toFixed(2)}</div>
                        {item.originalPrice && (
                          <>
                            <div className="text-sm text-gray-500 line-through">${item.originalPrice.toFixed(2)}</div>
                            <div className="text-xs text-green-600 mt-1">You save: ${(item.originalPrice - item.price).toFixed(2)}</div>
                          </>
                        )}
                      </td>
                      <td className="py-5 px-6">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${item.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          <i className={`fas ${item.inStock ? 'fa-check-circle' : 'fa-times-circle'} mr-1`}></i> 
                          {item.inStock ? 'In Stock' : 'Out of Stock'}
                        </span>
                        {item.inStock && <div className="text-xs text-gray-500 mt-1">Ships in 24 hours</div>}
                      </td>
                      <td className="py-5 px-6">
                        <div className="text-sm text-gray-600">{item.addedDate}</div>
                      </td>
                      <td className="py-5 px-6">
                        <div className="flex flex-col space-y-2">
                          <button className="flex items-center justify-center bg-indigo-600 text-white py-2 px-4 rounded-lg text-sm hover:bg-indigo-700 transition-all duration-300 shadow-sm hover:shadow-md">
                            <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
                          </button>
                          <button 
                            onClick={() => removeFromWishlist(item.id)}
                            className="flex items-center justify-center text-gray-600 hover:text-red-600 py-1 px-4 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-all duration-300"
                          >
                            <i className="fas fa-trash-alt mr-2"></i> Remove
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
        
        {/* Recommended Products */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">You Might Also Like</h2>
              <p className="text-gray-600">Products similar to items in your wishlist</p>
            </div>
            <Link href="/shop" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center transition-colors">
              View All <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg shadow-sm overflow-hidden group">
                <div className="relative">
                  <div className="h-64 bg-gray-200 flex items-center justify-center">
                    <i className="fas fa-image text-4xl text-gray-400"></i>
                  </div>
                  <div className="absolute top-2 right-2 space-y-2">
                    <button className="bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:bg-gray-100 transition">
                      <i className="far fa-heart text-gray-600"></i>
                    </button>
                    <button className="bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-sm hover:bg-gray-100 transition">
                      <i className="far fa-eye text-gray-600"></i>
                    </button>
                  </div>
                  <div className="absolute top-2 left-2">
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">-20%</span>
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-xs text-gray-500 mb-1">Audio</div>
                  <h3 className="text-gray-800 font-medium hover:text-indigo-600 transition mb-2">Wireless Earbuds with Noise Cancellation</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star-half-alt"></i>
                    </div>
                    <div className="text-xs text-gray-500 ml-2">(42)</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-indigo-600 font-bold">$79.99</span>
                      <span className="text-gray-400 text-sm line-through ml-1">$99.99</span>
                    </div>
                    <button className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-indigo-700 transition">
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}