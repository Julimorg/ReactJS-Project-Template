import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import Navbar from '@/Components/Header';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import type React from 'react';

const FindTicket: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="find-ticket-container mr-5">
        <TextBigTitle $fontSize="30px" title="Tìm Kiếm Vé" />
        <ButtonTextOnly
          title="Tìm kiếm"
          $fontSize="20px"
          $color="#fff"
          $backgroundColor="#29A36A"
          $hoverBackgroundColor="#185F3E"
          $height="3em"
          $width="8em"
          onClick={() => {
            console.log('Hello');
          }}
        />
      </div>
    </>
  );
};
export default FindTicket;
