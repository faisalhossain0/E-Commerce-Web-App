'use client';

import { useState } from 'react';

import Link from 'next/link';

export default function AdminContent() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`flex h-screen overflow-hidden ${isDarkMode ? 'dark' : ''}`}>
      {/* Sidebar */}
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
              <Link href="/admin/content" className="sidebar-link bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600 flex items-center px-4 py-3" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition">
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
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        <header className="bg-white shadow-sm sticky top-0 z-20">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-semibold text-gray-800">Content Management</h1>
            
            <div className="flex items-center space-x-4">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center transition-all">
                <i className="fas fa-plus mr-2"></i> Add Content
              </button>
              
              <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-gray-500 hover:text-indigo-600 transition">
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-xl`}></i>
              </button>
            </div>
          </div>
        </header>
        
        <div className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Pages</h3>
                <i className="fas fa-file-alt text-indigo-600 text-xl"></i>
              </div>
              <p className="text-3xl font-bold mb-2">12</p>
              <p className="text-sm text-gray-500">Total pages</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Blog Posts</h3>
                <i className="fas fa-blog text-indigo-600 text-xl"></i>
              </div>
              <p className="text-3xl font-bold mb-2">24</p>
              <p className="text-sm text-gray-500">Published posts</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Media Files</h3>
                <i className="fas fa-images text-indigo-600 text-xl"></i>
              </div>
              <p className="text-3xl font-bold mb-2">156</p>
              <p className="text-sm text-gray-500">Total files</p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b">
              <h2 className="text-lg font-medium">Recent Content</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">About Us Page</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="text-sm text-gray-900">Page</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Published</span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex space-x-2">
                        <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-edit"></i></button>
                        <button className="text-red-600 hover:text-red-900"><i className="fas fa-trash-alt"></i></button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}