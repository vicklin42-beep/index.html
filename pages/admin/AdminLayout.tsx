import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ShoppingBag, PieChart, Calendar } from 'lucide-react';

const AdminLayout = () => {
  const navItems = [
    { to: '/admin', icon: LayoutDashboard, label: '概覽報表', end: true },
    { to: '/admin/inventory', icon: BookOpen, label: '庫存管理' },
    { to: '/admin/orders', icon: ShoppingBag, label: '訂單管理' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold tracking-wider">NTUST ADMIN</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink 
              key={item.to} 
              to={item.to}
              end={item.end}
              className={({ isActive }) => `flex items-center px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-primary-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-6 text-xs text-slate-500 border-t border-slate-800">
          v1.0.0
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;