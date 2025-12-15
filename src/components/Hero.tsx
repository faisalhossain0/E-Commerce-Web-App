import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `url('data:image/svg+xml,%3Csvg width="20" height="20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 0h20v20H0z" fill="none"%3E%3C/path%3E%3Cpath d="M10 10l5-5M10 10l-5 5M10 10l5 5M10 10l-5-5" stroke="%23fff" stroke-width=".5"%3E%3C/path%3E%3C/svg%3E')`,
          backgroundSize: '20px 20px'
        }}></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0 animate-slide-up">
            <span className="inline-block bg-white bg-opacity-20 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
              Limited Time Offer
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
              Summer Collection <span className="text-yellow-300">2023</span>
            </h1>
            <p className="text-xl mb-6 text-indigo-100">
              Discover the season's hottest styles with up to 50% off on selected items.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <Link 
                href="/shop" 
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105 shadow-lg flex items-center justify-center"
              >
                <span>Shop Now</span>
                <i className="fas fa-arrow-right ml-2"></i>
              </Link>
              <Link 
                href="/deals" 
                className="border-2 border-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-indigo-600 transition transform hover:scale-105 flex items-center justify-center"
              >
                <i className="fas fa-tag mr-2"></i>
                <span>View Deals</span>
              </Link>
            </div>
            <div className="mt-8 flex items-center">
              <div className="flex -space-x-2">
                <Image 
                  src="https://randomuser.me/api/portraits/women/17.jpg" 
                  alt="Customer" 
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <Image 
                  src="https://randomuser.me/api/portraits/men/32.jpg" 
                  alt="Customer" 
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <Image 
                  src="https://randomuser.me/api/portraits/women/23.jpg" 
                  alt="Customer" 
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              </div>
              <div className="ml-4">
                <div className="flex text-yellow-300">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
                <p className="text-sm">Trusted by 10,000+ happy customers</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 relative animate-fade-in">
            <Image 
              src="/images/hero-banner.svg" 
              alt="Summer Sale" 
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl w-full transform hover:scale-105 transition duration-500"
            />
            <div className="absolute -bottom-5 -left-5 bg-yellow-400 text-indigo-900 rounded-lg py-2 px-4 font-bold shadow-lg animate-pulse">
              <span className="text-2xl">50%</span>
              <span className="text-lg">OFF</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </section>
  )
}