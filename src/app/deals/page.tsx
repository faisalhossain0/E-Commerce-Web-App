'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Deals() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 18,
    minutes: 45,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev
        
        seconds--
        if (seconds < 0) {
          seconds = 59
          minutes--
          if (minutes < 0) {
            minutes = 59
            hours--
            if (hours < 0) {
              hours = 23
              days--
              if (days < 0) {
                days = 2
                hours = 18
                minutes = 45
                seconds = 30
              }
            }
          }
        }
        
        return { days, hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <main>
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">Home</Link>
            <span className="text-gray-500">/</span>
            <span className="text-indigo-600 font-medium">Deals & Offers</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Banner */}
        <section className="relative mb-16 overflow-hidden rounded-2xl shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 via-purple-900/80 to-indigo-800/90 z-10"></div>
          <div className="absolute inset-0 bg-[url('https://placehold.co/1200x600/4F46E5/FFFFFF?text=Summer+Sale')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-in-out"></div>
          
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
          </div>
          
          <div className="relative z-20 flex flex-col md:flex-row items-center py-16 px-8 md:px-16">
            <div className="md:w-3/5 text-white">
              <div className="inline-block px-4 py-1 bg-yellow-400 text-indigo-900 font-bold rounded-full text-sm mb-4 animate-pulse shadow-lg">
                <i className="fas fa-bolt mr-1"></i> LIMITED TIME OFFER
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 leading-tight">
                Summer <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-500">MEGA</span> Sale
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-xl">
                Discover incredible savings with up to <span className="font-bold text-yellow-400">50% off</span> on our premium selection. Don't miss these exclusive deals on top brands and trending products!
              </p>
              
              {/* Enhanced Countdown Timer */}
              <div className="mb-8">
                <p className="text-gray-300 mb-3 text-lg flex items-center">
                  <i className="fas fa-clock mr-2"></i> Hurry! Sale Ends In:
                </p>
                <div className="flex space-x-4">
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl text-center shadow-lg border border-white/20 hover:bg-white/20 transition-all">
                    <span className="block text-3xl font-bold">{timeLeft.days.toString().padStart(2, '0')}</span>
                    <span className="text-sm text-gray-300">Days</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl text-center shadow-lg border border-white/20 hover:bg-white/20 transition-all">
                    <span className="block text-3xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</span>
                    <span className="text-sm text-gray-300">Hours</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl text-center shadow-lg border border-white/20 hover:bg-white/20 transition-all">
                    <span className="block text-3xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</span>
                    <span className="text-sm text-gray-300">Minutes</span>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-xl text-center shadow-lg border border-white/20 hover:bg-white/20 transition-all">
                    <span className="block text-3xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                    <span className="text-sm text-gray-300">Seconds</span>
                  </div>
                </div>
              </div>
              
              {/* Benefits */}
              <div className="mb-8 grid grid-cols-2 gap-3">
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-yellow-400 mr-2"></i>
                  <span>Free shipping on orders $50+</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-yellow-400 mr-2"></i>
                  <span>30-day money back guarantee</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-yellow-400 mr-2"></i>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-check-circle text-yellow-400 mr-2"></i>
                  <span>24/7 customer support</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop" className="inline-block bg-yellow-400 text-indigo-900 px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition-all transform hover:-translate-y-1 shadow-lg">
                  Shop Now <i className="fas fa-arrow-right ml-2"></i>
                </Link>
                <Link href="#all-deals" className="inline-block bg-transparent border-2 border-white/50 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
                  View All Deals
                </Link>
              </div>
            </div>
            
            <div className="md:w-2/5 mt-8 md:mt-0 hidden md:block">
              <div className="relative">
                <div className="absolute -top-6 -right-6 bg-yellow-400 text-indigo-900 text-xl font-bold h-24 w-24 rounded-full flex items-center justify-center transform rotate-12 shadow-lg">
                  50% OFF
                </div>
                <img src="https://placehold.co/400x400/3B82F6/FFFFFF?text=Headphones" alt="Featured Deal" className="w-full h-auto object-cover rounded-xl shadow-2xl transform -rotate-3 hover:rotate-0 transition-all duration-300" />
              </div>
            </div>
          </div>
        </section>

        {/* Deal Categories */}
        <section className="mb-16" id="all-deals">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold">Deal Categories</h2>
              <p className="text-gray-600 mt-2">Browse our hottest deals by category</p>
            </div>
            <Link href="/categories" className="text-indigo-600 hover:text-indigo-800 transition flex items-center group">
              <span>View All Categories</span>
              <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {/* Electronics Category */}
            <Link href="/shop?category=electronics&deals=true" className="group">
              <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform group-hover:-translate-y-2 h-60">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/80 to-indigo-700/90 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://placehold.co/400x300/3B82F6/FFFFFF?text=Electronics')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"></div>
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 group-hover:bg-white/30 transition-all">
                    <i className="fas fa-laptop text-white text-3xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Electronics</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white/90">Up to 40% off</p>
                      <span className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-white/40 transition-all">
                        <i className="fas fa-arrow-right text-white"></i>
                      </span>
                    </div>
                    <div className="mt-2 inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                      <i className="fas fa-tag mr-1"></i> 42 products on sale
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            
            {/* Fashion Category */}
            <Link href="/shop?category=fashion&deals=true" className="group">
              <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform group-hover:-translate-y-2 h-60">
                <div className="absolute inset-0 bg-gradient-to-b from-pink-500/80 to-rose-700/90 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://placehold.co/400x300/ec4899/FFFFFF?text=Fashion')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"></div>
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 group-hover:bg-white/30 transition-all">
                    <i className="fas fa-tshirt text-white text-3xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Fashion</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white/90">Up to 50% off</p>
                      <span className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-white/40 transition-all">
                        <i className="fas fa-arrow-right text-white"></i>
                      </span>
                    </div>
                    <div className="mt-2 inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                      <i className="fas fa-tag mr-1"></i> 56 products on sale
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            
            {/* Home Category */}
            <Link href="/shop?category=home&deals=true" className="group">
              <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform group-hover:-translate-y-2 h-60">
                <div className="absolute inset-0 bg-gradient-to-b from-amber-500/80 to-orange-700/90 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://placehold.co/400x300/f59e0b/FFFFFF?text=Home+%26+Kitchen')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"></div>
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 group-hover:bg-white/30 transition-all">
                    <i className="fas fa-home text-white text-3xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Home & Kitchen</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white/90">Up to 35% off</p>
                      <span className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-white/40 transition-all">
                        <i className="fas fa-arrow-right text-white"></i>
                      </span>
                    </div>
                    <div className="mt-2 inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                      <i className="fas fa-tag mr-1"></i> 38 products on sale
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            
            {/* Beauty Category */}
            <Link href="/shop?category=beauty&deals=true" className="group">
              <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform group-hover:-translate-y-2 h-60">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-500/80 to-violet-700/90 z-10"></div>
                <div className="absolute inset-0 bg-[url('https://placehold.co/400x300/8B5CF6/FFFFFF?text=Beauty')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"></div>
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-between">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 group-hover:bg-white/30 transition-all">
                    <i className="fas fa-spa text-white text-3xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">Beauty</h3>
                    <div className="flex items-center justify-between">
                      <p className="text-white/90">Up to 30% off</p>
                      <span className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center group-hover:bg-white/40 transition-all">
                        <i className="fas fa-arrow-right text-white"></i>
                      </span>
                    </div>
                    <div className="mt-2 inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white">
                      <i className="fas fa-tag mr-1"></i> 29 products on sale
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Beauty Deals */}
        <section className="mb-16" id="beauty-deals">
          <div className="relative mb-8">
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                <div className="mb-4 md:mb-0">
                  <h2 className="text-3xl font-bold text-purple-800">Beauty & Personal Care</h2>
                  <p className="text-purple-600 mt-2">Pamper yourself with exclusive deals on premium products</p>
                </div>
                <Link href="/shop?category=beauty&deals=true" className="flex items-center group bg-white px-4 py-2 rounded-full shadow-sm hover:shadow transition-all">
                  <span className="text-purple-700 font-medium">View All Deals</span>
                  <i className="fas fa-arrow-right ml-2 text-purple-500 transform group-hover:translate-x-1 transition-transform"></i>
                </Link>
              </div>
              <div className="absolute -top-3 -right-3 w-16 h-16 bg-purple-200 rounded-full opacity-50"></div>
              <div className="absolute bottom-4 right-8 w-8 h-8 bg-pink-300 rounded-full opacity-40"></div>
              <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-purple-400 rounded-full opacity-30"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'Premium Skincare Set', image: 'https://placehold.co/400x400/EC4899/FFFFFF?text=Skincare', price: '$69.99', originalPrice: '$99.99', discount: '30%', rating: 4.5, reviews: 118, badge: 'Limited Time Offer' },
              { name: 'Luxury Hair Care Bundle', image: 'https://placehold.co/400x400/F97316/FFFFFF?text=Haircare', price: '$59.99', originalPrice: '$79.99', discount: '25%', rating: 4.0, reviews: 87, badge: 'Best Seller' },
              { name: 'Professional Makeup Kit', image: 'https://placehold.co/400x400/8B5CF6/FFFFFF?text=Makeup', price: '$89.99', originalPrice: '$149.99', discount: '40%', rating: 5.0, reviews: 64, badge: 'Top Rated' },
              { name: 'Luxury Perfume Collection', image: 'https://placehold.co/400x400/06B6D4/FFFFFF?text=Fragrance', price: '$103.99', originalPrice: '$129.99', discount: '20%', rating: 3.5, reviews: 92, badge: 'New Arrival' }
            ].map((product, index) => (
              <div key={index} className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                      SAVE {product.discount}
                    </div>
                  </div>
                  <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-all z-10 text-gray-400 hover:text-red-500">
                    <i className="fas fa-heart"></i>
                  </button>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button className="bg-white text-purple-700 p-3 rounded-full hover:bg-purple-50 transition-colors transform hover:scale-105">
                      <i className="fas fa-eye"></i>
                    </button>
                    <button className="bg-purple-600 text-white p-3 rounded-full hover:bg-purple-700 transition-colors transform hover:scale-105">
                      <i className="fas fa-shopping-cart"></i>
                    </button>
                  </div>
                  <div className={`absolute bottom-3 left-3 text-xs font-bold text-white px-3 py-1 rounded-lg ${
                    product.badge === 'Limited Time Offer' ? 'bg-yellow-400/90 text-yellow-900' :
                    product.badge === 'Best Seller' ? 'bg-purple-500/90' :
                    product.badge === 'Top Rated' ? 'bg-green-500/90' :
                    'bg-blue-500/90'
                  } backdrop-blur-sm`}>
                    <i className={`fas ${
                      product.badge === 'Limited Time Offer' ? 'fa-clock' :
                      product.badge === 'Best Seller' ? 'fa-award' :
                      product.badge === 'Top Rated' ? 'fa-thumbs-up' :
                      'fa-tag'
                    } mr-1`}></i> {product.badge}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas ${
                          i < Math.floor(product.rating) ? 'fa-star' :
                          i < product.rating ? 'fa-star-half-alt' : 'far fa-star'
                        }`}></i>
                      ))}
                    </div>
                    <span className="bg-gray-100 text-gray-700 text-xs font-medium ml-2 px-2 py-0.5 rounded-full">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-purple-700 transition-colors">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">Complete skincare routine with anti-aging benefits</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-gray-400 line-through text-sm">{product.originalPrice}</span>
                      <span className="text-xl font-bold text-purple-700">{product.price}</span>
                    </div>
                    <div className="text-green-600 text-sm font-medium">
                      <i className="fas fa-check-circle mr-1"></i> In Stock
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="mb-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-800 opacity-90 rounded-2xl"></div>
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-10 rounded-full"></div>
            <div className="absolute top-20 right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
            <div className="absolute bottom-10 left-1/4 w-40 h-40 bg-white opacity-10 rounded-full"></div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white opacity-10 rounded-full"></div>
          </div>
          <div className="relative py-12 px-8 md:px-12 text-center max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-envelope text-white text-2xl"></i>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Get Exclusive Deals & Offers</h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join our community of deal hunters and save up to 50% on your favorite products. Be the first to know about flash sales and limited-time offers!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-tag text-white"></i>
                </div>
                <h3 className="text-white font-medium mb-1">Exclusive Discounts</h3>
                <p className="text-white/80 text-sm">Members-only deals not available elsewhere</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-gift text-white"></i>
                </div>
                <h3 className="text-white font-medium mb-1">Free Gifts</h3>
                <p className="text-white/80 text-sm">Surprise gifts with selected purchases</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className="fas fa-bell text-white"></i>
                </div>
                <h3 className="text-white font-medium mb-1">Early Access</h3>
                <p className="text-white/80 text-sm">Shop new arrivals before anyone else</p>
              </div>
            </div>
            
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-3 rounded-lg border-0 shadow-lg focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-yellow-600 transition shadow-lg transform hover:scale-105"
              >
                <i className="fas fa-paper-plane mr-2"></i>Subscribe Now
              </button>
            </form>
            
            <div className="text-white/90 text-sm mb-4">Join over 25,000+ happy subscribers</div>
            <p className="text-xs text-white/70 mt-4 max-w-md mx-auto">
              By subscribing, you agree to receive marketing emails from us. We respect your privacy and you can unsubscribe at any time.
            </p>
          </div>
        </section>

        {/* Category Quick Navigation */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">Shop Deals By Category</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Browse our hottest deals across popular categories and find exactly what you're looking for at unbeatable prices.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Electronics', image: 'https://placehold.co/400x300/3B82F6/FFFFFF?text=Electronics+Deals', discount: 'Up to 40% off', products: '120+', icon: 'fas fa-laptop' },
              { name: 'Fashion', image: 'https://placehold.co/400x300/ec4899/FFFFFF?text=Fashion+Deals', discount: 'Up to 50% off', products: '85+', icon: 'fas fa-tshirt' },
              { name: 'Home & Kitchen', image: 'https://placehold.co/400x300/f59e0b/FFFFFF?text=Home+Deals', discount: 'Up to 35% off', products: '95+', icon: 'fas fa-couch' },
              { name: 'Beauty', image: 'https://placehold.co/400x300/8B5CF6/FFFFFF?text=Beauty+Deals', discount: 'Up to 30% off', products: '70+', icon: 'fas fa-spa' }
            ].map((category, index) => (
              <Link key={index} href={`#${category.name.toLowerCase().replace(/\s+/g, '-')}-deals`} className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60 z-10"></div>
                <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="relative z-20 p-6 flex flex-col items-center justify-between h-full min-h-[180px]">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-auto group-hover:bg-purple-600/30 transition-all duration-300 transform group-hover:scale-110">
                    <i className={`${category.icon} text-white text-2xl`}></i>
                  </div>
                  <div className="text-center mt-auto">
                    <h3 className="font-bold text-white text-xl mb-1 group-hover:text-yellow-300 transition-colors">{category.name}</h3>
                    <p className="text-white/90 font-medium mb-2">{category.discount}</p>
                    <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">
                      <i className="fas fa-tag mr-1"></i> {category.products} products
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Flash Deals Section */}
        <section className="mb-16" id="flash-deals">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg blur opacity-25"></div>
                <div className="relative bg-gradient-to-r from-red-500 to-orange-500 text-white p-2 rounded-lg mr-3">
                  <i className="fas fa-bolt text-xl"></i>
                </div>
              </div>
              <div>
                <h2 className="text-3xl font-bold">Flash Deals</h2>
                <p className="text-gray-600">Limited-time offers that won't last long!</p>
              </div>
            </div>
            <Link href="/shop?deals=flash" className="group flex items-center bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
              <span className="text-purple-700 font-medium mr-2 group-hover:mr-3 transition-all">View All Deals</span>
              <i className="fas fa-arrow-right text-purple-700 group-hover:translate-x-1 transition-transform"></i>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              { name: 'Premium Wireless Headphones', image: 'https://placehold.co/400x400/3B82F6/FFFFFF?text=Headphones', price: '$119.99', originalPrice: '$199.99', discount: '40%', rating: 4.5, reviews: 128 },
              { name: 'Smart Fitness Watch', image: 'https://placehold.co/400x400/06B6D4/FFFFFF?text=Smartwatch', price: '$104.99', originalPrice: '$149.99', discount: '30%', rating: 4.0, reviews: 95 },
              { name: '4K Digital Camera', image: 'https://placehold.co/400x400/10B981/FFFFFF?text=Camera', price: '$449.99', originalPrice: '$599.99', discount: '25%', rating: 5.0, reviews: 42 },
              { name: 'High-Speed Blender', image: 'https://placehold.co/400x400/F59E0B/FFFFFF?text=Blender', price: '$84.49', originalPrice: '$129.99', discount: '35%', rating: 4.5, reviews: 78 }
            ].map((product, index) => (
              <div key={index} className="group relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 z-10">
                    <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                      SAVE {product.discount}
                    </div>
                  </div>
                  <button className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-white transition-all z-10 text-gray-400 hover:text-red-500">
                    <i className="fas fa-heart"></i>
                  </button>
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button className="bg-white text-purple-700 p-3 rounded-full hover:bg-purple-50 transition-colors transform hover:scale-105">
                      <i className="fas fa-eye"></i>
                    </button>
                    <button className="bg-purple-600 text-white p-3 rounded-full hover:bg-purple-700 transition-colors transform hover:scale-105">
                      <i className="fas fa-shopping-cart"></i>
                    </button>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-red-500/90 backdrop-blur-sm text-xs font-bold text-white px-3 py-1 rounded-lg">
                    <i className="fas fa-bolt mr-1"></i> Flash Deal
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`fas ${
                          i < Math.floor(product.rating) ? 'fa-star' :
                          i < product.rating ? 'fa-star-half-alt' : 'far fa-star'
                        }`}></i>
                      ))}
                    </div>
                    <span className="bg-gray-100 text-gray-700 text-xs font-medium ml-2 px-2 py-0.5 rounded-full">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-purple-700 transition-colors">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">Noise cancelling with 30hr battery life</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex flex-col">
                      <span className="text-gray-400 line-through text-sm">{product.originalPrice}</span>
                      <span className="text-xl font-bold text-purple-700">{product.price}</span>
                    </div>
                    <div className="text-green-600 text-sm font-medium">
                      <i className="fas fa-check-circle mr-1"></i> In Stock
                    </div>
                  </div>
                  <div className="mt-2 pt-3 border-t border-gray-100">
                    <p className="text-xs font-medium text-gray-700 mb-2">Offer ends in:</p>
                    <div className="flex justify-center space-x-2">
                      <div className="bg-gray-800 text-white text-center px-2 py-1 rounded-md w-10">
                        <span className="text-sm font-bold">05</span>
                        <p className="text-xs text-gray-300">Hours</p>
                      </div>
                      <div className="bg-gray-800 text-white text-center px-2 py-1 rounded-md w-10">
                        <span className="text-sm font-bold">23</span>
                        <p className="text-xs text-gray-300">Mins</p>
                      </div>
                      <div className="bg-gray-800 text-white text-center px-2 py-1 rounded-md w-10">
                        <span className="text-sm font-bold">47</span>
                        <p className="text-xs text-gray-300">Secs</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}