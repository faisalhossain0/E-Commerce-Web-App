'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

const allCategories = [
  {
    name: 'Electronics',
    icon: 'fas fa-laptop',
    productCount: '1,200+',
    subcategories: [
      { name: 'Smartphones', icon: 'fas fa-mobile-alt', count: '350+' },
      { name: 'Laptops & Computers', icon: 'fas fa-laptop', count: '280+' },
      { name: 'Tablets', icon: 'fas fa-tablet-alt', count: '120+' },
      { name: 'Cameras', icon: 'fas fa-camera', count: '95+' },
      { name: 'Audio & Headphones', icon: 'fas fa-headphones', count: '210+' },
      { name: 'Wearable Technology', icon: 'fas fa-watch', count: '85+' }
    ]
  },
  {
    name: 'Fashion',
    icon: 'fas fa-tshirt',
    productCount: '850+',
    subcategories: [
      { name: "Men's Clothing", icon: 'fas fa-tshirt', count: '320+' },
      { name: "Women's Clothing", icon: 'fas fa-female', count: '380+' },
      { name: "Kids' Clothing", icon: 'fas fa-child', count: '150+' },
      { name: 'Shoes', icon: 'fas fa-shoe-prints', count: '200+' },
      { name: 'Watches', icon: 'fas fa-clock', count: '95+' },
      { name: 'Jewelry', icon: 'fas fa-gem', count: '120+' }
    ]
  },
  {
    name: 'Home & Kitchen',
    icon: 'fas fa-home',
    productCount: '650+',
    subcategories: [
      { name: 'Furniture', icon: 'fas fa-couch', count: '180+' },
      { name: 'Kitchen & Dining', icon: 'fas fa-utensils', count: '220+' },
      { name: 'Bedding & Linens', icon: 'fas fa-bed', count: '140+' },
      { name: 'Appliances', icon: 'fas fa-blender', count: '110+' },
      { name: 'Home Decor', icon: 'fas fa-paint-roller', count: '160+' },
      { name: 'Storage & Organization', icon: 'fas fa-box', count: '90+' }
    ]
  },
  {
    name: 'Beauty & Personal Care',
    icon: 'fas fa-spa',
    productCount: '420+',
    subcategories: [
      { name: 'Skincare', icon: 'fas fa-spa', count: '150+' },
      { name: 'Makeup', icon: 'fas fa-magic', count: '120+' },
      { name: 'Hair Care', icon: 'fas fa-cut', count: '80+' },
      { name: 'Fragrance', icon: 'fas fa-spray-can', count: '70+' },
      { name: 'Personal Care', icon: 'fas fa-shower', count: '90+' },
      { name: "Men's Grooming", icon: 'fas fa-user-tie', count: '60+' }
    ]
  },
  {
    name: 'Books',
    icon: 'fas fa-book',
    productCount: '300+',
    subcategories: [
      { name: 'Fiction', icon: 'fas fa-book', count: '120+' },
      { name: 'Non-Fiction', icon: 'fas fa-book-open', count: '80+' },
      { name: "Children's Books", icon: 'fas fa-child', count: '50+' },
      { name: 'Textbooks', icon: 'fas fa-graduation-cap', count: '30+' },
      { name: 'eBooks', icon: 'fas fa-tablet-alt', count: '15+' },
      { name: 'Audiobooks', icon: 'fas fa-headphones', count: '5+' }
    ]
  },
  {
    name: 'Sports & Outdoors',
    icon: 'fas fa-basketball-ball',
    productCount: '280+',
    subcategories: [
      { name: 'Exercise & Fitness', icon: 'fas fa-dumbbell', count: '90+' },
      { name: 'Outdoor Recreation', icon: 'fas fa-hiking', count: '70+' },
      { name: 'Team Sports', icon: 'fas fa-basketball-ball', count: '60+' },
      { name: 'Water Sports', icon: 'fas fa-swimming-pool', count: '30+' },
      { name: 'Cycling', icon: 'fas fa-bicycle', count: '20+' },
      { name: 'Camping & Hiking', icon: 'fas fa-campground', count: '10+' }
    ]
  },
  {
    name: 'Toys & Games',
    icon: 'fas fa-gamepad',
    productCount: '200+',
    subcategories: [
      { name: 'Action Figures', icon: 'fas fa-robot', count: '60+' },
      { name: 'Board Games', icon: 'fas fa-chess', count: '50+' },
      { name: 'Dolls & Accessories', icon: 'fas fa-baby', count: '40+' },
      { name: 'Puzzles', icon: 'fas fa-puzzle-piece', count: '30+' },
      { name: 'Educational Toys', icon: 'fas fa-graduation-cap', count: '15+' },
      { name: 'Outdoor Play', icon: 'fas fa-sun', count: '5+' }
    ]
  },
  {
    name: 'Automotive',
    icon: 'fas fa-car',
    productCount: '150+',
    subcategories: [
      { name: 'Car Parts & Accessories', icon: 'fas fa-cogs', count: '50+' },
      { name: 'Tools & Equipment', icon: 'fas fa-tools', count: '40+' },
      { name: 'Car Electronics', icon: 'fas fa-car-battery', count: '30+' },
      { name: 'Motorcycle Parts', icon: 'fas fa-motorcycle', count: '20+' },
      { name: 'Oils & Fluids', icon: 'fas fa-oil-can', count: '7+' },
      { name: 'Car Care', icon: 'fas fa-spray-can', count: '3+' }
    ]
  }
]

