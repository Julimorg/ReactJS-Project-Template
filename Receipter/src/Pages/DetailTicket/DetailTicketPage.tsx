import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import { formatCurrency } from '@/Utils';
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

interface Ticket {
  ticketEle: string;
  ticketType: string;
  ticketQuantity: string;
  ticketPrice: string;
}

interface BillDetail {
  billId: string;
  data: Ticket[];
  billPrice: number;
  billDiscount: number;
  billDiscountPercent: number;
  billSold: number;
}

interface TicketDetails {
  phoneNum: string;
  userName: string;
  email: string;
  dateTime: string;
  checkout: string;
  crashier: string;
}

const DetailTicketPage: React.FC = () => {
  const navigate = useNavigate();

  const { contractID } = useParams<{ contractID: string }>();

  // Mock data
  const ticketDetails: TicketDetails = {
    phoneNum: '0935459488',
    userName: 'Trần Kiện Phong',
    email: 'tranphong@example.com',
    dateTime: '13/05/2022, 15:33:43',
    checkout: 'MOMO',
    crashier: 'Nguyễn Văn A',
  };

  const billDetail: BillDetail = {
    billId: contractID || 'BILL001',
    data: [
      {
        ticketEle: 'Vé Thăm quan',
        ticketType: 'Vé người lớn',
        ticketQuantity: '10',
        ticketPrice: '200000',
      },
      {
        ticketEle: 'Vé Thăm quan',
        ticketType: 'Vé người lớn',
        ticketQuantity: '10',
        ticketPrice: '200000',
      },
    ],
    billPrice: 1200000,
    billDiscount: 120000,
    billDiscountPercent: 10,
    billSold: 1320000,
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-around ml-[2rem] mt-[1rem] mr-[4rem] gap-4">
        {/* User Information Card */}
        <div className="w-full md:w-[30rem] h-[40rem] rounded-[30px] bg-[#d9d9d9] shadow-[10px_20px_30px_-2px_rgba(0,0,0,0.25)]">
          <div className="back-button mt-[10px] ml-[10px]">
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
            <p className="text-xl font-bold m-8">
              Phương thức thanh toán: {ticketDetails.checkout}
            </p>
            <p className="text-xl font-bold m-8">Nhân viên: {ticketDetails.crashier}</p>
          </div>
        </div>

        {/* Bill Details Section */}
        <div className="border-[3px] border-[#d9d9d9] w-full md:w-[50rem] min-h-[30rem] h-auto rounded-[10px]">
          <div className="p-5 flex flex-col min-h-[30rem]">
            <div className="w-full border-b border-[#d9d9d9] pb-2">
              <p className="text-2xl font-bold text-center">Thông tin thanh toán</p>
              <p className="text-2xl font-bold text-center">{billDetail.billId}</p>
            </div>
            <div className="mt-2.5 w-full flex-1">
              {billDetail.data.map((ticket, index) => (
                <div key={index} className="flex justify-between mb-2">
                  <p className="text-lg font-bold w-[8rem]">{ticket.ticketEle}</p>
                  <p className="text-lg font-bold">{ticket.ticketType}</p>
                  <p className="text-lg font-bold">x{ticket.ticketQuantity}</p>
                  <p className="text-lg font-bold">
                    {formatCurrency(parseFloat(ticket.ticketPrice))}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-auto border-t border-[#d9d9d9] pt-2.5">
              <div className="flex justify-between">
                <p className="text-lg font-bold">Tổng</p>
                <p className="text-lg font-bold">{formatCurrency(billDetail.billPrice)}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-lg font-bold">Phụ Thu</p>
                <p className="text-lg font-bold">{billDetail.billDiscountPercent}%</p>
                <p className="text-lg font-bold">{formatCurrency(billDetail.billDiscount)}</p>
              </div>
              <div className="flex justify-between">
                <p className="text-lg font-bold text-[#1F7A50]">Thành tiền</p>
                <p className="text-lg font-bold text-[#1F7A50]">
                  {formatCurrency(billDetail.billSold)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailTicketPage;
