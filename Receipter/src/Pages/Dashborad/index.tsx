import Navbar from '@/Components/Header';
// import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import GuideTabs from "@/Components/Button/GuideTabs";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <><h1 className="text-4xl text-center font-bold text-green-700 mb-2">WELCOME TO ZENTRY</h1>
      <h5 className="text-xl text-center text-gray-700 mb-2">
        Hệ thống quản lý vé thông minh giúp bạn tối ưu hóa quy trình bán vé và nâng cao trải nghiệm khách hàng </h5>
      <div className="flex flex-wrap justify-center gap-6 p-6">

        <div className="w-80 p-6 border rounded-xl shadow-sm text-center bg-white">
          <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full bg-green-100 mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4 3a2 2 0 00-2 2v2h16V5a2 2 0 00-2-2H4zm14 5H2v7a2 2 0 002 2h12a2 2 0 002-2V8z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-black mb-2">Bán vé</h2>
          <p className="text-gray-700 mb-4">Tạo và bán vé cho khách hàng một cách nhanh chóng và hiệu quả</p>
          <button
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            onClick={() => {
              navigate('/Ticket');
            }}
          >
            Đi đến bán vé
          </button>
        </div>


        <div className="w-80 p-6 border rounded-xl shadow-sm text-center bg-white">
          <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full bg-green-100 mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 2a2 2 0 00-2 2v2H4a1 1 0 000 2h1v10a2 2 0 002 2h10a2 2 0 002-2V8h1a1 1 0 000-2h-2V4a2 2 0 00-2-2H8zm0 4V4h8v2H8zm2 4h4v6h-4v-6z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-black mb-2">Ca làm việc</h2>
          <p className="text-gray-700 mb-4">Quản lý và theo dõi hiệu suất làm việc theo từng ca</p>
          <button
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            onClick={() => {
              navigate('Shift');
            }}
          >
            Đi đến ca làm việc///
          </button>
        </div>


        <div className="w-80 p-6 border rounded-xl shadow-sm text-center bg-white">
          <div className="flex justify-center items-center w-16 h-16 mx-auto rounded-full bg-green-100 mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M12.9 14.32a8 8 0 111.414-1.414l4.387 4.386a1 1 0 01-1.414 1.415l-4.387-4.387zM10 16a6 6 0 100-12 6 6 0 000 12z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-black mb-2">Tìm kiếm</h2>
          <p className="text-gray-700 mb-4">Tìm kiếm cho khách hàng có nhu cầu</p>
          <button
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition"
            onClick={() => {
              navigate('cancel-ticket');
            }}
          >
            Đi đến tim kiếm
          </button>
        </div>
      </div>
      <h2 className="text-xl text-center font-bold text-gray-700 mb-2">HƯỚNG DẪN SỬ DỤNG</h2></>
      <GuideTabs />
    </>
  );
};

export default Dashboard;
