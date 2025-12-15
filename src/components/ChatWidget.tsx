'use client'
import { useState } from 'react'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (message.trim()) {
      console.log('Message sent:', message)
      setMessage('')
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 text-white rounded-full p-4 shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
      >
        <i className="fas fa-comments text-xl"></i>
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">1</span>
      </button>
      
      {isOpen && (
        <div className="absolute bottom-16 right-0 bg-white rounded-xl shadow-2xl w-80 md:w-96 overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-4 flex justify-between items-center">
            <div className="flex items-center">
              <div className="bg-white rounded-full p-2 mr-3">
                <i className="fas fa-headset text-indigo-600 text-lg"></i>
              </div>
              <div>
                <h3 className="font-bold">Customer Support</h3>
                <div className="flex items-center text-xs">
                  <span className="inline-block h-2 w-2 rounded-full bg-green-400 mr-2"></span>
                  <span>Online | Typically replies in minutes</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 transition bg-indigo-700 hover:bg-indigo-800 rounded-full h-8 w-8 flex items-center justify-center"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          <div className="h-96 p-4 overflow-y-auto">
            <div className="flex items-start mb-4">
              <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center mr-2 mt-1">
                <i className="fas fa-user text-indigo-600"></i>
              </div>
              <div className="bg-indigo-100 rounded-lg p-3 max-w-3/4">
                <p className="text-gray-800">Hello! Welcome to ShopEase customer support. How can I help you today?</p>
                <span className="text-xs text-gray-500 mt-1 block">10:00 AM</span>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2 mb-4">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-left px-4 py-2 rounded-lg transition">
                <i className="fas fa-question-circle mr-2 text-indigo-500"></i> What's your return policy?
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-left px-4 py-2 rounded-lg transition">
                <i className="fas fa-truck mr-2 text-indigo-500"></i> Track my order
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 text-left px-4 py-2 rounded-lg transition">
                <i className="fas fa-tag mr-2 text-indigo-500"></i> Current promotions
              </button>
            </div>
          </div>
          
          <div className="border-t p-4 bg-gray-50">
            <div className="flex">
              <input 
                type="text" 
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              />
              <button 
                onClick={handleSend}
                className="bg-indigo-600 text-white px-4 rounded-r-lg hover:bg-indigo-700 transition flex items-center justify-center"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}