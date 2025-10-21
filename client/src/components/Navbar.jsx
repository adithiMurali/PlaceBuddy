import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [userRole, setUserRole] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setUserRole(role || '');
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="quirky-card sticky top-0 z-50 mx-4 mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 quirky-card glow bounce flex items-center justify-center">
              <div className="text-3xl">🚀</div>
            </div>
            <div>
              <h1 className="text-2xl font-bold quirky-text">PlaceBuddy</h1>
              <p className="text-sm text-gray-600 capitalize font-semibold">{userRole} Dashboard</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {userRole === 'student' && (
              <>
                <button
                  onClick={() => navigate('/student')}
                  className={`px-6 py-3 rounded-2xl font-bold text-lg transition-all wobble ${
                    isActive('/student') 
                      ? 'quirky-btn' 
                      : 'quirky-card hover:glow'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <span>🏢</span>
                    <span>Companies</span>
                  </span>
                </button>
                <button
                  onClick={() => navigate('/student/calendar')}
                  className={`px-6 py-3 rounded-2xl font-bold text-lg transition-all wobble ${
                    isActive('/student/calendar') 
                      ? 'quirky-btn' 
                      : 'quirky-card hover:glow'
                  }`}
                >
                  <span className="flex items-center space-x-2">
                    <span>📅</span>
                    <span>Calendar</span>
                  </span>
                </button>
              </>
            )}
            
            {userRole === 'admin' && (
              <>
                <button
                  onClick={() => navigate('/admin')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin') 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/admin/companies')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive('/admin/companies') 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  Manage Companies
                </button>
              </>
            )}

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-2 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-semibold">
                    {userRole === 'admin' ? 'A' : 'S'}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 capitalize">{userRole}</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <div className="space-y-2">
              {userRole === 'student' && (
                <>
                  <button
                    onClick={() => {navigate('/student'); setIsMenuOpen(false);}}
                    className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive('/student') 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    Companies
                  </button>
                  <button
                    onClick={() => {navigate('/student/calendar'); setIsMenuOpen(false);}}
                    className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive('/student/calendar') 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    Calendar
                  </button>
                </>
              )}
              
              {userRole === 'admin' && (
                <>
                  <button
                    onClick={() => {navigate('/admin'); setIsMenuOpen(false);}}
                    className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive('/admin') 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {navigate('/admin/companies'); setIsMenuOpen(false);}}
                    className={`w-full text-left px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive('/admin/companies') 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    Manage Companies
                  </button>
                </>
              )}
              
              <div className="border-t border-gray-100 pt-4 mt-4">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}