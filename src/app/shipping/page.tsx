import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Shipping Information</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold text-blue-900 mb-4">Free Shipping</h2>
              <p className="text-blue-700 mb-4">Enjoy free standard shipping on orders over $50!</p>
              <ul className="text-blue-700 space-y-2">
                <li>• 5-7 business days delivery</li>
                <li>• Available nationwide</li>
                <li>• No minimum weight limit</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h2 className="text-2xl font-semibold text-green-900 mb-4">Express Shipping</h2>
              <p className="text-green-700 mb-4">Need it fast? Get express delivery for $15</p>
              <ul className="text-green-700 space-y-2">
                <li>• 1-2 business days delivery</li>
                <li>• Order by 2 PM for next day</li>
                <li>• Available in major cities</li>
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Methods</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="border border-gray-300 px-4 py-2 text-left">Method</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Cost</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Delivery Time</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Tracking</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Standard Shipping</td>
                      <td className="border border-gray-300 px-4 py-2">Free (orders $50+)</td>
                      <td className="border border-gray-300 px-4 py-2">5-7 business days</td>
                      <td className="border border-gray-300 px-4 py-2">✓ Included</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Express Shipping</td>
                      <td className="border border-gray-300 px-4 py-2">$15</td>
                      <td className="border border-gray-300 px-4 py-2">1-2 business days</td>
                      <td className="border border-gray-300 px-4 py-2">✓ Included</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Overnight Shipping</td>
                      <td className="border border-gray-300 px-4 py-2">$25</td>
                      <td className="border border-gray-300 px-4 py-2">Next business day</td>
                      <td className="border border-gray-300 px-4 py-2">✓ Included</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Processing Time</h2>
              <p className="text-gray-600 mb-4">
                Orders are typically processed within 1-2 business days. Processing time may be longer during peak seasons or sales events.
              </p>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>Orders placed before 2 PM EST are processed the same day</li>
                <li>Weekend orders are processed on the next business day</li>
                <li>Custom or personalized items may require additional processing time</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">International Shipping</h2>
              <p className="text-gray-600 mb-4">
                We currently ship to select international destinations. International shipping rates and delivery times vary by location.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-yellow-800">
                  <i className="fas fa-exclamation-triangle mr-2"></i>
                  International orders may be subject to customs duties and taxes, which are the responsibility of the recipient.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Shipping Restrictions</h2>
              <ul className="list-disc pl-6 text-gray-600 space-y-2">
                <li>We do not ship to P.O. boxes for certain items</li>
                <li>Some products may have shipping restrictions based on local regulations</li>
                <li>Hazardous materials cannot be shipped via express methods</li>
                <li>Large items may require special delivery arrangements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Order Tracking</h2>
              <p className="text-gray-600 mb-4">
                Once your order ships, you'll receive a tracking number via email. You can track your package using our order tracking page or directly on the carrier's website.
              </p>
              <div className="flex space-x-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  Track Your Order
                </button>
                <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50">
                  Contact Support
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