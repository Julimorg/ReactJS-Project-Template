// File: pages/ReportPage.tsx
import React, { useState } from 'react';
import { FaDownload } from 'react-icons/fa';
import TopCards from './TopCards';
import FilterForm from './FilterForm';
import TabSwitch from './TabSwitch';
import DailyReportTable from './DailyReportTable';
import PopularServiceTable from './PopularServiceTable';

const ReportPage = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'popular'>('daily');

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <TopCards />
      <FilterForm />
      <div className="bg-white p-4 rounded shadow">
        <div className="flex justify-between items-center mb-4">
          <TabSwitch activeTab={activeTab} setActiveTab={setActiveTab} />
          <button className="flex items-center gap-2 border px-4 py-2 rounded hover:bg-gray-100">
            <FaDownload /> Xuất file Excel
          </button>
        </div>
        <div className="overflow-x-auto">
          {activeTab === 'daily' ? <DailyReportTable /> : <PopularServiceTable />}
        </div>
      </div>
    </div>
  );
};

export default ReportPage;