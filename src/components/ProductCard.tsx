import Image from 'next/image'

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  discount?: number
  badge?: string
  description: string
  inStock: boolean
  freeShipping: boolean
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 border border-gray-100 product-card">
      <div className="relative">
        <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
          <i className="fas fa-image text-4xl text-gray-400"></i>
        </div>
        
        {/* Badges */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white font-bold px-3 py-1 rounded-full shadow-md">
            <span className="text-sm">{discountPercentage}% OFF</span>
          </div>
        )}
        
        {product.badge && (
          <div className="absolute bottom-3 left-3 bg-yellow-400 text-xs font-bold px-2 py-1 rounded-full flex items-center">
            <i className="fas fa-bolt mr-1"></i>
            <span>{product.badge}</span>
          </div>
        )}
        
        {/* Wishlist Button */}
        <div className="absolute top-3 right-3">
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-indigo-500 hover:text-white transition">
            <i className="fas fa-heart"></i>
          </button>
        </div>
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-3">
          <button className="bg-white p-3 rounded-full shadow-md hover:bg-indigo-500 hover:text-white transition transform hover:scale-110">
            <i className="fas fa-eye"></i>
          </button>
          <button className="bg-indigo-600 p-3 rounded-full shadow-md hover:bg-indigo-700 text-white transition transform hover:scale-110">
            <i className="fas fa-shopping-cart"></i>
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
            {product.category}
          </span>
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <i 
                key={i} 
                className={`fas ${i < Math.floor(product.rating) ? 'fa-star' : i < product.rating ? 'fa-star-half-alt' : 'far fa-star'}`}
              ></i>
            ))}
            <span className="text-gray-500 text-sm ml-1">({product.reviews})</span>
          </div>
        </div>
        
        <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-indigo-600 transition">
          {product.name}
        </h3>
        
        <p className="text-gray-600 mb-4">{product.description}</p>
        
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-gray-400 line-through text-sm">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
            <span className="text-indigo-600 font-bold text-xl">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition flex items-center">
            <i className="fas fa-shopping-cart mr-2"></i>
            <span>Add to Cart</span>
          </button>
        </div>
        
        <div className="mt-4 text-sm text-gray-500 flex items-center">
          {product.freeShipping && (
            <>
              <i className="fas fa-truck mr-2"></i>
              <span>Free shipping</span>
              <span className="mx-2">•</span>
            </>
          )}
          <i className="fas fa-box-open mr-2"></i>
          <span>{product.inStock ? 'In stock' : 'Out of stock'}</span>
        </div>
      </div>
    </div>
  )
}