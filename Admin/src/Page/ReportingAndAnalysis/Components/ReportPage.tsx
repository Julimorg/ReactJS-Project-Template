import React, { useState } from 'react';
import { DatePicker } from 'antd';
import { FaDownload } from 'react-icons/fa';
import TopCards from './TopCards';
import { useGetStatisticOption } from '../Hooks/useGetStatisticRevenue';
import StatisticTableData from './StasticticTableData';
import { toast } from 'react-toastify';

const ReportPage: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [fetchData, setFetchData] = useState<boolean>(false);

  const { data, isLoading, error, refetch } = useGetStatisticOption(startDate, endDate, {
    enabled: fetchData && !!startDate && !!endDate,
  });

  const handleGenerateReport = () => {
    if (!startDate || !endDate) {
      toast.error('Vui lòng chọn cả ngày bắt đầu và ngày kết thúc');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      toast.error('Ngày kết thúc phải lớn hơn hoặc bằng ngày bắt đầu');
      return;
    }
    setFetchData(true);
    // console.log(data);
    refetch();
  };

  return (
    <div className="min-h-screen p-6 space-y-6 bg-gray-50">
      <TopCards />
      <div className="p-4 space-y-4 bg-white rounded shadow">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block mb-1 text-sm font-medium">Ngày bắt đầu</label>
            <DatePicker
              className="w-full p-2"
              placeholder="Chọn ngày bắt đầu"
              format="DD/MM/YYYY"
              onChange={(date) => setStartDate(date ? date.format('YYYY-MM-DD') : '')}
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Ngày kết thúc</label>
            <DatePicker
              className="w-full p-2"
              placeholder="Chọn ngày kết thúc"
              format="DD/MM/YYYY"
              onChange={(date) => setEndDate(date ? date.format('YYYY-MM-DD') : '')}
            />
          </div>
          {/* <div>
            <label className="block mb-1 text-sm font-medium">Chọn loại vé</label>
            <select className="w-full p-2 border rounded">
              <option>Chọn loại vé</option>
              <option>Vé vào cổng</option>
              <option>Vé dịch vụ</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Chọn kênh bán</label>
            <select className="w-full p-2 border rounded">
              <option>Chọn kênh bán</option>
              <option>Máy POS</option>
              <option>Online</option>
            </select>
          </div> */}
        </div>
        <button
          className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
          onClick={handleGenerateReport}
        >
          Tạo báo cáo
        </button>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <div className="flex items-center justify-between mb-4">
          <button className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100">
            <FaDownload /> Xuất file Excel
          </button>
        </div>
        {error && <p className="text-red-500">Lỗi: {error.message}</p>}
        <StatisticTableData dataSource={data} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ReportPage;
