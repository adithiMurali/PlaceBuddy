import React, { useState } from 'react';

export default function CompanyCard({ company, onApply, isApplied = false }) {
  const [isApplying, setIsApplying] = useState(false);

  const handleApply = async () => {
    setIsApplying(true);
    try {
      await onApply(company._id);
    } finally {
      setIsApplying(false);
    }
  };

  const isDeadlinePassed = new Date(company.deadline) < new Date();
  const daysUntilDeadline = Math.ceil((new Date(company.deadline) - new Date()) / (1000 * 60 * 60 * 24));

  return (
    <div className="quirky-card overflow-hidden group wobble">
      {/* Company Header */}
      <div className="p-6 pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-2xl font-bold quirky-text mb-2 group-hover:scale-105 transition-transform">
              {company.name}
            </h3>
            <p className="text-xl font-bold text-gray-700 mb-2">{company.role}</p>
            <div className="flex items-center space-x-4 text-lg font-semibold text-gray-700">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">💰</span>
                <span className="quirky-text text-xl">{company.ctc} LPA</span>
              </div>
              {company.minCgpa > 0 && (
                <div className="flex items-center space-x-2">
                  <span className="text-2xl">🎯</span>
                  <span>Min CGPA: {company.minCgpa}</span>
                </div>
              )}
            </div>
          </div>
          
          {/* Company Logo Placeholder */}
          <div className="w-16 h-16 quirky-card glow flex items-center justify-center text-3xl bounce">
            {company.name.charAt(0)}
          </div>
        </div>

        {/* Description */}
        {company.description && (
          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
            {company.description}
          </p>
        )}

        {/* Branches */}
        {company.branches && company.branches.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-2">Eligible Branches:</p>
            <div className="flex flex-wrap gap-1">
              {company.branches.map((branch, index) => (
                <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                  {branch}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Deadline */}
        <div className={`p-3 rounded-lg ${
          isDeadlinePassed 
            ? 'bg-red-50 border border-red-200' 
            : daysUntilDeadline <= 3 
              ? 'bg-yellow-50 border border-yellow-200' 
              : 'bg-green-50 border border-green-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <svg className={`w-4 h-4 ${
                isDeadlinePassed ? 'text-red-500' : daysUntilDeadline <= 3 ? 'text-yellow-500' : 'text-green-500'
              }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className={`text-sm font-medium ${
                isDeadlinePassed ? 'text-red-700' : daysUntilDeadline <= 3 ? 'text-yellow-700' : 'text-green-700'
              }`}>
                {isDeadlinePassed ? 'Deadline Passed' : `Deadline: ${new Date(company.deadline).toLocaleDateString()}`}
              </span>
            </div>
            {!isDeadlinePassed && (
              <span className={`text-xs font-semibold ${
                daysUntilDeadline <= 3 ? 'text-yellow-700' : 'text-green-700'
              }`}>
                {daysUntilDeadline === 0 ? 'Today' : `${daysUntilDeadline} days left`}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Apply Button */}
      <div className="px-6 pb-6">
        <button
          onClick={handleApply}
          disabled={isApplied || isDeadlinePassed || isApplying}
          className={`w-full py-4 px-6 rounded-2xl font-bold text-xl transition-all duration-200 wobble ${
            isApplied
              ? 'bg-green-100 text-green-700 cursor-not-allowed'
              : isDeadlinePassed
                ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                : 'quirky-btn'
          }`}
        >
          {isApplying ? (
            <div className="flex items-center justify-center space-x-3">
              <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>🚀 Applying...</span>
            </div>
          ) : isApplied ? (
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">✅</span>
              <span>Applied Successfully!</span>
            </div>
          ) : isDeadlinePassed ? (
            <span>⏰ Deadline Passed</span>
          ) : (
            <span>🎉 Apply Now! 🎉</span>
          )}
        </button>
      </div>
    </div>
  );
}