const brands = [
  { name: 'Apple', logo: '/images/brands/apple.svg', products: '450+' },
  { name: 'Samsung', logo: '/images/brands/samsung.svg', products: '380+' },
  { name: 'Nike', logo: '/images/brands/nike.svg', products: '320+' },
  { name: 'Adidas', logo: '/images/brands/adidas.svg', products: '290+' },
  { name: 'Sony', logo: '/images/brands/sony.svg', products: '210+' },
  { name: 'Microsoft', logo: '/images/brands/microsoft.svg', products: '180+' },
  { name: 'LG', logo: '/images/brands/lg.svg', products: '150+' },
  { name: 'HP', logo: '/images/brands/hp.svg', products: '140+' },
  { name: 'Dell', logo: '/images/brands/dell.svg', products: '130+' },
  { name: 'Canon', logo: '/images/brands/canon.svg', products: '120+' },
  { name: "Levi's", logo: '/images/brands/levi.svg', products: '110+' },
  { name: 'Puma', logo: '/images/brands/puma.svg', products: '100+' }
]

export default function Categories() {
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <main>
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">
              Home
            </Link>
            <span className="text-gray-500">/</span>
            <span className="text-indigo-600 font-medium">Categories</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="bg-gray-100 py-3 mb-8 rounded-lg shadow-sm">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link href="/" className="text-gray-600 hover:text-indigo-600 transition flex items-center">
                <i className="fas fa-home mr-1"></i> Home
              </Link>
              <span className="text-gray-500">/</span>
              <span className="text-indigo-600 font-medium flex items-center">
                <i className="fas fa-th-large mr-1"></i> Categories
              </span>
            </div>
          </div>
        </div>

        {/* Category Banner */}
        <div className="mb-12 relative rounded-xl overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90"></div>
          <div className="relative z-10 py-12 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between">
            <div className="text-white mb-8 md:mb-0 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Explore Our Categories</h1>
              <p className="text-indigo-100 text-lg max-w-lg">
                Discover thousands of products across our diverse range of categories. From the latest tech to fashion essentials, we've got everything you need.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center md:justify-start">
                <Link href="/shop" className="bg-white text-indigo-600 hover:bg-indigo-50 px-6 py-2 rounded-full font-medium transition duration-300 flex items-center">
                  <i className="fas fa-shopping-bag mr-2"></i> Shop Now
                </Link>
                <Link href="/deals" className="bg-indigo-800 text-white hover:bg-indigo-700 px-6 py-2 rounded-full font-medium transition duration-300 flex items-center">
                  <i className="fas fa-tag mr-2"></i> Today's Deals
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img src="/images/category-hero.svg" alt="Categories" className="h-48 w-auto" />
            </div>
          </div>
        </div>

        {/* Featured Categories */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Categories</h2>
            <Link href="#all-categories" className="text-indigo-600 hover:text-indigo-800 font-medium flex items-center transition-all duration-300">
              View All <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Electronics */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden group hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
              <Link href="/shop?category=electronics">
                <div className="relative h-48 overflow-hidden">
                  <img src="/images/categories/electronics.jpg" alt="Electronics" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 group-hover:opacity-70 transition"></div>
                  <div className="absolute bottom-0 left-0 p-4 w-full">
                    <span className="bg-indigo-600 text-white text-xs px-2 py-1 rounded-full">20% OFF</span>
                    <h3 className="text-white text-xl font-bold mt-2">Electronics</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-2">Latest gadgets and devices</p>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 text-sm">
                      <i className="fas fa-tag mr-1"></i> 1,200+ products
                    </span>
                    <span className="text-indigo-600 font-medium flex items-center">
                      Shop Now <i className="fas fa-arrow-right ml-2 group-hover:ml-3 transition-all"></i>
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Fashion */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition duration-300">
              <Link href="/shop?category=fashion">
                <div className="relative h-48 overflow-hidden">
                  <img src="/images/categories/fashion.jpg" alt="Fashion" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Fashion</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-2">Trendy clothing and accessories</p>
                  <span className="text-indigo-600 font-medium flex items-center">
                    Shop Now <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </Link>
            </div>

            {/* Home & Kitchen */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition duration-300">
              <Link href="/shop?category=home">
                <div className="relative h-48 overflow-hidden">
                  <img src="/images/categories/home.jpg" alt="Home & Kitchen" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Home & Kitchen</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-2">Furniture and home essentials</p>
                  <span className="text-indigo-600 font-medium flex items-center">
                    Shop Now <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </Link>
            </div>

            {/* Beauty */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden group hover:shadow-lg transition duration-300">
              <Link href="/shop?category=beauty">
                <div className="relative h-48 overflow-hidden">
                  <img src="/images/categories/beauty.jpg" alt="Beauty" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h3 className="text-white text-xl font-bold">Beauty & Personal Care</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-600 mb-2">Skincare, makeup and more</p>
                  <span className="text-indigo-600 font-medium flex items-center">
                    Shop Now <i className="fas fa-arrow-right ml-2"></i>
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* All Categories */}
        <section id="all-categories" className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">All Categories</h2>
              <p className="text-gray-600">Browse our complete collection of product categories</p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search categories..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-full md:w-64"
                />
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 mb-3">
              <i className="fas fa-filter mr-2"></i> Filter by category type:
            </p>
            <div className="flex flex-wrap gap-2">
              {['All', 'Electronics', 'Fashion', 'Home & Kitchen', 'Beauty & Personal Care', 'Books', 'Sports', 'Toys & Games'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-sm font-medium shadow-sm hover:shadow-md transition transform hover:-translate-y-0.5 ${
                    activeFilter === filter
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-700 text-white'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-200 hover:bg-indigo-50'
                  }`}
                >
                  <i className={`fas ${
                    filter === 'All' ? 'fa-th-large' :
                    filter === 'Electronics' ? 'fa-laptop' :
                    filter === 'Fashion' ? 'fa-tshirt' :
                    filter === 'Home & Kitchen' ? 'fa-home' :
                    filter === 'Beauty & Personal Care' ? 'fa-spa' :
                    filter === 'Books' ? 'fa-book' :
                    filter === 'Sports' ? 'fa-basketball-ball' :
                    'fa-gamepad'
                  } mr-1`}></i>
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {/* Electronics Subcategories */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-gradient-to-l from-indigo-600 to-indigo-500 text-white text-xs py-1 px-3 rounded-bl-lg">
                1,200+ Products
              </div>
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center mr-3">
                  <i className="fas fa-laptop text-indigo-600 text-lg"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-300">
                  Electronics
                </h3>
              </div>
              <ul className="space-y-3">
                <li>
                  <Link href="/shop?category=smartphones" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-mobile-alt mr-3 text-indigo-500"></i>
                    <span>Smartphones</span>
                    <span className="ml-auto text-xs text-gray-500">350+</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=laptops" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-laptop mr-3 text-indigo-500"></i>
                    <span>Laptops & Computers</span>
                    <span className="ml-auto text-xs text-gray-500">280+</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=tablets" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-tablet-alt mr-3 text-indigo-500"></i>
                    <span>Tablets</span>
                    <span className="ml-auto text-xs text-gray-500">120+</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=cameras" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-camera mr-3 text-indigo-500"></i>
                    <span>Cameras</span>
                    <span className="ml-auto text-xs text-gray-500">95+</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=audio" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-headphones mr-3 text-indigo-500"></i>
                    <span>Audio & Headphones</span>
                    <span className="ml-auto text-xs text-gray-500">210+</span>
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=wearables" className="text-gray-700 hover:text-indigo-600 transition flex items-center p-2 rounded-lg hover:bg-indigo-50">
                    <i className="fas fa-watch mr-3 text-indigo-500"></i>
                    <span>Wearable Technology</span>
                    <span className="ml-auto text-xs text-gray-500">85+</span>
                  </Link>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-gray-100">
                <Link href="/shop?category=electronics" className="text-indigo-600 font-medium hover:text-indigo-800 transition flex items-center justify-between">
                  <span>View All Electronics</span>
                  <i className="fas fa-arrow-right ml-1 transform group-hover:translate-x-1 transition-transform duration-300"></i>
                </Link>
              </div>
            </div>

            {/* Fashion Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Fashion</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=men" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-tshirt mr-2 text-gray-400"></i> Men's Clothing
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=women" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-female mr-2 text-gray-400"></i> Women's Clothing
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=kids" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-child mr-2 text-gray-400"></i> Kids' Clothing
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=shoes" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-shoe-prints mr-2 text-gray-400"></i> Shoes
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=watches" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-clock mr-2 text-gray-400"></i> Watches
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=jewelry" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-gem mr-2 text-gray-400"></i> Jewelry
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=fashion" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Home & Kitchen Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Home & Kitchen</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=furniture" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-couch mr-2 text-gray-400"></i> Furniture
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=kitchen" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-utensils mr-2 text-gray-400"></i> Kitchen & Dining
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=bedding" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-bed mr-2 text-gray-400"></i> Bedding & Linens
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=appliances" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-blender mr-2 text-gray-400"></i> Appliances
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=decor" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-paint-roller mr-2 text-gray-400"></i> Home Decor
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=storage" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-box mr-2 text-gray-400"></i> Storage & Organization
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=home" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Beauty & Personal Care Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Beauty & Personal Care</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=skincare" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-spa mr-2 text-gray-400"></i> Skincare
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=makeup" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-magic mr-2 text-gray-400"></i> Makeup
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=haircare" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-cut mr-2 text-gray-400"></i> Hair Care
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=fragrance" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-spray-can mr-2 text-gray-400"></i> Fragrance
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=personal-care" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-shower mr-2 text-gray-400"></i> Personal Care
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=mens-grooming" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-user-tie mr-2 text-gray-400"></i> Men's Grooming
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=beauty" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Books Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Books</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=fiction" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-book mr-2 text-gray-400"></i> Fiction
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=nonfiction" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-book-open mr-2 text-gray-400"></i> Non-Fiction
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=children-books" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-child mr-2 text-gray-400"></i> Children's Books
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=textbooks" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-graduation-cap mr-2 text-gray-400"></i> Textbooks
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=ebooks" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-tablet-alt mr-2 text-gray-400"></i> eBooks
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=audiobooks" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-headphones mr-2 text-gray-400"></i> Audiobooks
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=books" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Sports Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Sports & Outdoors</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=exercise" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-dumbbell mr-2 text-gray-400"></i> Exercise & Fitness
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=outdoor" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-hiking mr-2 text-gray-400"></i> Outdoor Recreation
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=team-sports" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-basketball-ball mr-2 text-gray-400"></i> Team Sports
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=water-sports" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-swimming-pool mr-2 text-gray-400"></i> Water Sports
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=cycling" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-bicycle mr-2 text-gray-400"></i> Cycling
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=camping" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-campground mr-2 text-gray-400"></i> Camping & Hiking
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=sports" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Toys & Games Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Toys & Games</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=action-figures" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-robot mr-2 text-gray-400"></i> Action Figures
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=board-games" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-chess mr-2 text-gray-400"></i> Board Games
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=dolls" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-baby mr-2 text-gray-400"></i> Dolls & Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=puzzles" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-puzzle-piece mr-2 text-gray-400"></i> Puzzles
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=educational" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-graduation-cap mr-2 text-gray-400"></i> Educational Toys
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=outdoor-toys" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-sun mr-2 text-gray-400"></i> Outdoor Play
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=toys" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Automotive Subcategories */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-xl font-semibold mb-4 text-indigo-600">Automotive</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/shop?category=car-parts" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-cogs mr-2 text-gray-400"></i> Car Parts & Accessories
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=tools" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-tools mr-2 text-gray-400"></i> Tools & Equipment
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=car-electronics" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-car-battery mr-2 text-gray-400"></i> Car Electronics
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=motorcycle" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-motorcycle mr-2 text-gray-400"></i> Motorcycle Parts
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=oils" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-oil-can mr-2 text-gray-400"></i> Oils & Fluids
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=car-care" className="text-gray-700 hover:text-indigo-600 transition flex items-center">
                    <i className="fas fa-spray-can mr-2 text-gray-400"></i> Car Care
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=automotive" className="text-indigo-600 font-medium hover:underline mt-2 inline-block">
                    View All <i className="fas fa-arrow-right ml-1"></i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Popular Brands Section */}
        <section className="mt-16 bg-gray-50 py-12 px-6 rounded-2xl shadow-sm">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">Shop by Brand</h2>
              <p className="text-gray-600">Discover products from your favorite brands</p>
            </div>
            <Link href="/brands" className="mt-4 md:mt-0 text-indigo-600 hover:text-indigo-800 font-medium flex items-center transition-all duration-300">
              View All Brands <i className="fas fa-arrow-right ml-2"></i>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {brands.map((brand, index) => (
              <Link key={index} href={`/shop?brand=${brand.name.toLowerCase()}`} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center hover:shadow-md hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1 group">
                <img src={brand.logo} alt={brand.name} className="h-12 mb-3" />
                <span className="text-sm font-medium text-gray-800 group-hover:text-indigo-600 transition-colors">
                  {brand.name}
                </span>
                <span className="text-xs text-gray-500 mt-1">{brand.products} products</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="mt-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90 rounded-2xl"></div>
          <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden opacity-10">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-full h-full transform scale-150">
              <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
              <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
            </svg>
          </div>
          <div className="relative z-10 py-12 px-8 md:px-16">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="text-white mb-8 md:mb-0 text-center md:text-left md:max-w-md">
                  <span className="bg-white bg-opacity-20 text-white text-xs px-3 py-1 rounded-full uppercase tracking-wider">
                    Join Our Community
                  </span>
                  <h2 className="text-3xl font-bold mt-4 mb-3">Stay Updated with ShopEase</h2>
                  <p className="text-indigo-100">
                    Subscribe to our newsletter and be the first to know about new arrivals, exclusive offers, seasonal sales, and more!
                  </p>

                  <div className="flex items-center mt-6 justify-center md:justify-start">
                    <div className="flex -space-x-2">
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="/images/avatars/user-1.jpg" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="/images/avatars/user-2.jpg" alt="User" />
                      <img className="w-8 h-8 rounded-full border-2 border-white" src="/images/avatars/user-3.jpg" alt="User" />
                    </div>
                    <span className="text-sm text-white ml-2">Join 25,000+ subscribers</span>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg w-full md:w-auto">
                  <h3 className="text-gray-800 font-semibold mb-3">Subscribe to Newsletter</h3>
                  <form className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Your Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-gray-600 block mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                      />
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="preferences" className="mr-2" />
                      <label htmlFor="preferences" className="text-sm text-gray-600">
                        I'm interested in receiving offers and promotions
                      </label>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-indigo-800 transition-all duration-300 flex items-center justify-center"
                    >
                      <i className="fas fa-paper-plane mr-2"></i> Subscribe Now
                    </button>
                    <p className="text-xs text-gray-500 text-center mt-2">
                      We respect your privacy. Unsubscribe at any time.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  )
}