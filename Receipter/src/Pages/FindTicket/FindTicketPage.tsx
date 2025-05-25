import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import Navbar from '@/Components/Header';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';

import type React from 'react';
import SearchTicket from './Components/SearchTicket';
import DataContainer from './Components/DataContainer';
import { Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';

const FindTicket: React.FC = () => {
  //? --- parameter declared ---
  const location = useLocation();

  //? --- React Hook declared ---
  const [isSearched, setIsSearched] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [error, setIsError] = useState(false);

  //? --- Logic Function Declared
  const handleSearch = () => {
    if (searchValue.trim() === '') {
      setIsError(true);
    } else {
      setIsError(false);
      setIsSearched(true);
    }
  };

  return (
    <>
      {/* <Navbar /> */}
      <div className="find-ticket-container  ml-[2rem] mt-[1rem] ">
        <TextBigTitle $fontSize="30px" title="Tìm Kiếm Vé" />

        {/* Search Modal */}
        <div className="search-container flex gap-[5em] border-b-[1px] border-solid border-[#333333]/20 pb-[1rem] mr-[2rem]">
          <SearchTicket searchValue={searchValue} setSearchValue={setSearchValue} error={error} />
          <ButtonTextOnly
            title="Tìm kiếm"
            $fontSize="20px"
            $color="#fff"
            $backgroundColor="#29A36A"
            $hoverBackgroundColor="#185F3E"
            $height="3em"
            $width="10em"
            onClick={handleSearch}
          />
        </div>

        {/* Table Data Modal */}
        <div className="display-data-container mt-[2rem]">
          {location.pathname.includes('/detail-ticket') ? (
            <Outlet /> // Ưu tiên render Outlet nếu URL chứa /detail-ticket
          ) : isSearched ? (
            <DataContainer />
          ) : (
            <TextBigTitle
              $fontSize="30px"
              $color="#d9d9d9"
              $fontWeight="300"
              $textalign="center"
              title="Vui lòng nhập thông tin tìm kiếm"
            />
          )}
        </div>
      </div>
    </>
  );
};
export default FindTicket;
