import { useState, useEffect } from 'react';
import Navbar from '@/Components/Header';
import ProductCard from '@/Components/ProductCard';

// import cvnImage from '@/Image/cvn.webp';
import ButtonText from '@/Components/ButtonText';
import { Icons } from '@/Components/Icons';
import { getCurrentTime } from './Component/CurrentTime';

import cvnImage from '@/Image/cvn.webp';
import ComboCard from '@/Components/ComboCard';
import { useService } from './Hook/useGetService';
import { TServiceItem } from '@/Interface/TServiceItems';
import Loading from '@/Components/Loading';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';

const CurrentTime: React.FC = () => {
  const time = getCurrentTime();
  return <p className="text-sm text-right text-gray-400">Ngày : {time}</p>;
};

const Ticket: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'Người lớn' | 'Trẻ em'>('Người lớn');
  const { data, isLoading } = useService('0196cce9-cadf-7881-894d-b4a5ac0889ff', 'CHILDREN');
  // useEffect(() => {
  //   if (data) {
  //     console.log('Fetch thành công data:', data);
  //   }
  // }, [data]);
  if (isLoading) return <Loading />;
  const services: TServiceItem[] = Array.isArray(data) ? data : [];

  return (
    <>
      <Navbar />

      <div className="grid grid-cols-3 gap-6 p-4">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <TextBigTitle $fontSize="20px" title="Chọn loại vé:" />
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
            <TextBigTitle $fontSize="20px" title="Khách tham quan" />
            <ProductCard
              icon={<Icons.person style={{ fontSize: '3rem' }} />}
              title="Người lớn"
              price="100,000 VNĐ"
              onAdd={() => {
                console.log('Thêm vé Người lớn');
              }}
            />
          </div>

          {/* Dịch vụ có sẵn */}
          <div>
            <TextBigTitle $fontSize="20px" title="Dịch vụ có sẵn" />
            <div className="grid grid-cols-2 gap-4">
              {services.length === 0 ? (
                <p>Không có dịch vụ nào</p>
              ) : (
                services.map((service) => (
                  <ProductCard
                    key={service.id}
                    imageUrl={service.image || cvnImage}
                    title={service.service_name ?? service.name}
                    price={
                      service.discount_price !== null && service.discount_price !== undefined
                        ? `${service.discount_price.toLocaleString()} VNĐ`
                        : 'Liên hệ'
                    }
                    onAdd={() => {
                      console.log('Thêm dịch vụ:', service.service_name);
                    }}
                  />
                ))
              )}
            </div>
          </div>

          <div>
            <TextBigTitle $fontSize="20px" title="Gói combo" />
            <div className="grid grid-cols-2 gap-4">
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO GIA ĐÌNH"
                description="2 người lớn + 2 trẻ em. Bao gồm tất cả các điểm tham quan"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {
                  console.log('Thêm COMBO GIA ĐÌNH');
                }}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO CHƠI DƯỚI NƯỚC"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm chơi dưới nước"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {
                  console.log('Thêm COMBO CHƠI DƯỚI NƯỚC');
                }}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="COMBO PHIÊU LƯU"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm mạo hiểm"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {
                  console.log('Thêm COMBO PHIÊU LƯU');
                }}
              />
              <ComboCard
                imageUrl={cvnImage}
                title="TRẢI NGHIỆM ĐỈNH CAO"
                description="2 người lớn + 2 trẻ em. Bao gồm các điểm chất lượng cao"
                oldPrice="130,000 VNĐ"
                newPrice="99,000 VNĐ"
                discountText="Tiết kiệm 15%"
                onAdd={() => {
                  console.log('Thêm TRẢI NGHIỆM ĐỈNH CAO');
                }}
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

          {/* Tổng tiền */}
          <div className="p-3 mb-4 border border-gray-300 rounded">
            <p className="text-base font-medium text-left">TỔNG CỘNG</p>
            <p className="mt-1 text-lg font-semibold text-left">THÀNH TIỀN</p>
          </div>

          <ButtonText
            label="Đặt Vé"
            onClick={() => {
              console.log('Đặt vé');
            }}
            className="w-full py-2 text-xl font-bold text-white bg-green-600 border-none rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          />
        </div>
      </div>
    </>
  );
};

export default Ticket;
