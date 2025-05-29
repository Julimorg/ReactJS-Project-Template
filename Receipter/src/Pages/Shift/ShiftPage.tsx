// ShiftPage.tsx
import Navbar from '@/Components/Header';
import TextBigTitle from '@/Components/TextBigTitle/TextBigTitle';
import type React from 'react';
import DataAfterShift from './Component/DataAfterShift';
import ButtonTextOnly from '@/Components/ButtonTextOnly/ButtonTextOnly';
import { getFormattedTime } from '@/Utils';
import { useShiftContext } from '@/Hook/LocalUseContext/CrashierShift/ShiftContext';
import ModalBox from '@/Components/ModalBox/ModalBox';
import { useState } from 'react';

const ShiftPage: React.FC = () => {
  const {
    timeOnShift,
    setTimeOffShift,
    timeOffShift,
    setTimeOnShift,
    checkOnShift,
    setCheckOnShift,
    checkOffShift,
    setCheckOffShift,
  } = useShiftContext();

  const [showEndShiftModal, setShowEndShiftModal] = useState(false);

  function handleShiftOnWork() {
    if (checkOnShift && checkOffShift) {
      setShowEndShiftModal(true);
    } else {
      setTimeOnShift(getFormattedTime());
      setCheckOnShift(false);
    }
  }

  function handleShiftOffWork() {
    setTimeOffShift(getFormattedTime());
    setCheckOffShift(true);
    setCheckOnShift(true);
  }
  function shift() {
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
            title={
              checkOnShift ? 'Bắt đầu ca làm' : checkOffShift ? 'Kết thúc ca' : 'Đã bắt đầu ca'
            }
            $textalign="center"
          />
          <p className="text-2xl font-bold m-5 ml-[20rem]">Thu Ngân: Fong Tran</p>
          <p className="text-2xl font-bold m-5 ml-[20rem]">
            Ca làm: {timeOnShift || 'Chưa bắt đầu'}
          </p>
          {checkOffShift && (
            <p className="text-2xl font-bold m-5 ml-[20rem]">Kết thúc: {timeOffShift}</p>
          )}
        </div>
        <div className="shift-data">
          {timeOffShift ? (
            <DataAfterShift />
          ) : (
            <div className="mt-[10px] h-[30rem]">
              <TextBigTitle
                $fontSize="30px"
                $color="#d9d9d9"
                $fontWeight="300"
                $textalign="center"
                title="Kết thúc ca để xem thông tin ca làm của bạn"
              />
            </div>
          )}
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
        {showEndShiftModal && (
          <ModalBox
            title="Phiên làm việc của bạn đã kết thúc!"
            width="max-w-2xl"
            height="h-[10rem]"
            className="border border-gray-200 bg-gray-50"
            onOk={() => {
              console.log('hello');
            }}
            onCancel={() => {
              console.log('hello');
            }}
          >
            <div>
              <h3>Vui lòng đăng xuất tài khoản để tiếp tục</h3>
            </div>
          </ModalBox>
        )}
      </div>
    </>
  );
};

export default ShiftPage;
