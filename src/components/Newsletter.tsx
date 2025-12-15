'use client'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      console.log('Newsletter subscription:', email)
      alert('Thank you for subscribing!')
      setEmail('')
    }
  }

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          <div className="flex flex-col md:flex-row items-center p-8 md:p-12">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold mb-3">STAY UPDATED</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
              <p className="text-gray-600 mb-6">Get the latest updates on new products, upcoming sales, and exclusive offers directly to your inbox.</p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row">
                <input 
                  type="email" 
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-4 py-3 rounded-lg sm:rounded-r-none border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3 sm:mb-0"
                />
                <button 
                  type="submit"
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg sm:rounded-l-none font-semibold hover:bg-indigo-700 transition shadow-md"
                >
                  <span>Subscribe</span>
                  <i className="fas fa-paper-plane ml-2"></i>
                </button>
              </form>
              <p className="text-gray-500 text-sm mt-3">By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.</p>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center bg-indigo-50 rounded-lg p-6">
                  <div className="bg-indigo-100 rounded-full p-4 inline-block mb-4 text-indigo-600">
                    <i className="fas fa-tag text-3xl"></i>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Exclusive Deals</h3>
                  <p className="text-gray-600 text-sm">Be the first to know about our special promotions and discounts.</p>
                </div>
                <div className="text-center bg-indigo-50 rounded-lg p-6">
                  <div className="bg-indigo-100 rounded-full p-4 inline-block mb-4 text-indigo-600">
                    <i className="fas fa-gift text-3xl"></i>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Special Gifts</h3>
                  <p className="text-gray-600 text-sm">Receive complimentary gifts with purchases on special occasions.</p>
                </div>
                <div className="text-center bg-indigo-50 rounded-lg p-6">
                  <div className="bg-indigo-100 rounded-full p-4 inline-block mb-4 text-indigo-600">
                    <i className="fas fa-bell text-3xl"></i>
                  </div>
                  <h3 className="font-bold text-lg mb-2">New Arrivals</h3>
                  <p className="text-gray-600 text-sm">Stay updated on the latest products added to our collection.</p>
                </div>
                <div className="text-center bg-indigo-50 rounded-lg p-6">
                  <div className="bg-indigo-100 rounded-full p-4 inline-block mb-4 text-indigo-600">
                    <i className="fas fa-percent text-3xl"></i>
                  </div>
                  <h3 className="font-bold text-lg mb-2">Loyalty Rewards</h3>
                  <p className="text-gray-600 text-sm">Earn points with every purchase and redeem for discounts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}