import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useOrderSuccess } from '../Hook/useOrderSuccess';
import { useOrderResponseStore } from '@/Store/OderResponseStore';
import PaymentKeyboard from '../Component/PaymentKeyboard';
import QRCode from './Component/QRCode';
import { useMomoOrder } from '../Hook/useMomopay';
import ButtonLoading from '@/Components/ButtonLoading/ButtonLoading';

import PaymentMethodSelector from './Component/PaymentMethodSelector';
import OrderInfo from './Component/OrderInfo';

const PayInfo: React.FC = () => {
  const { orderResponse, clearOrderResponse } = useOrderResponseStore();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'cash' | 'momo'>('cash');
  const [qrCode, setQrCode] = useState<string | null>(null);

  const { mutate: cashPayment } = useOrderSuccess({
    onSuccess: (data) => {
      if (selectedMethod === 'cash') {
        setQrCode(data.msg);
      } else {
        alert('Thanh toán không thành công');
        clearOrderResponse();
      }
    },
    onError: () => alert('Thanh toán thất bại'),
  });

  const { mutate: momoPayment } = useMomoOrder({
    onSuccess: (data) => {
      if (data.isSuccess && data.value) {
        setQrCode(data.value);
      } else {
        alert('Thanh toán không thành công');
        clearOrderResponse();
      }
    },
  });

  const handlePayment = () => {
    if (!orderResponse?.cart_id) {
      alert('Không tìm thấy mã đơn hàng!');
      return;
    }

    setIsLoading(true);

    if (selectedMethod === 'cash') {
      cashPayment(
        {
          cart_id: orderResponse.cart_id,
          method: 'cash',
        },
        {
          onSettled: () => setIsLoading(false),
        }
      );
    } else if (selectedMethod === 'momo') {
      const totalAmount = Math.round(orderResponse.total_price || 0);
      momoPayment(
        {
          cart_id: orderResponse.cart_id,
          amount: totalAmount,
          description: `Thanh toán MoMo cho đơn hàng ${orderResponse.total_price}`,
        },
        {
          onSettled: () => setIsLoading(false),
        }
      );
    }
  };

  return (
    <div className="flex flex-col gap-6 mt-6 ml-[33rem] lg:flex-row max-w-6xl">
      <div className="w-full p-6 bg-white rounded shadow-md lg:w-2/3">
        <OrderInfo {...orderResponse} />

        {!(qrCode && selectedMethod === 'cash') && (
          <PaymentMethodSelector selectedMethod={selectedMethod} onSelect={setSelectedMethod} />
        )}

        {!(qrCode && selectedMethod === 'cash') && (
          <button
            onClick={handlePayment}
            disabled={isLoading}
            className={`w-full py-3 mt-6 text-xl font-bold text-white rounded transition ${
              isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'
            }`}
          >
            {isLoading ? <ButtonLoading /> : 'Tiến hành thanh toán'}
          </button>
        )}

        {qrCode && (
          <QRCode
            src={qrCode}
            mode={selectedMethod === 'momo' ? 'modal' : 'inline'}
            onClose={() => {
              setQrCode(null);
              clearOrderResponse();
              navigate('/ticket');
            }}
          />
        )}
      </div>

      {selectedMethod === 'cash' && orderResponse?.total_price && !qrCode && (
        <div className="w-full lg:w-1/3">
          <PaymentKeyboard total={orderResponse.total_price} />
        </div>
      )}
    </div>
  );
};

export default PayInfo;
