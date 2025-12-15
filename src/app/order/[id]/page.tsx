import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Order } from '@/types'

const mockOrder: Order = {
  id: 'ORD-001',
  userId: '1',
  items: [
    { id: '1', name: 'Wireless Headphones', price: 299, quantity: 1, image: '/api/placeholder/80/80' },
    { id: '2', name: 'Smart Watch', price: 199, quantity: 1, image: '/api/placeholder/80/80' }
  ],
  total: 513,
  status: 'shipped',
  createdAt: '2024-01-15',
  shippingAddress: {
    street: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA'
  },
  paymentMethod: 'Credit Card'
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-100'
      case 'shipped': return 'text-blue-600 bg-blue-100'
      case 'processing': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Order #{mockOrder.id}</h1>
                <p className="text-gray-600">Placed on {mockOrder.createdAt}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(mockOrder.status)}`}>
                {mockOrder.status.charAt(0).toUpperCase() + mockOrder.status.slice(1)}
              </span>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Order Items</h2>
              <div className="space-y-4">
                {mockOrder.items.map(item => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <span className="font-medium">${item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p>{mockOrder.shippingAddress.street}</p>
                  <p>{mockOrder.shippingAddress.city}, {mockOrder.shippingAddress.state} {mockOrder.shippingAddress.zipCode}</p>
                  <p>{mockOrder.shippingAddress.country}</p>
                </div>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${mockOrder.total - 15}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>$15</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>${mockOrder.total}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex space-x-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Track Order
              </button>
              <button className="border border-gray-300 px-6 py-2 rounded-lg hover:bg-gray-50">
                Download Invoice
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}