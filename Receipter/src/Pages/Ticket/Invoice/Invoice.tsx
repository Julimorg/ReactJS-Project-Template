import { useNavigate } from 'react-router-dom';
import { useOrderResponseStore } from '@/Store/OderResponseStore';

const Invoice: React.FC = () => {
  const { orderResponse, clearOrderResponse } = useOrderResponseStore();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-6 mt-6 ml-[33rem] lg:flex-row max-w-6xl">
      <div className="w-full p-6 bg-white rounded shadow-md lg:w-2/3">
        <h2 className="mb-4 text-2xl font-bold text-center">THÔNG TIN VÉ</h2>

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
      </div>
    </div>
  );
};

export default Invoice;
