import Link from 'next/link';

interface AdminSidebarProps {
  activePage: string;
}

export default function AdminSidebar({ activePage }: AdminSidebarProps) {
  const menuItems = [
    { href: '/admin', icon: 'fas fa-tachometer-alt', label: 'Dashboard', key: 'dashboard' },
    { href: '/admin/products', icon: 'fas fa-box', label: 'Products', key: 'products' },
    { href: '/admin/orders', icon: 'fas fa-shopping-cart', label: 'Orders', key: 'orders' },
    { href: '/admin/customers', icon: 'fas fa-users', label: 'Customers', key: 'customers' },
    { href: '/admin/categories', icon: 'fas fa-tags', label: 'Categories', key: 'categories' },
    { href: '/admin/discounts', icon: 'fas fa-percent', label: 'Discounts', key: 'discounts' },
    { href: '/admin/content', icon: 'fas fa-file-alt', label: 'Content', key: 'content' },
    { href: '/admin/analytics', icon: 'fas fa-chart-line', label: 'Analytics', key: 'analytics' },
    { href: '/admin/reports', icon: 'fas fa-chart-bar', label: 'Reports', key: 'reports' },
    { href: '/admin/users', icon: 'fas fa-user-shield', label: 'Users', key: 'users' },
    { href: '/admin/notifications', icon: 'fas fa-bell', label: 'Notifications', key: 'notifications' },
    { href: '/admin/security', icon: 'fas fa-shield-alt', label: 'Security', key: 'security' },
    { href: '/admin/appearance', icon: 'fas fa-palette', label: 'Appearance', key: 'appearance' },
    { href: '/admin/communications', icon: 'fas fa-envelope', label: 'Communications', key: 'communications' },
    { href: '/admin/shipping', icon: 'fas fa-truck', label: 'Shipping', key: 'shipping' },
    { href: '/admin/settings', icon: 'fas fa-cog', label: 'Settings', key: 'settings' }
  ];

  return (
    <aside className="hidden md:flex md:flex-col w-64 bg-white shadow-md z-30">
      <div className="flex items-center justify-between p-4 border-b">
        <Link href="/" className="text-2xl font-bold text-indigo-600">ShopEase</Link>
        <span className="px-2 py-1 text-xs font-semibold text-white bg-indigo-600 rounded-md">Admin</span>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.key}>
              <Link 
                href={item.href} 
                className={`sidebar-link flex items-center px-4 py-3 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 transition ${
                  activePage === item.key ? 'bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600' : ''
                }`}
              >
                <i className={`${item.icon} w-5 h-5 mr-3`}></i>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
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
  );
}