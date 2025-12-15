const fs = require('fs');
const path = require('path');

const sidebarCode = `      {/* Sidebar */}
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
      </aside>`;

const adminPages = [
  { file: 'page.tsx', activePage: 'dashboard' },
  { file: 'orders/page.tsx', activePage: 'orders' },
  { file: 'customers/page.tsx', activePage: 'customers' },
  { file: 'categories/page.tsx', activePage: 'categories' },
  { file: 'discounts/page.tsx', activePage: 'discounts' },
  { file: 'content/page.tsx', activePage: 'content' },
  { file: 'analytics/page.tsx', activePage: 'analytics' },
  { file: 'reports/page.tsx', activePage: 'reports' },
  { file: 'users/page.tsx', activePage: 'users' },
  { file: 'notifications/page.tsx', activePage: 'notifications' },
  { file: 'security/page.tsx', activePage: 'security' },
  { file: 'appearance/page.tsx', activePage: 'appearance' },
  { file: 'communications/page.tsx', activePage: 'communications' },
  { file: 'shipping/page.tsx', activePage: 'shipping' },
  { file: 'settings/page.tsx', activePage: 'settings' }
];

adminPages.forEach(({ file, activePage }) => {
  const filePath = path.join(__dirname, 'src', 'app', 'admin', file);
  
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove AdminSidebar import
    content = content.replace(/import AdminSidebar from [^;]+;/g, '');
    
    // Replace AdminSidebar component with inline code
    const sidebarWithActive = sidebarCode.replace(
      `<Link href="/admin/${activePage.replace('dashboard', '')}"`,
      `<Link href="/admin/${activePage.replace('dashboard', '')}" className="sidebar-link bg-indigo-50 border-l-4 border-indigo-600 text-indigo-600 flex items-center px-4 py-3"`
    );
    
    content = content.replace(/<AdminSidebar activePage="[^"]*" \/>/, sidebarWithActive);
    
    fs.writeFileSync(filePath, content);
    console.log(`Fixed ${file}`);
  }
});

console.log('All admin pages fixed with inline sidebar!');