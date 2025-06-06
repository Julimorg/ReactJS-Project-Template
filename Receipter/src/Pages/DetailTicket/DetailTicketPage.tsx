import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import { formatCurrency, formatToVietnamTime } from '@/Utils';
import { TicketDetailResponseData } from '@/Interface/TTicketDetail';
import { useGetTicketDetail } from './Hook/useGetTicketDetail';
import Loading from '@/Components/Loading';
import { useAuthStore } from '@/Store/auth';

const DetailTicketPage: React.FC = () => {
  const navigate = useNavigate();
  const { contractID } = useParams<{ contractID: string }>();
  const { data, isLoading} = useGetTicketDetail(contractID);
  const userName = useAuthStore((state) => state.userName);
  
  const ticket = Array.isArray(data) ? data[0] : data;

  //? Debug cart_id
  if (!contractID || contractID.trim() === '') {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p className="text-red-500 text-lg font-bold">Lỗi: Mã giao dịch không hợp lệ</p>
          <ButtonTextOnly
            title="Quay về"
            $fontSize="20px"
            $color="#fff"
            $backgroundColor="#29A36A"
            $hoverBackgroundColor="#185F3E"
            $height="2.5em"
            $width="10em"
            onClick={() => navigate('/find-ticket')}
          />
        </div>
      </div>
    );
  }

  //? Loading State
  if (isLoading) {
    return (
     <Loading/>
    );
  }

   //? Check Error
  if (!ticket) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p className="text-red-500 text-lg font-bold">Không tìm thấy dữ liệu vé</p>
          <ButtonTextOnly
            title="Quay về"
            $fontSize="20px"
            $color="#fff"
            $backgroundColor="#29A36A"
            $hoverBackgroundColor="#185F3E"
            $height="2.5em"
            $width="10em"
            onClick={() => navigate('/find-ticket')}
          />
        </div>
      </div>
    );
  }

  //? Cho interface để gán data vào thay vì gán trực tiếp từ useQuery
  interface TicketItem {
  ticketEle: string;
  ticketType: string;
  ticketQuantity: number;
  ticketPrice: string;
}
  const ticketDetails = {
    phoneNum: ticket?.customer_phone_number || 'N/A',
    userName: ticket?.customer_name || 'N/A',
    email: ticket?.customer_email || 'N/A',
    dateTime: ticket?.create_at ? formatToVietnamTime(ticket.create_at) : 'N/A',
    checkout: ticket?.method || 'N/A',
    crashier: 'N/A',
  };
  
  //? Cho interface để gán data vào thay vì gán trực tiếp từ useQuery
  const billDetail = {
    billId: ticket?.cart_id || 'N/A',
    data: ticket?.data?.map((item: TicketDetailResponseData) => ({
      ticketEle: item.service_name || 'N/A',
      ticketType: item.org_name || 'N/A',
      ticketQuantity: String(item.quantity || 0),
      ticketPrice: String(item.service_price || 0),
    })) || [],
    billPrice: ticket?.total_price || 0,
    billDiscount: 0,
    billDiscountPercent: 0,
    billSold: ticket?.total_price || 0,
  };

  return (
    <div className="flex flex-col md:flex-row justify-around ml-[2rem] mt-[1rem] mr-[4rem] gap-4">
      {/* Thông tin khách hàng */}
      <div className="w-full md:w-[30rem] h-[40rem] rounded-[30px] bg-[#d9d9d9] shadow-[10px_20px_30px_-2px_rgba(0,0,0,0.25)]">
        <div className="mt-[10px] ml-[10px]">
          <ButtonTextOnly
            title="Quay về"
            $fontSize="20px"
            $color="#fff"
            $backgroundColor="#29A36A"
            $hoverBackgroundColor="#185F3E"
            $height="2.5em"
            $width="10em"
            onClick={() => navigate('/find-ticket')}
          />
        </div>
        <div className="p-5 flex flex-col">
          <p className="text-xl font-bold m-8">Tên: {ticketDetails.userName}</p>
          <p className="text-xl font-bold m-8">Số điện thoại: {ticketDetails.phoneNum}</p>
          <p className="text-xl font-bold m-8">Email: {ticketDetails.email}</p>
          <p className="text-xl font-bold m-8">Ngày giờ: {ticketDetails.dateTime}</p>
          <p className="text-xl font-bold m-8">Phương thức thanh toán: {ticketDetails.checkout}</p>
          <p className="text-xl font-bold m-8">Nhân viên: {userName}</p>
        </div>
      </div>

      {/* Chi tiết hóa đơn */}
      <div className="border-[3px] border-[#d9d9d9] w-full md:w-[50rem] min-h-[30rem] h-auto rounded-[10px]">
        <div className="p-5 flex flex-col min-h-[30rem]">
          <div className="w-full border-b border-[#d9d9d9] pb-2">
            <p className="text-2xl font-bold text-center">Thông tin thanh toán</p>
            <p className="text-2xl font-bold text-center">{billDetail.billId}</p>
          </div>
          <div className="mt-2.5 w-full flex-1">
            {billDetail.data.length > 0 ? (
              
              billDetail.data.map((ticket: TicketItem, index: number) => ( // Chỗ ticket khai báo biến từ interface TicketItem cho bớt warning thôi chứ đết cần lắm
                <div key={index} className="flex justify-between mb-2">
                  <p className="text-lg font-bold w-[8rem]">{ticket.ticketEle}</p>
                  <p className="text-lg font-bold">{ticket.ticketType}</p>
                  <p className="text-lg font-bold">x{ticket.ticketQuantity}</p>
                  <p className="text-lg font-bold">{formatCurrency(parseFloat(ticket.ticketPrice))}</p>
                </div>
              ))
            ) : (
              <p className="text-lg text-center">Không có dữ liệu vé</p>
            )}
          </div>
          <div className="mt-auto border-t border-[#d9d9d9] pt-2.5">
            <div className="flex justify-between">
              <p className="text-lg font-bold">Tổng</p>
              <p className="text-lg font-bold">{formatCurrency(billDetail.billPrice)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-lg font-bold">Phụ thu</p>
              <p className="text-lg font-bold">{billDetail.billDiscountPercent}%</p>
              <p className="text-lg font-bold">{formatCurrency(billDetail.billDiscount)}</p>
            </div>
            <div className="flex justify-between">
              <p className="text-lg font-bold text-[#1F7A50]">Thành tiền</p>
              <p className="text-lg font-bold text-[#1F7A50]">{formatCurrency(billDetail.billSold)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailTicketPage;
