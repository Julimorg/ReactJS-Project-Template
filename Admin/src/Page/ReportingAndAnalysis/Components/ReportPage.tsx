
import React, { useState } from 'react';
import { DatePicker } from 'antd';
import { FaDownload } from 'react-icons/fa';
import TopCards from './TopCards';
import { useGetStatisticOption } from '../Hooks/useGetStatisticRevenue';
import { toast } from 'react-toastify';
import { Bar } from 'react-chartjs-2';
import * as XLSX from 'xlsx';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import StatisticTableData from './StasticticTableData';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Định nghĩa interface cho dữ liệu
interface ServiceData {
  quantity: number;
  price: number;
  momo: number;
  cash: number;
}

interface ApiResponse {
  [service_name: string]: ServiceData;
}

const ReportPage: React.FC = () => {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [fetchData, setFetchData] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'table' | 'chart'>('table');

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
    refetch().then(() => {
      console.log('API Data:', data); // Kiểm tra dữ liệu
    });
  };

  // Chuyển object thành mảng để sử dụng trong bảng và biểu đồ
  const processedData = data
    ? Object.entries(data as ApiResponse).map(([service_name, details]) => ({
        service_name,
        ...details,
        revenue: details.quantity * details.price, // Tính doanh thu
      }))
    : [];

  const handleExportExcel = () => {
    if (!processedData.length) {
      toast.error('Không có dữ liệu để xuất');
      return;
    }

    const worksheet = XLSX.utils.json_to_sheet(
      processedData.map((item) => ({
        'Tên dịch vụ': item.service_name,
        'Số lượng': item.quantity,
        'Giá': item.price,
        'Doanh thu': item.revenue,
        'Thanh toán Momo': item.momo,
        'Thanh toán Tiền mặt': item.cash,
      }))
    );
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
    XLSX.writeFile(workbook, `Report_${startDate}_to_${endDate}.xlsx`);
  };

  // Chuẩn bị dữ liệu cho biểu đồ
  const chartData = {
    labels: processedData.map((item) => item.service_name),
    datasets: [
      {
        label: 'Doanh thu',
        data: processedData.map((item) => item.revenue),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Biểu đồ Doanh thu theo Dịch vụ',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Doanh thu (VND)',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Dịch vụ',
        },
      },
    },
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
          <div className="flex gap-2">
            <button
              className={`px-4 py-2 rounded ${
                viewMode === 'table'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setViewMode('table')}
            >
              Bảng
            </button>
            <button
              className={`px-4 py-2 rounded ${
                viewMode === 'chart'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setViewMode('chart')}
            >
              Biểu đồ
            </button>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100"
            onClick={handleExportExcel}
          >
            <FaDownload /> Xuất file Excel
          </button>
        </div>
        {error && <p className="text-red-500">Lỗi: {error.message}</p>}
        {viewMode === 'table' ? (
          <StatisticTableData dataSource={processedData} isLoading={isLoading} />
        ) : (
          <div className="max-w-4xl mx-auto">
            {processedData.length > 0 ? (
              <Bar data={chartData} options={chartOptions} />
            ) : (
              <p className="text-gray-500">Không có dữ liệu để hiển thị biểu đồ</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportPage;