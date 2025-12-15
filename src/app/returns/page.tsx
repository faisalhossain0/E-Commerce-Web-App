import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Returns & Refunds</h1>

          <div className="bg-green-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-semibold text-green-900 mb-4">30-Day Return Policy</h2>
            <p className="text-green-700">
              We offer a hassle-free 30-day return policy. If you're not completely satisfied with your purchase, 
              you can return it for a full refund or exchange.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Return Eligibility</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-green-600 mb-3">✓ Returnable Items</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Items in original condition</li>
                    <li>Unused products with tags attached</li>
                    <li>Items in original packaging</li>
                    <li>Products purchased within 30 days</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-red-600 mb-3">✗ Non-Returnable Items</h3>
                  <ul className="list-disc pl-6 text-gray-600 space-y-2">
                    <li>Personalized or custom items</li>
                    <li>Perishable goods</li>
                    <li>Intimate or sanitary products</li>
                    <li>Digital downloads</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">How to Return</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-2xl font-bold">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Initiate Return</h3>
                  <p className="text-gray-600 text-sm">Contact our support team or use your account to start a return request</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-2xl font-bold">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Pack & Ship</h3>
                  <p className="text-gray-600 text-sm">Pack the item securely and use our prepaid return label</p>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-blue-600 text-2xl font-bold">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Get Refund</h3>
                  <p className="text-gray-600 text-sm">Receive your refund within 5-7 business days after we receive the item</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Refund Information</h2>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold mb-3">Refund Timeline</h3>
                    <ul className="text-gray-600 space-y-2">
                      <li>• Processing: 1-2 business days</li>
                      <li>• Credit card: 3-5 business days</li>
                      <li>• PayPal: 1-2 business days</li>
                      <li>• Bank transfer: 5-7 business days</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-3">Refund Method</h3>
                    <ul className="text-gray-600 space-y-2">
                      <li>• Same payment method used for purchase</li>
                      <li>• Full purchase price refunded</li>
                      <li>• Original shipping costs included</li>
                      <li>• Return shipping is free</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Exchanges</h2>
              <p className="text-gray-600 mb-4">
                Need a different size or color? We offer free exchanges for the same item in a different variant.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-blue-800">
                  <i className="fas fa-info-circle mr-2"></i>
                  Exchanges are processed faster than returns. Your new item ships as soon as we receive the original.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Damaged or Defective Items</h2>
              <p className="text-gray-600 mb-4">
                If you receive a damaged or defective item, please contact us immediately. We'll provide a prepaid return label and expedite your replacement or refund.
              </p>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-red-800">
                  <i className="fas fa-exclamation-triangle mr-2"></i>
                  Please take photos of damaged items before returning them to help us improve our packaging and shipping processes.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-600 mb-6">
                Have questions about returns or need help with your return? Our customer service team is here to help.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fas fa-comments mr-2"></i>
                  Live Chat
                </button>
                <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <i className="fas fa-phone mr-2"></i>
                  Call Support
                </button>
                <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <i className="fas fa-envelope mr-2"></i>
                  Email Us
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}