import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

const sitePages = [
  {
    category: 'Main Pages',
    pages: [
      { name: 'Home', url: '/', description: 'Homepage with featured products and categories' },
      { name: 'Shop', url: '/shop', description: 'Browse all products with filters and search' },
      { name: 'Categories', url: '/categories', description: 'Product categories and subcategories' },
      { name: 'Deals', url: '/deals', description: 'Special offers and flash sales' }
    ]
  },
  {
    category: 'Shopping',
    pages: [
      { name: 'Shopping Cart', url: '/cart', description: 'Review and manage cart items' },
      { name: 'Wishlist', url: '/wishlist', description: 'Saved products for later' },
      { name: 'Checkout', url: '/checkout', description: 'Complete your purchase' },
      { name: 'Order Tracking', url: '/order-tracking', description: 'Track your order status' }
    ]
  },
  {
    category: 'Account',
    pages: [
      { name: 'Login', url: '/auth/login', description: 'Sign in to your account' },
      { name: 'Sign Up', url: '/auth/signup', description: 'Create a new account' },
      { name: 'My Account', url: '/account', description: 'Manage profile and orders' }
    ]
  },
  {
    category: 'Information',
    pages: [
      { name: 'About Us', url: '/about', description: 'Learn about our company' },
      { name: 'Contact', url: '/contact', description: 'Get in touch with us' },
      { name: 'FAQ', url: '/faq', description: 'Frequently asked questions' },
      { name: 'Blog', url: '/blog', description: 'Latest news and articles' }
    ]
  },
  {
    category: 'Policies',
    pages: [
      { name: 'Privacy Policy', url: '/privacy-policy', description: 'How we protect your data' },
      { name: 'Terms & Conditions', url: '/terms', description: 'Terms of service' },
      { name: 'Shipping Info', url: '/shipping', description: 'Shipping methods and costs' },
      { name: 'Returns & Refunds', url: '/returns', description: 'Return policy and process' }
    ]
  }
]

export default function SitemapPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Site Map</h1>
            <p className="text-xl text-gray-600">Find all pages and sections of our website</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sitePages.map((section, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6 pb-3 border-b">
                  {section.category}
                </h2>
                <div className="space-y-4">
                  {section.pages.map((page, pageIndex) => (
                    <div key={pageIndex}>
                      <Link 
                        href={page.url}
                        className="text-blue-600 hover:text-blue-700 font-medium hover:underline"
                      >
                        {page.name}
                      </Link>
                      <p className="text-gray-600 text-sm mt-1">{page.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-16 bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Website Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">20+</div>
                <p className="text-gray-600">Total Pages</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">5</div>
                <p className="text-gray-600">Main Categories</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <p className="text-gray-600">Mobile Responsive</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">24/7</div>
                <p className="text-gray-600">Support Available</p>
              </div>
            </div>
          </div>

          {/* Search Help */}
          <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">Can't find what you're looking for?</h2>
            <p className="text-blue-700 mb-6">
              Use our search feature or contact our support team for assistance
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search our website..."
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}