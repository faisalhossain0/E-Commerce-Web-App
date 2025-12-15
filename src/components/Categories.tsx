import Link from 'next/link'

const categories = [
  {
    name: 'Electronics',
    icon: 'fas fa-laptop',
    description: 'Latest gadgets and tech accessories for your digital lifestyle',
    color: 'from-blue-50 to-indigo-100',
    iconColor: 'text-indigo-500',
    hoverColor: 'group-hover:text-indigo-600',
    link: '/categories/electronics'
  },
  {
    name: 'Fashion',
    icon: 'fas fa-tshirt',
    description: 'Trendy clothing, accessories, and footwear for every season',
    color: 'from-pink-50 to-purple-100',
    iconColor: 'text-purple-500',
    hoverColor: 'group-hover:text-purple-600',
    link: '/categories/fashion'
  },
  {
    name: 'Home & Living',
    icon: 'fas fa-home',
    description: 'Beautiful decor, furniture, and essentials for your living space',
    color: 'from-green-50 to-teal-100',
    iconColor: 'text-teal-500',
    hoverColor: 'group-hover:text-teal-600',
    link: '/categories/home'
  },
  {
    name: 'Beauty',
    icon: 'fas fa-spa',
    description: 'Premium skincare, makeup, and personal care products',
    color: 'from-yellow-50 to-amber-100',
    iconColor: 'text-amber-500',
    hoverColor: 'group-hover:text-amber-600',
    link: '/categories/beauty'
  }
]

export default function Categories() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-sm font-semibold mb-3">
            DISCOVER
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our wide range of products across various categories tailored to meet your everyday needs with style and quality.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <Link key={index} href={category.link} className="group">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition transform group-hover:scale-105 border border-gray-100 h-full">
                <div className={`h-48 bg-gradient-to-br ${category.color} flex items-center justify-center relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <i className={`${category.icon} text-6xl ${category.iconColor} transform group-hover:scale-110 transition-transform duration-300`}></i>
                </div>
                <div className="p-6 text-center">
                  <h3 className={`font-bold text-xl mb-2 text-gray-800 ${category.hoverColor} transition`}>
                    {category.name}
                  </h3>
                  <p className="text-gray-600">{category.description}</p>
                  <div className={`mt-4 inline-flex items-center ${category.iconColor} font-medium`}>
                    <span>Shop Now</span>
                    <i className="fas fa-arrow-right ml-2 transform group-hover:translate-x-2 transition-transform"></i>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link 
            href="/categories" 
            className="inline-flex items-center justify-center px-8 py-3 border border-indigo-600 text-indigo-600 bg-white rounded-lg font-semibold hover:bg-indigo-600 hover:text-white transition duration-300 shadow-md"
          >
            <span>View All Categories</span>
            <i className="fas fa-th-large ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  )
}