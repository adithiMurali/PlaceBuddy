import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CompanyCard from '../components/CompanyCard';
import API from '../api';

export default function StudentDashboard() {
  const [companies, setCompanies] = useState([]);
  const [appliedCompanies, setAppliedCompanies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCompanies: 0,
    appliedCount: 0,
    upcomingDeadlines: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [companiesRes, applicationsRes] = await Promise.all([
        API.get('/companies'),
        API.get('/apply/my-applications') // This endpoint would need to be created
      ]);
      
      setCompanies(companiesRes.data);
      setAppliedCompanies(applicationsRes.data || []);
      
      // Calculate stats
      const now = new Date();
      const upcomingDeadlines = companiesRes.data.filter(company => 
        new Date(company.deadline) > now
      ).length;
      
      setStats({
        totalCompanies: companiesRes.data.length,
        appliedCount: applicationsRes.data?.length || 0,
        upcomingDeadlines
      });
    } catch (err) {
      console.error('Error fetching data:', err);
      // If the my-applications endpoint doesn't exist, just fetch companies
      try {
        const res = await API.get('/companies');
        setCompanies(res.data);
        setStats(prev => ({ ...prev, totalCompanies: res.data.length }));
      } catch (fetchErr) {
        console.error('Error fetching companies:', fetchErr);
        alert('Failed to fetch company data. Please check your backend connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const apply = async (id) => {
    try {
      await API.post('/apply/' + id);
      alert('Applied successfully!');
      // Refresh data
      fetchData();
    } catch (err) {
      alert(err.response?.data?.msg || 'Error applying for company.');
    }
  };

  const isApplied = (companyId) => {
    return appliedCompanies.some(app => app.company === companyId);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading companies...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Navbar />
      
      {/* Fun background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-pink-300 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-blue-300 rounded-full opacity-20 animate-bounce" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-20 w-28 h-28 bg-green-300 rounded-full opacity-20 animate-bounce" style={{animationDelay: '2s'}}></div>
      
      {/* Hero Section */}
      <div className="quirky-card mx-4 mt-8 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-6xl font-bold quirky-text mb-6">
              🚀 Welcome to PlaceBuddy! 🚀
            </h1>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto font-semibold">
              ✨ Grind, Believe, Achieve! ✨
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="quirky-card p-6 glow bounce">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl mb-2">🏢</p>
                  <p className="text-gray-700 text-lg font-bold">Total Companies</p>
                  <p className="text-4xl font-bold quirky-text">{stats.totalCompanies}</p>
                </div>
                <div className="text-6xl">🎯</div>
              </div>
            </div>

            <div className="quirky-card p-6 glow bounce" style={{animationDelay: '0.5s'}}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl mb-2">📝</p>
                  <p className="text-gray-700 text-lg font-bold">Applications</p>
                  <p className="text-4xl font-bold quirky-text">{stats.appliedCount}</p>
                </div>
                <div className="text-6xl">🚀</div>
              </div>
            </div>

            <div className="quirky-card p-6 glow bounce" style={{animationDelay: '1s'}}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl mb-2">⏰</p>
                  <p className="text-gray-700 text-lg font-bold">Upcoming Deadlines</p>
                  <p className="text-4xl font-bold quirky-text">{stats.upcomingDeadlines}</p>
                </div>
                <div className="text-6xl">⚡</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Companies Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-5xl font-bold quirky-text mb-4">🎯 Available Companies</h2>
            <p className="text-xl text-white font-semibold">✨ Browse and apply to companies that match your profile ✨</p>
          </div>
          <button
            onClick={() => navigate('/student/calendar')}
            className="quirky-btn px-8 py-4 text-lg font-bold wobble"
          >
            <span className="flex items-center space-x-3">
              <span>📅</span>
              <span>View Calendar</span>
            </span>
          </button>
        </div>

        {companies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map((company) => (
              <CompanyCard 
                key={company._id} 
                company={company} 
                onApply={apply}
                isApplied={isApplied(company._id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Companies Available</h3>
            <p className="text-gray-600">Check back later for new opportunities!</p>
          </div>
        )}
      </div>
    </div>
  );
}
