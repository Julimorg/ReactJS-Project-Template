import { useState } from 'react';
import TicketGuide from './TicketGuide';
import ShiftGuide from './ShiftGuide';

const GuideTabs = () => {
  const [activeTab, setActiveTab] = useState<"ticket" | "shift">("ticket");

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow my-6">
      <div className="flex justify-center mb-6">
        <button
          className={`px-6 py-2 rounded-l-lg border ${
            activeTab === "ticket" ? "bg-white text-black" : "bg-gray-300 text-black"
          }`}
          onClick={() => setActiveTab("ticket")}
        >
          Quản lý vé
        </button>
        <button
          className={`px-6 py-2 rounded-r-lg border ${
            activeTab === "shift" ? "bg-white text-black" : "bg-gray-300 text-black"
          }`}
          onClick={() => setActiveTab("shift")}
        >
          Ca làm việc
        </button>
      </div>

      {activeTab === "ticket" ? <TicketGuide /> : <ShiftGuide />}
    </div>
  );
};

export default GuideTabs;
