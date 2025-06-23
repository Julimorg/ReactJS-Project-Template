import React from 'react';
import Header from '@/Components/Header/Header';
import ReportPage from './Components/ReportPage';

const Analytics = () => {
  return (
    <div className="p-6">
        <Header />
        <div className="flex justify-center items-center w-full h-16">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
            Báo cáo và thống kê
        </h1>
        </div>
        <ReportPage />
    </div>
  );
};

export default Analytics;
