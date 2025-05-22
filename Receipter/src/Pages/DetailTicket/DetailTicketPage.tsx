import React from 'react';
import { useParams } from 'react-router-dom';
import CardData from './Components/CardData/CardData';
import DetailBill from './Components/DetailBill/DetailBill';

const DetailTicketPage: React.FC = () => {
  const { contractID } = useParams<{ contractID: string }>();

  // Mock data hoặc fetch dữ liệu dựa trên contractID
  const ticketDetails = {
    contractID,
    phoneNum: '0935459488',
    userName: 'Trần Kiện Phong',
    dateTime: '13/05/2022, 15:33:43',
    totalPrice: 34.41,
    checkout: 'MOMO',
  };
  const billDetail = {
    ticketEle : 'Vé Thăm quan',
    ticketType : 'Vé người lớn',
    quantity: 10,
    price: 200.0,
    billPrice: 120700000,
    billDiscount: 120.7,
    percent: 10,
    billSold: 1.327,
  };
  return (
    <div className="detail-ticket-container flex justify-around  ml-[2rem] mt-[1rem] mr-[4rem]">
      {/* <h1>Chi Tiết Vé</h1>
      <p>Mã Giao Dịch: {ticketDetails.contractID}</p>
      <p>Tổng Tiền: {ticketDetails.totalPrice.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</p> */}

      <CardData
        username={`Tên: ${ticketDetails.userName}`}
        phone={`SĐT: ${ticketDetails.phoneNum}`}
        email="Email: kienphongtran2003@gmail.com"
        date={`Thời gian: ${ticketDetails.dateTime}`}
        crashier="Thu Ngân: Huy Nguyen"
        checkout={`Thanh Toán: ${ticketDetails.checkout}`}
      />
      <DetailBill
        billId={`Mã giao dịch: ${ticketDetails.contractID}`}
        ticketEle={`${billDetail.ticketEle}`}
        ticketType={`${billDetail.ticketType}`}
        ticketQuantity={`${billDetail.quantity}`}
        ticketPrice={`${billDetail.price}`}
        billPrice={billDetail.billPrice}
        billDiscount={billDetail.billDiscount}
        billDiscountPercent={billDetail.percent}
        billSold={billDetail.billSold}
      />
    </div>
  );
};

export default DetailTicketPage;
