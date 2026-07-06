import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B1220] flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-[#3B82F6] mb-4">404</h1>
        <p className="text-2xl text-[#E5E7EB] mb-2">Page Not Found</p>
        <p className="text-[#94A3B8] mb-8">The page you're looking for doesn't exist</p>
        <Link 
          to="/" 
          className="inline-block bg-[#3B82F6] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#2563EB] transition-all duration-200"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
