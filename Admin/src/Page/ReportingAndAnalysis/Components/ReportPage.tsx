import { useState } from 'react';
import { FaDownload } from 'react-icons/fa';
import TopCards from './TopCards';
import FilterForm from './FilterForm';
import TabSwitch from './TabSwitch';
import DailyReportTable from './DailyReportTable';
import PopularServiceTable from './PopularServiceTable';

const ReportPage = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'popular'>('daily');

  return (
    <div className="min-h-screen p-6 space-y-6 bg-gray-50">
      <TopCards />
      <FilterForm />
      <div className="p-4 bg-white rounded shadow">
        <div className="flex items-center justify-between mb-4">
          <TabSwitch activeTab={activeTab} setActiveTab={setActiveTab} />
          <button className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100">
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
