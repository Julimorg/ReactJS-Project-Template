import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useOrderSuccess } from '../Hook/useOrderSuccess';
import cashimg from '@/Image/cash.jpg';
import momo from '@/Image/momo.png';
import { useOrderResponseStore } from '@/Store/OderResponseStore';
import PaymentKeyboard from '../Component/PaymentKeyboard';

const PayInfo: React.FC = () => {
  const { orderResponse, clearOrderResponse } = useOrderResponseStore();
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<'cash' | 'momo'>('cash');
  const [qrCode, setQrCode] = useState<string | null>(null);

  const { mutate: confirmOrder } = useOrderSuccess({
    onSuccess: (data) => {
      if (selectedMethod === 'cash') {
        setQrCode(data.msg);
      } else {
        alert('Thanh toán thành công');
        clearOrderResponse();
      }
    },
    onError: () => {
      alert('Thanh toán thất bại');
    },
  });

  const handlePayment = () => {
    if (!orderResponse?.cart_id) {
      alert('Không tìm thấy mã đơn hàng!');
      return;
    }
    confirmOrder({ cart_id: orderResponse.cart_id, method: selectedMethod });
  };

  return (
    <div className="flex flex-col gap-6 mt-6 ml-[33rem] lg:flex-row max-w-6xl">
      {/* Thông tin thanh toán **/}
      <div className="w-full p-6 bg-white rounded shadow-md lg:w-2/3">
        <h2 className="mb-4 text-2xl font-bold">THÔNG TIN THANH TOÁN</h2>

        <div className="flex items-center justify-between mb-4 text-xl">
          <div>
            <p>
              <strong>Khách hàng:</strong> {orderResponse?.customer_name}
            </p>
            <p>
              <strong>Sđt:</strong> {orderResponse?.customer_phone_number}
            </p>
            <p>
              <strong>Email:</strong> {orderResponse?.customer_email}
            </p>
          </div>
          <div>
            <p>
              <strong>Nhân viên:</strong> {orderResponse?.receipter_name}
            </p>
            <p>
              <strong>Thời gian đặt vé:</strong> {orderResponse?.create_at}
            </p>
          </div>
        </div>

        <table className="w-full mb-6">
          <thead>
            <tr className="text-left border-b">
              <th className="py-2">STT</th>
              <th>Tên dịch vụ</th>
              <th>Khách</th>
              <th>Số lượng</th>
              <th>Giá</th>
            </tr>
          </thead>
          <tbody>
            {orderResponse?.services.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.customer_type === 'ADULT' ? 'Người lớn' : 'Trẻ em'}</td>
                <td>{item.quantity}</td>
                <td>{item.price}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between pt-4 text-xl font-semibold border-t">
          <span>Tổng cộng:</span>
          <span>{orderResponse?.total_price?.toLocaleString() || 0} đ</span>
        </div>

        {/* Phương thức thanh toán */}
        <div className="mt-6 text-xl">
          <p className="mb-2">Phương thức thanh toán:</p>
          <div className="space-y-4">
            {/* Cash */}
            <label
              className={`flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer transition ${
                selectedMethod === 'cash'
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-300 bg-white'
              }`}
              onClick={() => setSelectedMethod('cash')}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === 'cash'
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-400 bg-white'
                  }`}
                >
                  {selectedMethod === 'cash' && <div className="w-2 h-2 bg-white rounded-full" />}
                </span>
                <span className="text-lg font-medium">Tiền mặt</span>
              </div>
              <img
                src={cashimg}
                alt="Tiền mặt"
                className="object-contain w-16 h-16 border rounded"
              />
            </label>

            {/* MoMo */}
            <label
              className={`flex items-center justify-between border rounded-lg px-4 py-3 cursor-pointer transition ${
                selectedMethod === 'momo'
                  ? 'border-green-500 bg-green-50 shadow-md'
                  : 'border-gray-300 bg-white'
              }`}
              onClick={() => setSelectedMethod('momo')}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === 'momo'
                      ? 'border-green-500 bg-green-500'
                      : 'border-gray-400 bg-white'
                  }`}
                >
                  {selectedMethod === 'momo' && <div className="w-2 h-2 bg-white rounded-full" />}
                </span>
                <span className="text-lg font-medium">MoMo</span>
              </div>
              <img src={momo} alt="MoMo" className="object-contain w-16 h-16 border rounded" />
            </label>
          </div>
        </div>

        <button
          onClick={handlePayment}
          className="w-full py-3 mt-6 text-xl font-bold text-white bg-green-600 rounded hover:bg-green-700"
        >
          Tiến hành thanh toán
        </button>

        {/* QR Code */}
        {qrCode && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="p-6 text-center bg-white rounded-lg shadow-lg">
              <p className="mb-4 text-xl font-semibold">QR Vé</p>
              <img
                src={qrCode}
                alt="Mã QR thanh toán tiền mặt"
                className="w-64 h-64 mx-auto border"
              />
              <button
                onClick={() => {
                  setQrCode(null);
                  navigate('/ticket');
                }}
                className="px-6 py-2 mt-6 text-white bg-red-500 rounded hover:bg-red-600"
              >
                Đóng mã QR
              </button>
            </div>
          </div>
        )}
      </div>

      {selectedMethod === 'cash' && orderResponse?.total_price && (
        <div className="w-full lg:w-1/3">
          <PaymentKeyboard total={orderResponse.total_price} />
        </div>
      )}
    </div>
  );
};

export default PayInfo;
