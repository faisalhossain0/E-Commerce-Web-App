'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import SearchAutocomplete from './SearchAutocomplete'
import Notification from './Notification'
import { getCartCount } from '@/lib/cart'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode
    setIsDarkMode(newDarkMode)
    document.documentElement.classList.toggle('dark-mode')
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light')
  }

  // Load saved theme on component mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true)
      document.documentElement.classList.add('dark-mode')
    }
    
    // Update cart count
    setCartCount(getCartCount())
    
    // Listen for cart updates
    const handleCartUpdate = () => setCartCount(getCartCount())
    window.addEventListener('cartUpdated', handleCartUpdate)
    
    return () => window.removeEventListener('cartUpdated', handleCartUpdate)
  }, [])

  return (
    <>
      <Notification />
      <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" className="text-2xl font-bold text-indigo-600">
              ShopEase
            </Link>
          </div>
          
          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <SearchAutocomplete />
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">Home</Link>
            <Link href="/shop" className="text-gray-600 hover:text-indigo-600 transition">Shop</Link>
            <Link href="/categories" className="text-gray-600 hover:text-indigo-600 transition">Categories</Link>
            <Link href="/deals" className="text-gray-600 hover:text-indigo-600 transition">Deals</Link>
            <Link href="/blog" className="text-gray-600 hover:text-indigo-600 transition">Blog</Link>
            <Link href="/contact" className="text-gray-600 hover:text-indigo-600 transition">Contact</Link>
          </nav>
          
          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Link href="/wishlist" className="text-gray-600 hover:text-indigo-600 transition relative">
              <i className="fas fa-heart text-xl"></i>
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
            </Link>
            <Link href="/cart" className="text-gray-600 hover:text-indigo-600 transition relative">
              <i className="fas fa-shopping-cart text-xl"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link href="/account" className="text-gray-600 hover:text-indigo-600 transition">
              <i className="fas fa-user text-xl"></i>
            </Link>
            <button 
              onClick={toggleDarkMode}
              className="text-gray-600 hover:text-indigo-600 transition"
            >
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-xl`}></i>
            </button>
            <button 
              className="md:hidden text-gray-600 hover:text-indigo-600 transition"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
          </div>
        </div>
        
        {/* Mobile Search */}
        <div className="mt-3 md:hidden">
          <SearchAutocomplete />
        </div>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden">
            <nav className="mt-3 flex flex-col space-y-3 pb-3">
              <Link href="/shop" className="text-gray-600 hover:text-indigo-600 transition">Shop</Link>
              <Link href="/categories" className="text-gray-600 hover:text-indigo-600 transition">Categories</Link>
              <Link href="/deals" className="text-gray-600 hover:text-indigo-600 transition">Deals</Link>
              <Link href="/blog" className="text-gray-600 hover:text-indigo-600 transition">Blog</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
    </>
  )
}