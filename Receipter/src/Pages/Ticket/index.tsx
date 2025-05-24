import { useState } from 'react';
import Navbar from '@/Components/Header';
import ProductCard from '@/Components/ProductCard';
import ButtonText from '@/Components/ButtonText-H';
import { Icons } from '@/Components/Icons';
import { getCurrentTime } from '../../Utils/CurrentTime';
import cvnImage from '@/Image/cvn.webp';
import ComboCard from '@/Components/ComboCard';
import { useService } from './Hook/useGetService';
import { TServiceItem } from '@/Interface/TServiceItems';
import Loading from '@/Components/Loading';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import SelectedItem from './Component/selectedItems';

const CurrentTime: React.FC = () => {
  const time = getCurrentTime();
  return <p className="text-sm text-right text-gray-400">Ngày : {time}</p>;
};

const Ticket: React.FC = () => {
  const [selectedType, setSelectedType] = useState<'Người lớn' | 'Trẻ em'>('Người lớn');
  const { data, isLoading } = useService('0196cce9-cadf-7881-894d-b4a5ac0889ff', 'CHILDREN');
  const services: TServiceItem[] = Array.isArray(data) ? data : [];
  const [selectItems, setselectItems] = useState<
    { title: string; price: number | string; quantity: number }[]
  >([]);

  const handleAddItem = (title: string, priceString: string) => {
    const numericPrice = parseInt(priceString.replace(/[^\d]/g, ''), 10);
    setselectItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.title === title && item.price === numericPrice
      );
      if (existingItem) {
        return prevItems.map((item) =>
          item.title === title && item.price === numericPrice
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { title, price: numericPrice, quantity: 1 }];
      }
    });
  };
  const handleItemAction = (
    title: string,
    action: 'increase' | 'decrease' | 'remove' | 'set',
    value?: number
  ) => {
    setselectItems((items) => {
      switch (action) {
        case 'increase':
          return items.map((item) =>
            item.title === title ? { ...item, quantity: item.quantity + 1 } : item
          );
        case 'decrease':
          return items.map((item) =>
            item.title === title ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
          );
        case 'remove':
          return items.filter((item) => item.title !== title);
        case 'set':
          if (value && value >= 1) {
            return items.map((item) =>
              item.title === title ? { ...item, quantity: value } : item
            );
          } else {
            return items.filter((item) => item.title !== title);
          }
        default:
          return items;
      }
    });
  };

  const totalPrice = selectItems.reduce(
    (acc, item) =>
      acc + (typeof item.price === 'number' ? item.price : Number(item.price)) * item.quantity,
    0
  );

  if (isLoading) {
    return (
      <>
        <Loading />
      </>
    );
  }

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
                handleAddItem('Người lớn', '100000');
              }}
            />
          </div>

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
                    price={service.origin_price?.toLocaleString() + ' VND'}
                    onAdd={() => {
                      handleAddItem(
                        service.service_name ?? service.name ?? '',
                        String(service.origin_price)
                      );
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
            </div>
          </div>
        </div>

        <div className="col-span-1 p-4 border-l border-gray-300">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1 pr-4 space-y-3">
              <input className="w-full p-2 text-sm border rounded" placeholder="Tên" />
              <input className="w-full p-2 text-sm border rounded" placeholder="Sđt" />
              <input className="w-full p-2 text-sm border rounded" placeholder="Địa chỉ Email" />
            </div>
            <CurrentTime />
          </div>
          <ul className="mb-3 space-y-2">
            {selectItems.map((item) => (
              <SelectedItem
                key={item.title}
                title={item.title}
                price={typeof item.price === 'number' ? item.price : Number(item.price)}
                quantity={item.quantity}
                onAction={(action) => handleItemAction(item.title, action)}
              />
            ))}
          </ul>

          <div className="flex items-center justify-between p-3 mb-4 border border-gray-300 rounded">
            <p className="text-base font-medium">TỔNG CỘNG</p>
            <p className="text-lg font-semibold">{totalPrice.toLocaleString()} VNĐ</p>
          </div>

          <ButtonText
            label="Đặt Vé"
            onClick={() => {
              console.log('Đặt vé', selectItems);
            }}
            className="w-full py-2 text-xl font-bold text-white bg-green-600 border-none rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          />
        </div>
      </div>
    </>
  );
};

export default Ticket;
