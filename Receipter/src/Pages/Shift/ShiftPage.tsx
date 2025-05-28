// ShiftPage.tsx
import Navbar from '@/Components/Header';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import type React from 'react';
import DataAfterShift from './Component/DataAfterShift';
import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import { formattedTime } from '@/Utils';
import { useShiftContext } from '@/Hook/LocalUseContext/CrashierShift/ShiftContext';

const ShiftPage: React.FC = () => {
  const { timeOnShift, setTimeOffShift, timeOffShift, setTimeOnShift, checkOnShift, setCheckOnShift, checkOffShift, setCheckOffShift } =
    useShiftContext();

  function handleShiftOnWork() {
    setTimeOnShift(formattedTime);
    setCheckOnShift(false);
  }

  function handleShiftOffWork() {
    setTimeOffShift(formattedTime);
    setCheckOffShift(true);
  }
  function shift(){
    console.log(timeOnShift);
    console.log(timeOffShift);
  }
  shift();

  return (
    <>
      <Navbar />
      <div className="crashie-check-shift">
        <div className="shift-title mt-[2rem] l-[10rem] border-b-[1px] border-solid border-[#d9d9d9] mb-[20px]">
          <TextBigTitle
            $fontSize="30px"
            title={checkOnShift ? 'Bắt đầu ca làm' : (checkOffShift ? "Kết thúc ca" : "Đã bắt đầu ca" )}
            $textalign="center"
          />
          <p className="text-2xl font-bold m-5 ml-[20rem]">
            Ca làm: {timeOnShift || 'Chưa bắt đầu'}
          </p>
          <p className="text-2xl font-bold m-5 ml-[20rem]">
            Thu Ngân: {checkOnShift ? '' : 'Fong Tran'}
          </p>
          {checkOffShift && (
            <p className="text-2xl font-bold m-5 ml-[20rem]">Kế thúc: {timeOffShift}</p>
          )}
        </div>
        <div className="shift-data">
          <DataAfterShift />
        </div>
        <div className="control-shift flex justify-center">
          {checkOnShift ? (
            <ButtonTextOnly
              title="Bắt đầu Ca"
              $fontSize="20px"
              $color="#fff"
              $backgroundColor="#29A36A"
              $hoverBackgroundColor="#185F3E"
              $height="3em"
              $width="20em"
              onClick={handleShiftOnWork}
            />
          ) : (
            <ButtonTextOnly
              title="Kết thúc ca làm"
              $fontSize="20px"
              $color="#fff"
              $backgroundColor="#29A36A"
              $hoverBackgroundColor="#185F3E"
              $height="3em"
              $width="20em"
              onClick={handleShiftOffWork}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default ShiftPage;