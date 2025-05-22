import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import Navbar from '@/Components/Header';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';

import type React from 'react';
import SearchTicket from './Components/SearchTicket';
import DataContainer from './Components/DataContainer';

const FindTicket: React.FC = () => {
  return (
    <>
      <Navbar />
      <div className="find-ticket-container  ml-[2rem] mt-[1rem] ">
        <TextBigTitle $fontSize="30px" title="Tìm Kiếm Vé" />

        {/* Search Modal */}
        <div className="search-container flex gap-[5em] border-b-[1px] border-solid border-[#333333]/20 pb-[1rem] mr-[2rem]">
          <SearchTicket />
          <ButtonTextOnly
            title="Tìm kiếm"
            $fontSize="20px"
            $color="#fff"
            $backgroundColor="#29A36A"
            $hoverBackgroundColor="#185F3E"
            $height="3em"
            $width="10em"
            onClick={() => {
              // console.log('Hello');
            }}
          />
        </div>

        {/* Table Data Modal */}
        <div className="display-data-container mt-[2rem]">
          <DataContainer />
        </div>
      </div>
    </>
  );
};
export default FindTicket;
