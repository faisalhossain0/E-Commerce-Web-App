import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="text-9xl font-bold text-blue-600 mb-4">404</div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
            <p className="text-xl text-gray-600 mb-8">
              Sorry, we couldn't find the page you're looking for. It might have been moved, 
              deleted, or you entered the wrong URL.
            </p>
          </div>

          <div className="space-y-4 mb-8">
            <Link
              href="/"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              <i className="fas fa-home mr-2"></i>
              Go Home
            </Link>
            <div className="flex justify-center space-x-4">
              <Link
                href="/shop"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Browse Products
              </Link>
              <span className="text-gray-400">|</span>
              <Link
                href="/contact"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Contact Support
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">What can you do?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-search text-blue-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Search Products</h3>
                <p className="text-gray-600 text-sm">Find what you're looking for in our product catalog</p>
              </div>
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-tags text-green-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Browse Categories</h3>
                <p className="text-gray-600 text-sm">Explore our wide range of product categories</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-headset text-purple-600 text-2xl"></i>
                </div>
                <h3 className="font-semibold mb-2">Get Help</h3>
                <p className="text-gray-600 text-sm">Contact our support team for assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}