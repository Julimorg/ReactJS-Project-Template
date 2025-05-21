import React, { useState, useEffect } from 'react';
import Navbar from '@/Components/Header';
import ProductCard from '@/Components/ProductCard';
import ButtonText from '@/Components/ButtonText';
import { Icons } from '@/Components/Icons';
import moment from 'moment-timezone';

import cvnImage from '@/Image/cvn.webp';
import ComboCard from '@/Components/ComboCard';

const Ticket: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'Người lớn' | 'Trẻ em'>('Người lớn');

  const CurrentTime = () => {
    const [time, setTime] = useState(
      moment().tz('Asia/Ho_Chi_Minh').format('YYYY/MM/DD - HH:mm:ss')
    );

    useEffect(() => {
      const interval = setInterval(() => {
        setTime(moment().tz('Asia/Ho_Chi_Minh').format('YYYY/MM/DD - HH:mm:ss'));
      }, 1000);

      return () => clearInterval(interval);
    }, []);

    return <p className="text-sm text-right text-gray-400">Ngày : {time}</p>;
  };

  return (
    <>
      <Navbar />

      <div className="grid grid-cols-3 gap-6 p-4">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <p className="font-medium">Chọn loại vé:</p>
            <ButtonText
              label="Người lớn"
              selected={selectedType === 'Người lớn'}
              onClick={() => setSelectedType('Người lớn')}
            />
            <ButtonText
              label="Trẻ em"
              selected={selectedType === 'Trẻ em'}
              onClick={() => setSelectedType('Trẻ em')}
            />
          </div>

          <div>
            <p className="mb-2 text-lg font-semibold">Khách tham quan</p>
            <ProductCard
              icon={<Icons.person style={{ fontSize: '3rem' }} />}
              title="Người lớn"
              price="100,000 VNĐ"
              onAdd={() => {}}
            />
          </div>

          {/* Dịch vụ có sẵn */}
          <div>
            <p className="mb-2 text-lg font-semibold">Dịch vụ có sẵn</p>
            <div className="grid grid-cols-2 gap-4">
              <ProductCard
                imageUrl={cvnImage}
                title="Công viên nước"
                price="100,000 VNĐ"
                onAdd={() => {}}
              />
              <ProductCard
                imageUrl={cvnImage}
                title="Phiêu lưu"
                price="100,000 VNĐ"
                onAdd={() => {}}
              />
              <ProductCard
                imageUrl={cvnImage}
                title="Sở thú"
                price="100,000 VNĐ"
                onAdd={() => {}}
              />
              <ProductCard
                imageUrl={cvnImage}
                title="Trò chơi điện tử"
                price="100,000 VNĐ"
                onAdd={() => {}}
              />
            </div>
          </div>

          <div>
            <p className="mb-2 text-lg font-semibold">Gói combo</p>
            <div className="grid grid-cols-2 gap-4">
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO GIA ĐÌNH"
                description="2 người lớn + 2 trẻ em. Bao gồm tất cả các điểm tham quan"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {}}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO CHƠI DƯỚI NƯỚC"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm chơi dưới nước"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {}}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO PHIÊU LƯU"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm mạo hiểm"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {}}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="TRẢI NGHIỆM ĐỈNH CAO"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm chất lượng cao"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {}}
              />
            </div>
          </div>
        </div>

        {/* Thông tin thanh toán */}
        <div className="col-span-1 p-4 border-l border-gray-300">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1 pr-4 space-y-3">
              <input className="w-full p-2 text-sm border rounded" placeholder="Tên" />
              <input className="w-full p-2 text-sm border rounded" placeholder="Sđt" />
              <input className="w-full p-2 text-sm border rounded" placeholder="Địa chỉ Email" />
            </div>

            <CurrentTime />
          </div>

          {/* Tổng tiền c*/}
          <div className="p-3 mb-4 border border-gray-300 rounded">
            <p className="text-base font-medium text-left">TỔNG CỘNG</p>
            <p className="mt-1 text-lg font-semibold text-left">THÀNH TIỀN</p>
          </div>

          <ButtonText
            label="Đặt Vé"
            onClick={() => {
              {
              }
            }}
            className="w-full py-2 text-xl font-bold text-white bg-green-600 border-none rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          />
        </div>
      </div>
    </>
  );
};

export default Ticket;
