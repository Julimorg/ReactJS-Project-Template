import React, { useState } from 'react';
import Header from '@/Components/Header/Header';
import TabSwitcher from './Components/TabSwitcher';

const SystemSettings = () => {
  const [activeTab, setActiveTab] = useState('DoiThongTin'); // mặc định tab đầu tiên

  return (
    <div className="p-6">
      <Header />
      <div className="w-full">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-4">
          Cài đặt hệ thống
        </h1>
        <div className="flex justify-center">
          <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
