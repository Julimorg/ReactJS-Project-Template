import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import type React from 'react';
import TextField from '@/Components/TextField/TextFieldText';
import DataContainer from './Components/DataContainer';
import { Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Keyboard from 'react-simple-keyboard';
// import 'react-simple-keyboard/build/css/index.css';

const FindTicket: React.FC = () => {
  //? --- parameter declared ---
  const location = useLocation();

  //? --- React Hook declared ---
  const [isSearched, setIsSearched] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [error, setIsError] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);
  
  //? --- Logic Function Declared
  const handleSearch = () => {
    if (searchValue.trim() === '') {
      setIsError(true);
    } else {
      setIsError(false);
      setIsSearched(true);
    }
  };
  const handleFocus = () => {
    setShowKeyboard(true);
  };
  const handleKeyboardChange = (input: string) => {
    setSearchValue(input);
  };

  return (
    <>
      {/* <Navbar /> */}
      <div className="find-ticket-container  ml-[2rem] mt-[1rem] ">
        <TextBigTitle $fontSize="30px" title="Tìm kiếm vé" />

        {/* Search Modal */}
        <div className="search-container flex gap-[5em] border-b-[1px] border-solid border-[#333333]/20 pb-[1rem] mr-[2rem]">
          <TextField
            title={
              error ? 'Vui lòng không bỏ trống thông tin' : 'Nhập tên khách hàng hoặc số điện thoại'
            }
            width="50rem"
            height="4rem"
            fontSize="20px"
            border={error ? '1px solid red' : '1px solid #d9d9d9'}
            placeholderColor={error ? '#CD5C5C' : '#d9d9d9'}
            value={searchValue}
            onFocus={handleFocus}
            onChange={(e) => setSearchValue(e.target.value)}
            onBlur={() => setShowKeyboard(false)}
          />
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
        <div className="display-data-container mt-[2rem] ">
          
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
            {showKeyboard && <Keyboard onChange={handleKeyboardChange} />}
        </div>
       
      </div>
     
    </>
  );
};
export default FindTicket;
