'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function OrderTrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState('')
  const [orderData, setOrderData] = useState(null)

  const trackingSteps = [
    { status: 'Order Placed', date: '2024-01-15 10:30 AM', completed: true },
    { status: 'Processing', date: '2024-01-15 2:45 PM', completed: true },
    { status: 'Shipped', date: '2024-01-16 9:15 AM', completed: true },
    { status: 'Out for Delivery', date: '2024-01-17 8:00 AM', completed: false },
    { status: 'Delivered', date: 'Pending', completed: false }
  ]

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault()
    if (trackingNumber) {
      setOrderData({
        orderId: 'ORD-001',
        status: 'Shipped',
        estimatedDelivery: '2024-01-17'
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Track Your Order</h1>
            <p className="text-xl text-gray-600">Enter your order number to see the latest updates</p>
          </div>

          {/* Tracking Form */}
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Enter order number (e.g., ORD-001)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Track Order
              </button>
            </form>
          </div>

          {/* Tracking Results */}
          {orderData && (
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">Order Status</h2>
                <div className="flex items-center space-x-4">
                  <span className="text-lg">Order #{orderData.orderId}</span>
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {orderData.status}
                  </span>
                </div>
                <p className="text-gray-600 mt-2">
                  Estimated delivery: {orderData.estimatedDelivery}
                </p>
              </div>

              {/* Progress Timeline */}
              <div className="space-y-6">
                {trackingSteps.map((step, index) => (
                  <div key={index} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.completed 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {step.completed ? (
                        <i className="fas fa-check text-sm"></i>
                      ) : (
                        <span className="text-sm">{index + 1}</span>
                      )}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between items-center">
                        <h3 className={`font-medium ${
                          step.completed ? 'text-gray-900' : 'text-gray-500'
                        }`}>
                          {step.status}
                        </h3>
                        <span className="text-gray-500 text-sm">{step.date}</span>
                      </div>
                      {index < trackingSteps.length - 1 && (
                        <div className={`w-px h-6 ml-4 mt-2 ${
                          step.completed ? 'bg-green-500' : 'bg-gray-200'
                        }`}></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center">
                  <i className="fas fa-info-circle text-blue-600 mr-3"></i>
                  <div>
                    <h4 className="font-medium text-blue-900">Delivery Information</h4>
                    <p className="text-blue-700 text-sm">
                      Your package is on its way! You'll receive an SMS notification when it's out for delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-12 bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Need Help?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-headset text-blue-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Contact Support</h3>
                <p className="text-gray-600 text-sm mb-4">Get help from our customer service team</p>
                <button className="text-blue-600 hover:underline">Chat Now</button>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-phone text-green-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm mb-4">Speak directly with our support team</p>
                <button className="text-blue-600 hover:underline">+1 (555) 123-4567</button>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-envelope text-purple-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600 text-sm mb-4">Send us your questions or concerns</p>
                <button className="text-blue-600 hover:underline">support@shopease.com</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}