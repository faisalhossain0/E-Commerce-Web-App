'use client';

import { useState } from 'react';

import Link from 'next/link';

export default function AdminCommunications() {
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
              <Link href="/admin/communications" className="sidebar-link bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600 flex items-center px-4 py-3" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
                <i className="fas fa-envelope w-5 h-5 mr-3"></i>
                <span>Communications</span>
              </Link>
            </li>
            <li>
              <Link href="/admin/shipping" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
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
            <h1 className="text-xl font-semibold text-gray-800">Communications</h1>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg">Send Campaign</button>
          </div>
        </header>
        
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Email Templates</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Order Confirmation</p>
                    <p className="text-xs text-gray-500">Sent when order is placed</p>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Shipping Notification</p>
                    <p className="text-xs text-gray-500">Sent when order ships</p>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                </div>
                
                <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                  <div>
                    <p className="text-sm font-medium">Welcome Email</p>
                    <p className="text-xs text-gray-500">Sent to new customers</p>
                  </div>
                  <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium mb-4">Newsletter Management</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Total Subscribers</span>
                  <span className="text-lg font-bold">2,847</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Active Campaigns</span>
                  <span className="text-lg font-bold">3</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Open Rate</span>
                  <span className="text-lg font-bold">24.5%</span>
                </div>
                
                <button className="w-full bg-indigo-100 text-indigo-700 py-2 rounded-lg hover:bg-indigo-200 transition">
                  Create Newsletter
                </button>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium mb-4">Customer Messages</h3>
            <div className="space-y-4">
              <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Customer" className="w-10 h-10 rounded-full mr-3" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">Sarah Johnson</p>
                    <span className="text-xs text-gray-500">2 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-700">Hi, I have a question about my recent order #ORD-7246. When will it be shipped?</p>
                  <div className="mt-2 flex space-x-2">
                    <button className="text-xs bg-indigo-600 text-white px-3 py-1 rounded">Reply</button>
                    <button className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded">Mark as Read</button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Customer" className="w-10 h-10 rounded-full mr-3" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium">Michael Chen</p>
                    <span className="text-xs text-gray-500">5 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-700">Great service! The product arrived quickly and exactly as described. Thank you!</p>
                  <div className="mt-2 flex space-x-2">
                    <button className="text-xs bg-indigo-600 text-white px-3 py-1 rounded">Reply</button>
                    <button className="text-xs bg-gray-200 text-gray-700 px-3 py-1 rounded">Mark as Read</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}