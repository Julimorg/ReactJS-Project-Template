import { useState } from 'react';
import ProductCard from '@/Components/ProductCard';
import ButtonText from '@/Components/ButtonText-H';
import { useCurrentTime } from '../../Utils/CurrentTime';
import cvnImage from '@/Image/cvn.webp';
import ComboCard from '@/Components/ComboCard';
import { useService } from './Hook/useGetService';
import { TServiceItem } from '@/Interface/TServiceItems';
import Loading from '@/Components/Loading';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import SelectedItem from './Component/selectedItems';
import UserForm from './Component/userForm';
import { useBookingStore } from '@/Store/BookingStore';
import { useNavigate } from 'react-router-dom';
import { useSendOrder } from './Hook/useSendOder';
import { getBookingPayload } from '@/Utils/GetPayload';
import { log } from 'console';
import { useOrderResponseStore } from '@/Store/OderResponseStore';
import { formatCurrency } from '@/Utils';

const CurrentTime: React.FC = () => {
  const time = useCurrentTime();
  return <span>{time}</span>;
};

const Ticket: React.FC = () => {
  const navigate = useNavigate();
  const sendOrder = useSendOrder();
  const [selectedType, setSelectedType] = useState<'Người lớn' | 'Trẻ em'>('Người lớn');
  const selectedParam = selectedType === 'Trẻ em' ? 'CHILDREN' : 'ADULT';
  const { data, isLoading } = useService(
    '0196cce9-cadf-7881-894d-b4a5ac0889ff',
    selectedParam,
    'true'
  );
  {
    /* fetch ngôn ngữ + hàm convert sang tiền VND*/
  }
  const [userInfo, setUserInfo] = useState({ name: '', phone: '', email: '' });
  const time = useCurrentTime();
  const services: TServiceItem[] = Array.isArray(data) ? data : [];
  const setOderResponse = useOrderResponseStore((state) => state.setOrderResponse);
  const [selectItems, setselectItems] = useState<
    {
      item_id: string;
      title: string;
      price: number;
      quantity: number;
      type: 'Người lớn' | 'Trẻ em';
    }[]
  >([]);

  const comboItems = services.filter((item) => item.is_Combo);
  const productItems = services.filter((item) => !item.is_Combo);
  const setBooking = useBookingStore((state) => state.setBooking);

  const handleAddItem = (service: TServiceItem) => {
    const title = service.service_name ?? service.name ?? '';
    const item_id = service.service_id;
    const numericPrice = service.discount_price || service.origin_price;

    setselectItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) =>
          item.item_id === item_id &&
          item.title === title &&
          item.price === numericPrice &&
          item.type === selectedType
      );

      if (existingItem) {
        return prevItems.map((item) =>
          item.item_id === item_id &&
          item.title === title &&
          item.price === numericPrice &&
          item.type === selectedType
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            item_id,
            title,
            price: numericPrice,
            quantity: 1,
            type: selectedType,
          },
        ];
      }
    });
  };

  const handleItemAction = (
    title: string,
    type: 'Người lớn' | 'Trẻ em',
    action: 'increase' | 'decrease' | 'remove' | 'set',
    value?: number
  ) => {
    setselectItems((items) => {
      switch (action) {
        case 'increase':
          return items.map((item) =>
            item.title === title && item.type === type
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        case 'decrease':
          return items.flatMap((item) => {
            if (item.title === title && item.type === type) {
              if (item.quantity > 1) {
                return [{ ...item, quantity: item.quantity - 1 }];
              } else {
                return [];
              }
            }
            return [item];
          });
        case 'remove':
          return items.filter((item) => item.title !== title || item.type !== type);
        case 'set':
          if (value && value >= 1) {
            return items.map((item) =>
              item.title === title && item.type === type ? { ...item, quantity: value } : item
            );
          } else {
            return items.filter((item) => item.title !== title || item.type !== type);
          }
        default:
          return items;
      }
    });
  };

  const totalPrice = selectItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const handleOrder = async () => {
    if (selectItems.length === 0) {
      alert('Vui lòng chọn ít nhất một dịch vụ hoặc combo!');
      return;
    }

    setBooking(selectItems, totalPrice, userInfo, time);

    const payload = getBookingPayload(selectItems, userInfo);
    console.log('Order Payload:', payload);

    try {
      const response = await sendOrder.mutateAsync(payload);
      setOderResponse(response);
      console.log('Order Response:', response);

      navigate('/pay-info');
    } catch (error) {
      alert('Đặt vé thất bại, vui lòng thử lại!');
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-6 p-4">
        <div className="col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <TextBigTitle $fontSize="30px" title="Chọn loại vé:" />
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
            <TextBigTitle $fontSize="30px" title="Dịch vụ có sẵn" />
            <div className="grid grid-cols-2 gap-4">
              {productItems.length === 0 ? (
                <p>Không có dịch vụ nào</p>
              ) : (
                productItems.map((service) => (
                  <ProductCard
                    key={service.service_id}
                    imageUrl={cvnImage}
                    title={service.service_name ?? service.name}
                    price={service.origin_price ?? 0}
                    onAdd={() => handleAddItem(service)}
                  />
                ))
              )}
            </div>
          </div>

          <div>
            <TextBigTitle $fontSize="30px" title="Gói combo" />
            <div className="grid grid-cols-2 gap-4">
              {comboItems.length === 0 ? (
                <p>Không có combo nào</p>
              ) : (
                comboItems.map((combo) => (
                  <ComboCard
                    key={combo.service_id}
                    imageUrl={cvnImage}
                    title={combo.service_name ?? combo.name ?? ''}
                    description={combo.service_description ?? ''}
                    oldPrice={combo.origin_price ?? 0}
                    newPrice={combo.discount_price ?? 0}
                    discountText={combo.discount_price}
                    onAdd={() => handleAddItem(combo)}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="fixed top-[7.9rem] right-0 w-[38rem] p-4 border-l border-gray-300 z-[999] bg-white h-[49rem] flex flex-col">
        <div className="flex items-start justify-between mb-4 shrink-0">
          <UserForm onChange={setUserInfo} />
          <CurrentTime />
        </div>

        <ul className="flex-1 min-h-0 mb-3 space-y-2 overflow-y-auto">
          {selectItems.map((item) => (
            <SelectedItem
              key={`${item.item_id}-${item.type}`}
              title={item.title}
              price={item.price}
              quantity={item.quantity}
              type={item.type}
              onAction={(action, value) => handleItemAction(item.title, item.type, action, value)}
            />
          ))}
        </ul>

        <div className="shrink-0">
          <div className="flex items-center justify-between p-3 mb-4 border border-gray-300 rounded">
            <p className="text-base font-medium">TỔNG CỘNG</p>
            <p className="text-lg font-semibold">{formatCurrency(totalPrice)}</p>
          </div>

          <ButtonText
            label="Đặt Vé"
            onClick={handleOrder}
            className="w-full py-2 text-xl font-bold text-white bg-green-600 border-none rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
          />
        </div>
      </div>
    </>
  );
};

export default Ticket;
