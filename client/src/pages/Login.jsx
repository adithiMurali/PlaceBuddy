import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student'
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await API.post('/auth/login', formData);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('userRole', formData.role);
      
      if (formData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/student');
      }
    } catch (error) {
      alert(error.response?.data?.msg || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Fun floating shapes */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-pink-300 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute top-20 right-20 w-16 h-16 bg-blue-300 rounded-full opacity-60 animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-20 left-20 w-12 h-12 bg-green-300 rounded-full opacity-60 animate-bounce" style={{animationDelay: '2s'}}></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 bg-yellow-300 rounded-full opacity-60 animate-bounce" style={{animationDelay: '0.5s'}}></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 quirky-card glow bounce mb-6">
            <div className="text-4xl">🚀</div>
          </div>
          <h1 className="text-5xl font-bold quirky-text mb-4">Placement Portal</h1>
          <p className="text-xl text-white font-semibold">✨ Grind, Believe, Achieve! ✨</p>
        </div>

        {/* Login Form */}
        <div className="quirky-card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Role Selection */}
            <div>
              <label className="block text-lg font-bold text-gray-800 mb-4 quirky-text">🎯 Choose Your Role</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'student'})}
                  className={`p-4 rounded-2xl border-3 transition-all wobble ${
                    formData.role === 'student' 
                      ? 'border-pink-400 bg-gradient-to-r from-pink-100 to-purple-100 text-pink-700 shadow-lg' 
                      : 'border-gray-200 hover:border-pink-300 hover:bg-pink-50'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="text-2xl">🎓</div>
                    <span className="font-bold">Student</span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: 'admin'})}
                  className={`p-4 rounded-2xl border-3 transition-all wobble ${
                    formData.role === 'admin' 
                      ? 'border-blue-400 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 shadow-lg' 
                      : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <div className="text-2xl">👑</div>
                    <span className="font-bold">Admin</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3 quirky-text">📧 Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 border-3 border-pink-300 rounded-2xl focus:ring-4 focus:ring-pink-200 focus:border-pink-400 transition-all text-lg font-medium placeholder-gray-400"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-lg font-bold text-gray-800 mb-3 quirky-text">🔐 Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 border-3 border-blue-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-400 transition-all text-lg font-medium placeholder-gray-400"
                placeholder="Your secret password"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full quirky-btn py-4 text-xl font-bold disabled:opacity-50 disabled:cursor-not-allowed wobble"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>🚀 Launching...</span>
                </div>
              ) : (
                <span>🎉 Let's Go! 🎉</span>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 p-6 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl border-3 border-yellow-300">
            <p className="text-lg font-bold text-gray-800 mb-4 quirky-text">🎮 Demo Credentials</p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-white rounded-xl border-2 border-pink-200">
                <div className="text-2xl">🎓</div>
                <div>
                  <p className="font-bold text-pink-700">Student Account</p>
                  <p className="text-sm text-gray-600">student@example.com / password123</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-white rounded-xl border-2 border-blue-200">
                <div className="text-2xl">👑</div>
                <div>
                  <p className="font-bold text-blue-700">Admin Account</p>
                  <p className="text-sm text-gray-600">admin@example.com / password123</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-white font-semibold text-lg quirky-text">💫 Ready to Launch Your Career? 💫</p>
        </div>
      </div>
    </div>
  );
}
