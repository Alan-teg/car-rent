import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Bell,
  Settings,
  FileText,
  CreditCard,
  TrendingUp,
  LogOut,
  Car,
} from 'lucide-react';
import logo from '../assets/logo.svg';
import CarsCard from './pages/CarsCard';

const DashboardLayout = ({ children }) => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const navigate = useNavigate();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard', path: '/' },
    { icon: Car, label: 'Cars', id: 'cars', path: '/cars' },
    { icon: Users, label: 'Drivers', id: 'drivers', path: '/drivers' },
    { icon: Calendar, label: 'Bookings', id: 'bookings', path: '/bookings' },
    { icon: Bell, label: 'Notifications', id: 'notifications', path: '/notifications' },
    { icon: Settings, label: 'Settings', id: 'settings', path: '/settings' },
  ];

  const reportItems = [
    { icon: CreditCard, label: 'Payment Details', id: 'payment' },
    { icon: TrendingUp, label: 'Transactions', id: 'transactions' },
    { icon: FileText, label: 'Car Report', id: 'report' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white flex flex-col h-screen fixed left-0 top-0">
        {/* Logo */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <span className="text-xl font-bold">CAR RENT</span>
          </div>
        </div>

        {/* Sidebar nav */}
        <aside className="flex flex-col justify-between flex-1">
          <nav className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-1 mb-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveMenu(item.id);
                    if (item.path) navigate(item.path);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeMenu === item.id ? 'bg-blue-600' : 'hover:bg-gray-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>

            {/* Contenu dynamique local (ex: aperçu) */}
            {activeMenu === 'cars' && (
              <div className="mt-4">
                <CarsCard />
              </div>
            )}

            {/* Report items */}
            <div className="mb-4 mt-8">
              <p className="text-xs text-gray-500 uppercase px-4 mb-2">Report</p>
              <div className="space-y-1">
                {reportItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeMenu === item.id ? 'bg-blue-600' : 'hover:bg-gray-800'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>

          {/* Logout button */}
          <div className="p-4 border-t border-gray-800">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-6 ml-64">{children}</main>
    </div>
  );
};

export default DashboardLayout;



