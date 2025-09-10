import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Bell, User, LogOut, Globe } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  const [cctvTimeout, setCctvTimeout] = useState<NodeJS.Timeout | null>(null);
  const [showCctvAlert, setShowCctvAlert] = useState(false);

  const handleCctvClick = () => {
    if (cctvTimeout) clearTimeout(cctvTimeout);
    setShowCctvAlert(false);
    const timeout = setTimeout(() => {
      setShowCctvAlert(true);
    }, 12000);
    setCctvTimeout(timeout);
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/report-person', label: 'Report Person' },
    { path: '/report-item', label: 'Report Item' },
    { path: '/search', label: 'Search' },
    { path: '/map', label: 'Map' },
    ...(user?.role === 'admin' ? [{ path: '/admin', label: 'Admin' }] : [])
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-full p-2">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">SahaYatri</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'bg-orange-100 text-orange-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {/* CCTV Detection Button */}
            {user && (
              <button
                onClick={handleCctvClick}
                className="bg-black text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-900 transition-colors"
              >
                CCTV Detection
              </button>
            )}
            {/* Language Selector */}
            <div className="relative">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-gray-100 border border-gray-300 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="en">EN</option>
                <option value="hi">हि</option>
                <option value="mr">मर</option>
              </select>
            </div>

            {/* Notifications */}
            <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-2 w-2"></span>
            </button>

            {/* User Menu */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <div className="bg-orange-100 rounded-full p-2">
                  <User className="h-4 w-4 text-orange-600" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
        {/* CCTV Alert */}
        {showCctvAlert && (
          <div className="fixed top-20 right-6 z-50 bg-red-600 text-white px-6 py-4 rounded-lg shadow-lg animate-bounce">
            <strong>CCTV Alert:</strong><br />
            Potential match found for nandani
            <button
              className="ml-4 text-white underline"
              onClick={() => setShowCctvAlert(false)}
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;