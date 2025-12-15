'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';


export default function AdminDashboard() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Initialize charts after component mounts
    if (typeof window !== 'undefined') {
      import('chart.js/auto').then((Chart) => {
        initCharts(Chart.default);
      });
    }
  }, []);

  const initCharts = (Chart: any) => {
    // Sales Chart
    const salesCtx = document.getElementById('salesChart') as HTMLCanvasElement;
    if (salesCtx) {
      // Destroy existing chart if it exists
      const existingChart = Chart.getChart(salesCtx);
      if (existingChart) {
        existingChart.destroy();
      }
      
      new Chart(salesCtx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'This Week',
            data: [1200, 1900, 1500, 2500, 2200, 3000, 2800],
            borderColor: '#4F46E5',
            backgroundColor: 'rgba(79, 70, 229, 0.1)',
            borderWidth: 2,
            tension: 0.4,
            fill: true
          }, {
            label: 'Last Week',
            data: [1000, 1700, 1400, 2000, 1800, 2500, 2300],
            borderColor: '#9CA3AF',
            borderWidth: 2,
            borderDash: [5, 5],
            tension: 0.4,
            fill: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'top' as const,
              align: 'end' as const,
              labels: {
                boxWidth: 10,
                usePointStyle: true,
                pointStyle: 'circle' as const
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: {
                drawBorder: false
              },
              ticks: {
                callback: function(value) {
                  return '$' + value;
                }
              }
            },
            x: {
              grid: {
                display: false
              }
            }
          }
        }
      });
    }

    // Products Chart
    const productsCtx = document.getElementById('productsChart') as HTMLCanvasElement;
    if (productsCtx) {
      // Destroy existing chart if it exists
      const existingChart = Chart.getChart(productsCtx);
      if (existingChart) {
        existingChart.destroy();
      }
      
      new Chart(productsCtx, {
        type: 'doughnut',
        data: {
          labels: ['Electronics', 'Clothing', 'Home & Kitchen', 'Beauty', 'Other'],
          datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
              '#4F46E5', // Indigo
              '#10B981', // Green
              '#F59E0B', // Yellow
              '#EC4899', // Pink
              '#6B7280'  // Gray
            ],
            borderWidth: 0,
            hoverOffset: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '70%',
          plugins: {
            legend: {
              position: 'bottom' as const,
              labels: {
                boxWidth: 10,
                usePointStyle: true,
                pointStyle: 'circle' as const
              }
            }
          }
        }
      });
    }
  };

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
      
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden fixed bottom-4 right-4 z-40">
        <button 
          onClick={() => setIsMobileSidebarOpen(true)}
          className="bg-indigo-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>
      
      {/* Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-50 z-50">
          <div className="absolute right-0 top-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300">
            <div className="flex items-center justify-between p-4 border-b">
              <Link href="/" className="text-2xl font-bold text-indigo-600">ShopEase</Link>
              <button 
                onClick={() => setIsMobileSidebarOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <nav className="overflow-y-auto py-4">
              <ul className="space-y-1">
                <li>
                  <Link href="/admin" className="sidebar-link bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600 flex items-center px-4 py-3">
                    <i className="fas fa-tachometer-alt w-5 h-5 mr-3"></i>
                    <span>Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/products" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-box w-5 h-5 mr-3"></i>
                    <span>Products</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/orders" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-shopping-cart w-5 h-5 mr-3"></i>
                    <span>Orders</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/customers" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-users w-5 h-5 mr-3"></i>
                    <span>Customers</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/categories" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-tags w-5 h-5 mr-3"></i>
                    <span>Categories</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/discounts" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-percent w-5 h-5 mr-3"></i>
                    <span>Discounts</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/analytics" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-chart-line w-5 h-5 mr-3"></i>
                    <span>Analytics</span>
                  </Link>
                </li>
                <li>
                  <Link href="/admin/settings" className="sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 transition">
                    <i className="fas fa-cog w-5 h-5 mr-3"></i>
                    <span>Settings</span>
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Top Header */}
        <header className="bg-white shadow-sm sticky top-0 z-20">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative hidden md:block">
                <input 
                  type="text" 
                  placeholder="Search..." 
                  className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              </div>
              
              {/* Notifications */}
              <div className="relative">
                <button className="text-gray-500 hover:text-indigo-600 transition">
                  <i className="fas fa-bell text-xl"></i>
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">3</span>
                </button>
              </div>
              
              {/* Messages */}
              <div className="relative">
                <button className="text-gray-500 hover:text-indigo-600 transition">
                  <i className="fas fa-envelope text-xl"></i>
                  <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">5</span>
                </button>
              </div>
              
              {/* Dark Mode Toggle */}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-gray-500 hover:text-indigo-600 transition"
              >
                <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'} text-xl`}></i>
              </button>
            </div>
          </div>
        </header>
        
        {/* Dashboard Content */}
        <div className="p-4 md:p-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg mb-6 overflow-hidden">
            <div className="p-6 sm:p-8 md:p-10 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mt-20 -mr-20"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-10 rounded-full -mb-10 -ml-10"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Admin" className="w-12 h-12 rounded-full border-2 border-white mr-4" />
                  <div>
                    <h2 className="text-2xl font-bold">Welcome back, John!</h2>
                    <p className="text-indigo-100">Here's what's happening with your store today.</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center">
                    <div className="p-3 rounded-full bg-white/20 mr-4">
                      <i className="fas fa-shopping-cart text-xl"></i>
                    </div>
                    <div>
                      <p className="text-sm text-indigo-100">Today's Orders</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center">
                    <div className="p-3 rounded-full bg-white/20 mr-4">
                      <i className="fas fa-dollar-sign text-xl"></i>
                    </div>
                    <div>
                      <p className="text-sm text-indigo-100">Today's Revenue</p>
                      <p className="text-2xl font-bold">$1,284.50</p>
                    </div>
                  </div>
                  
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center">
                    <div className="p-3 rounded-full bg-white/20 mr-4">
                      <i className="fas fa-users text-xl"></i>
                    </div>
                    <div>
                      <p className="text-sm text-indigo-100">New Customers</p>
                      <p className="text-2xl font-bold">12</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/admin/products" className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all">
                    <i className="fas fa-plus mr-2"></i> Add Product
                  </Link>
                  <Link href="/admin/orders" className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all">
                    <i className="fas fa-list mr-2"></i> View Orders
                  </Link>
                  <Link href="/admin/analytics" className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-all">
                    <i className="fas fa-chart-bar mr-2"></i> Analytics
                  </Link>
                </div>
              </div>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Total Sales */}
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-500">Total Sales</h3>
                <span className="text-green-500 text-xs font-medium">+12.5%</span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold">$24,780</p>
                <div className="p-2 bg-green-100 rounded-md">
                  <i className="fas fa-chart-line text-green-500"></i>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Compared to $22,032 last month</p>
            </div>
            
            {/* Total Orders */}
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
                <span className="text-green-500 text-xs font-medium">+8.2%</span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold">1,482</p>
                <div className="p-2 bg-blue-100 rounded-md">
                  <i className="fas fa-shopping-cart text-blue-500"></i>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Compared to 1,369 last month</p>
            </div>
            
            {/* Total Customers */}
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-500">Total Customers</h3>
                <span className="text-green-500 text-xs font-medium">+5.7%</span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold">8,642</p>
                <div className="p-2 bg-purple-100 rounded-md">
                  <i className="fas fa-users text-purple-500"></i>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Compared to 8,176 last month</p>
            </div>
            
            {/* Conversion Rate */}
            <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-gray-500">Conversion Rate</h3>
                <span className="text-red-500 text-xs font-medium">-2.1%</span>
              </div>
              <div className="flex items-end justify-between">
                <p className="text-2xl font-bold">3.42%</p>
                <div className="p-2 bg-yellow-100 rounded-md">
                  <i className="fas fa-percentage text-yellow-500"></i>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Compared to 3.49% last month</p>
            </div>
          </div>
          
          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Sales Overview Chart */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Sales Overview</h3>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-600 rounded-md">Weekly</button>
                  <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100 rounded-md">Monthly</button>
                  <button className="px-3 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100 rounded-md">Yearly</button>
                </div>
              </div>
              <div className="h-64">
                <canvas id="salesChart"></canvas>
              </div>
            </div>
            
            {/* Top Products Chart */}
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">Top Products</h3>
                <button className="text-sm text-indigo-600 hover:text-indigo-800 transition">View All</button>
              </div>
              <div className="h-64">
                <canvas id="productsChart"></canvas>
              </div>
            </div>
          </div>
          
          {/* Recent Orders & Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders */}
            <div className="lg:col-span-2 bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-medium">Recent Orders</h3>
                <button className="text-sm text-indigo-600 hover:text-indigo-800 transition">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">#ORD-7246</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Customer" className="w-6 h-6 rounded-full mr-2" />
                          <span className="text-sm text-gray-900">Sarah Johnson</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-500">Aug 15, 2023</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-900">$128.50</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Completed</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-eye"></i></button>
                          <button className="text-gray-600 hover:text-gray-900"><i className="fas fa-edit"></i></button>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">#ORD-7245</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://randomuser.me/api/portraits/men/45.jpg" alt="Customer" className="w-6 h-6 rounded-full mr-2" />
                          <span className="text-sm text-gray-900">Michael Chen</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-500">Aug 15, 2023</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-900">$74.99</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">Processing</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-eye"></i></button>
                          <button className="text-gray-600 hover:text-gray-900"><i className="fas fa-edit"></i></button>
                        </div>
                      </td>
                    </tr>
                    
                    <tr>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">#ORD-7244</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Customer" className="w-6 h-6 rounded-full mr-2" />
                          <span className="text-sm text-gray-900">Emily Rodriguez</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-500">Aug 14, 2023</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-sm text-gray-900">$249.99</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-100 rounded-full">Shipped</span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex space-x-2">
                          <button className="text-indigo-600 hover:text-indigo-900"><i className="fas fa-eye"></i></button>
                          <button className="text-gray-600 hover:text-gray-900"><i className="fas fa-edit"></i></button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-3 border-t text-center">
                <button className="text-sm text-indigo-600 hover:text-indigo-800 transition">Load More</button>
              </div>
            </div>
            
            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b">
                <h3 className="text-lg font-medium">Recent Activity</h3>
                <button className="text-sm text-indigo-600 hover:text-indigo-800 transition">View All</button>
              </div>
              <div className="p-4">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                      <i className="fas fa-shopping-cart text-green-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="font-medium">New order</span> from <span className="font-medium">Sarah Johnson</span></p>
                      <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                      <i className="fas fa-user-plus text-blue-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="font-medium">New customer</span> registered</p>
                      <p className="text-xs text-gray-500 mt-1">15 minutes ago</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center mr-3">
                      <i className="fas fa-star text-yellow-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="font-medium">New review</span> for <span className="font-medium">Wireless Headphones</span></p>
                      <p className="text-xs text-gray-500 mt-1">32 minutes ago</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                      <i className="fas fa-box text-purple-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="font-medium">Product updated</span>: <span className="font-medium">Smart Watch Pro</span></p>
                      <p className="text-xs text-gray-500 mt-1">45 minutes ago</p>
                    </div>
                  </li>
                  
                  <li className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
                      <i className="fas fa-exclamation-circle text-red-500 text-sm"></i>
                    </div>
                    <div>
                      <p className="text-sm"><span className="font-medium">Low stock alert</span> for <span className="font-medium">Bluetooth Speakers</span></p>
                      <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}