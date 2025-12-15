'use client'
import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'

const blogPosts = [
  {
    id: '1',
    title: 'Summer Fashion Trends You Need to Know in 2023',
    excerpt: 'Discover the hottest summer fashion trends that are taking over this season. From vibrant colors to sustainable fashion choices, we\'ve got you covered with style tips and must-have items.',
    image: '/images/product-placeholder.svg',
    author: 'Sarah Johnson',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    date: 'June 15, 2023',
    category: 'Fashion',
    categoryColor: 'bg-indigo-100 text-indigo-800',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Top 10 Smart Home Devices Worth Investing In',
    excerpt: 'Transform your living space with these innovative smart home devices that combine convenience, security, and energy efficiency.',
    image: '/images/product-placeholder.svg',
    author: 'Michael Chen',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    date: 'June 10, 2023',
    category: 'Electronics',
    categoryColor: 'bg-blue-100 text-blue-800',
    readTime: '8 min read'
  },
  {
    id: '3',
    title: 'The Ultimate Skincare Routine for Every Skin Type',
    excerpt: 'Learn how to build an effective skincare routine tailored to your specific skin type with product recommendations and expert tips.',
    image: '/images/product-placeholder.svg',
    author: 'Emily Rodriguez',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    date: 'June 8, 2023',
    category: 'Beauty',
    categoryColor: 'bg-purple-100 text-purple-800',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'Kitchen Gadgets That Will Change How You Cook',
    excerpt: 'Discover innovative kitchen tools and appliances that can save you time, improve your cooking skills, and make meal preparation more enjoyable.',
    image: '/images/product-placeholder.svg',
    author: 'David Wilson',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    date: 'June 5, 2023',
    category: 'Home & Living',
    categoryColor: 'bg-yellow-100 text-yellow-800',
    readTime: '7 min read'
  },
  {
    id: '5',
    title: 'Sustainable Fashion: How to Build an Eco-Friendly Wardrobe',
    excerpt: 'Learn how to make more environmentally conscious fashion choices with tips on sustainable brands, materials, and shopping practices.',
    image: '/images/product-placeholder.svg',
    author: 'Sarah Johnson',
    avatar: 'https://randomuser.me/api/portraits/women/32.jpg',
    date: 'June 1, 2023',
    category: 'Fashion',
    categoryColor: 'bg-green-100 text-green-800',
    readTime: '9 min read'
  },
  {
    id: '6',
    title: '10 Clever Ways to Save Money While Shopping Online',
    excerpt: 'Master the art of finding the best deals online with these expert tips on coupon codes, cashback programs, price tracking, and more.',
    image: '/images/product-placeholder.svg',
    author: 'Alex Thompson',
    avatar: 'https://randomuser.me/api/portraits/men/25.jpg',
    date: 'May 28, 2023',
    category: 'Shopping Tips',
    categoryColor: 'bg-red-100 text-red-800',
    readTime: '5 min read'
  }
]

const categories = ['All Posts', 'Fashion', 'Electronics', 'Home & Living', 'Beauty', 'Shopping Tips']

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All Posts')

  return (
    <div className="bg-gray-50 text-gray-800 antialiased">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-indigo-600 transition">Home</Link>
            <i className="fas fa-chevron-right text-xs text-gray-400"></i>
            <span className="text-indigo-600 font-medium">Blog</span>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {/* Blog Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">ShopEase Blog</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Stay updated with the latest trends, shopping tips, product reviews, and more from our expert team.</p>
        </div>

        {/* Blog Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full transition ${
                activeCategory === category
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-12">
          <div className="md:flex">
            <div className="md:w-1/2">
              <Image 
                src={blogPosts[0].image} 
                alt={blogPosts[0].title} 
                width={600}
                height={400}
                className="w-full h-64 md:h-full object-cover"
              />
            </div>
            <div className="md:w-1/2 p-6 md:p-8">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span className={`${blogPosts[0].categoryColor} px-2 py-1 rounded-full text-xs font-semibold mr-3`}>
                  {blogPosts[0].category}
                </span>
                <span><i className="far fa-calendar-alt mr-1"></i> {blogPosts[0].date}</span>
                <span className="mx-2">•</span>
                <span><i className="far fa-clock mr-1"></i> {blogPosts[0].readTime}</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">{blogPosts[0].title}</h2>
              <p className="text-gray-600 mb-4">{blogPosts[0].excerpt}</p>
              <div className="flex items-center mb-4">
                <Image 
                  src={blogPosts[0].avatar} 
                  alt="Author" 
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full mr-3"
                />
                <span className="text-gray-700 font-medium">By {blogPosts[0].author}</span>
              </div>
              <Link 
                href={`/blog/${blogPosts[0].id}`} 
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Read More
              </Link>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.slice(1).map((post) => (
            <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
              <Image 
                src={post.image} 
                alt={post.title} 
                width={400}
                height={200}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span className={`${post.categoryColor} px-2 py-1 rounded-full text-xs font-semibold mr-3`}>
                    {post.category}
                  </span>
                  <span><i className="far fa-calendar-alt mr-1"></i> {post.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Image 
                      src={post.avatar} 
                      alt="Author" 
                      width={32}
                      height={32}
                      className="w-8 h-8 rounded-full mr-2"
                    />
                    <span className="text-gray-700 text-sm">{post.author}</span>
                  </div>
                  <Link 
                    href={`/blog/${post.id}`} 
                    className="text-indigo-600 hover:text-indigo-800 transition"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center space-x-2 mb-12">
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600 transition">
            <i className="fas fa-chevron-left"></i>
          </a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-600 text-white font-medium">1</a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600 transition">2</a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600 transition">3</a>
          <span className="text-gray-500">...</span>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600 transition">8</a>
          <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-600 transition">
            <i className="fas fa-chevron-right"></i>
          </a>
        </div>

        {/* Newsletter Section */}
        <section className="bg-indigo-100 rounded-xl p-8 mb-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-600 mb-6">Get the latest blog posts, shopping tips, and exclusive offers delivered straight to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button 
                type="submit" 
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-500 mt-4">By subscribing, you agree to receive marketing emails from us. You can unsubscribe at any time.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}