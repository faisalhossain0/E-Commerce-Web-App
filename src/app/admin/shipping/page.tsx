'use client';

import { useState } from 'react';

import Link from 'next/link';

export default function AdminShipping() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`flex h-screen overflow-hidden ${isDarkMode ? 'dark' : ''}`}>
            {/* Sidebar */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white shadow-md z-30">
        <div className="flex items-center justify-between p-4 border-b">
          <Link href="/" className="text-2xl font-bold text-indigo-600">ShopEase</Link>
          <span className="px-2 py-1 text-xs font-semibold text-white bg-indigo-600 rounded-md">Admin</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            <li>
              <Link href="/admin" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-tachometer-alt w-5 h-5 mr-3"></i>
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/products" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-box w-5 h-5 mr-3"></i>
                <span>Products</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/orders" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-shopping-cart w-5 h-5 mr-3"></i>
                <span>Orders</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/customers" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-users w-5 h-5 mr-3"></i>
                <span>Customers</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/categories" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-tags w-5 h-5 mr-3"></i>
                <span>Categories</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/discounts" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-percent w-5 h-5 mr-3"></i>
                <span>Discounts</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/content" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-file-alt w-5 h-5 mr-3"></i>
                <span>Content</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/analytics" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-chart-line w-5 h-5 mr-3"></i>
                <span>Analytics</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/reports" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-chart-bar w-5 h-5 mr-3"></i>
                <span>Reports</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/users" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-user-shield w-5 h-5 mr-3"></i>
                <span>Users</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/notifications" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-bell w-5 h-5 mr-3"></i>
                <span>Notifications</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/security" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-shield-alt w-5 h-5 mr-3"></i>
                <span>Security</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/appearance" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-palette w-5 h-5 mr-3"></i>
                <span>Appearance</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/communications" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-envelope w-5 h-5 mr-3"></i>
                <span>Communications</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/shipping" className="sidebar-link bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600 flex items-center px-4 py-3" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-truck w-5 h-5 mr-3"></i>
                <span>Shipping</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/settings" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-cog w-5 h-5 mr-3"></i>
                <span>Settings</span>
              </Link>
            </li>
          </ul>
          
          <div className="mt-8 px-4">
            <div className="p-4 bg-indigo-50 rounded-lg">
              <h4 className="text-sm font-medium text-indigo-800 mb-2">Need Help?</h4>
              <p className="text-xs text-indigo-700 mb-3">Check our documentation for help with admin features.</p>
              <a href="#" className="text-xs font-medium text-indigo-600 hover:text-indigo-800 transition">
                View Documentation <i className="fas fa-arrow-right ml-1"></i>
              </a>
            </div>
          </div>
        </nav>
        
        <div className="p-4 border-t">
          <div className="flex items-center">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin" className="w-10 h-10 rounded-full mr-3" />
            <div>
              <p className="text-sm font-medium">John Doe</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
            <div className="ml-auto">
              <button className="text-gray-500 hover:text-indigo-600 transition">
                <i className="fas fa-sign-out-alt"></i>
              </button>
            </div>
          </div>
        </div>
      </aside>
      
      <main className="flex-1 overflow-y-auto bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-20">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-semibold text-gray-800">Shipping & Tax Settings</h1>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">Add Shipping Zone</button>
          </div>
        </header>
        
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Shipping Zones</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">United States</p>
                    <p className="text-xs text-gray-500">Free shipping over $50</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                    <button className="text-red-600 hover:text-red-900"><i className="fas fa-trash-alt"></i></button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Canada</p>
                    <p className="text-xs text-gray-500">$15 flat rate</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                    <button className="text-red-600 hover:text-red-900"><i className="fas fa-trash-alt"></i></button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">International</p>
                    <p className="text-xs text-gray-500">$25 flat rate</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                    <button className="text-red-600 hover:text-red-900"><i className="fas fa-trash-alt"></i></button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Tax Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Enable Tax Calculation</span>
                  <input type="checkbox" className="rounded border-gray-300 text-indigo-600" defaultChecked />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Default Tax Rate</label>
                  <div className="flex items-center">
                    <input type="number" defaultValue="8.5" className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm" />
                    <span className="ml-2 text-sm text-gray-500">%</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Tax Display</label>
                  <select className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm">
                    <option>Excluding tax</option>
                    <option>Including tax</option>
                    <option>Both</option>
                  </select>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Tax Inclusive Pricing</span>
                  <input type="checkbox" className="rounded border-gray-300 text-indigo-600" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium mb-4">Payment Methods</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <i className="fab fa-cc-stripe text-2xl text-blue-600 mr-3"></i>
                  <div>
                    <p className="text-sm font-medium">Stripe</p>
                    <p className="text-xs text-gray-500">Credit cards</p>
                  </div>
                </div>
                <input type="checkbox" className="rounded border-gray-300 text-indigo-600" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <i className="fab fa-paypal text-2xl text-blue-800 mr-3"></i>
                  <div>
                    <p className="text-sm font-medium">PayPal</p>
                    <p className="text-xs text-gray-500">Digital wallet</p>
                  </div>
                </div>
                <input type="checkbox" className="rounded border-gray-300 text-indigo-600" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <i className="fas fa-university text-2xl text-green-600 mr-3"></i>
                  <div>
                    <p className="text-sm font-medium">Bank Transfer</p>
                    <p className="text-xs text-gray-500">Direct payment</p>
                  </div>
                </div>
                <input type="checkbox" className="rounded border-gray-300 text-indigo-600" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}