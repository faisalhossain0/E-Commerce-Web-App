import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-800 to-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Footer Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 pb-12 border-b border-gray-700">
          <div className="mb-8 lg:mb-0">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-600 rounded-full p-2 mr-3">
                <i className="fas fa-shopping-bag text-white text-xl"></i>
              </div>
              <h2 className="text-2xl font-bold">ShopEase</h2>
            </div>
            <p className="text-gray-400 max-w-md mb-6">Your one-stop destination for premium products at competitive prices. We're committed to providing an exceptional shopping experience.</p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-700 hover:bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300">
                <i className="fab fa-pinterest"></i>
              </a>
              <a href="#" className="bg-gray-700 hover:bg-indigo-600 h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          <div className="w-full lg:w-auto">
            <div className="bg-gray-700 rounded-xl p-6 max-w-md mx-auto lg:mx-0">
              <h3 className="text-xl font-bold mb-3">Download Our App</h3>
              <p className="text-gray-400 mb-4">Shop on the go with our mobile app. Get exclusive app-only deals and manage your orders easily.</p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <a href="#" className="flex items-center bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition">
                  <i className="fab fa-apple text-2xl mr-2"></i>
                  <div>
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-semibold">App Store</div>
                  </div>
                </a>
                <a href="#" className="flex items-center bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition">
                  <i className="fab fa-google-play text-2xl mr-2"></i>
                  <div>
                    <div className="text-xs">Get it on</div>
                    <div className="text-sm font-semibold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="bg-indigo-600 h-6 w-1 mr-3 rounded-full"></span>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li><Link href="/" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Home</Link></li>
              <li><Link href="/shop" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Shop</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Contact</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Blog</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="bg-indigo-600 h-6 w-1 mr-3 rounded-full"></span>
              Customer Service
            </h3>
            <ul className="space-y-3">
              <li><Link href="/shipping" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Shipping Info</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Returns & Refunds</Link></li>
              <li><Link href="/order-tracking" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Order Tracking</Link></li>
              <li><Link href="/wishlist" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Wishlist</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Gift Cards</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition flex items-center"><i className="fas fa-chevron-right text-xs mr-2 text-indigo-400"></i> Secure Payment</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="bg-indigo-600 h-6 w-1 mr-3 rounded-full"></span>
              Contact Us
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start">
                <div className="bg-gray-700 rounded-full p-2 mr-3 mt-1">
                  <i className="fas fa-map-marker-alt text-indigo-400"></i>
                </div>
                <span>123 Commerce St, Shopping City, SC 12345</span>
              </li>
              <li className="flex items-start">
                <div className="bg-gray-700 rounded-full p-2 mr-3 mt-1">
                  <i className="fas fa-phone-alt text-indigo-400"></i>
                </div>
                <div>
                  <p>+1 (123) 456-7890</p>
                  <p className="text-sm text-gray-500">Mon-Fri: 9AM - 8PM</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-gray-700 rounded-full p-2 mr-3 mt-1">
                  <i className="fas fa-envelope text-indigo-400"></i>
                </div>
                <div>
                  <p>support@shopease.com</p>
                  <p className="text-sm text-gray-500">24/7 Customer Support</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center">
              <span className="bg-indigo-600 h-6 w-1 mr-3 rounded-full"></span>
              We Accept
            </h3>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <Image src="/images/visa.svg" alt="Visa" width={32} height={32} className="h-8" />
              </div>
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <Image src="/images/mastercard.svg" alt="Mastercard" width={32} height={32} className="h-8" />
              </div>
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <Image src="/images/paypal.svg" alt="PayPal" width={32} height={32} className="h-8" />
              </div>
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <Image src="/images/apple-pay.svg" alt="Apple Pay" width={32} height={32} className="h-8" />
              </div>
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <i className="fab fa-cc-discover text-white text-3xl"></i>
              </div>
              <div className="bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                <i className="fab fa-cc-amex text-white text-3xl"></i>
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="bg-indigo-600 h-6 w-1 mr-3 rounded-full"></span>
              Secure Shopping
            </h3>
            <div className="flex items-center space-x-3 mb-2">
              <i className="fas fa-shield-alt text-indigo-400 text-xl"></i>
              <span className="text-gray-400">SSL Secured Checkout</span>
            </div>
            <div className="flex items-center space-x-3">
              <i className="fas fa-lock text-indigo-400 text-xl"></i>
              <span className="text-gray-400">100% Data Protection</span>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-gray-400">&copy; 2023 ShopEase. All rights reserved.</p>
            <div className="flex space-x-4 mt-2 text-sm text-gray-500">
              <Link href="/privacy-policy" className="hover:text-gray-400 transition">Privacy Policy</Link>
              <span>|</span>
              <Link href="/terms" className="hover:text-gray-400 transition">Terms of Service</Link>
              <span>|</span>
              <Link href="/sitemap" className="hover:text-gray-400 transition">Sitemap</Link>
            </div>
          </div>
          <div className="flex items-center">
            <span className="text-gray-500 mr-2">Language:</span>
            <select className="bg-gray-700 text-white rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  )
}