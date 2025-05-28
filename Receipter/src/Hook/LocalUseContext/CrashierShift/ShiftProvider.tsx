import React, { useState, useEffect } from 'react';
import { ShiftContext, ShiftContextType } from './ShiftContext';

type ShiftState = {
  checkOffShift: boolean;
  checkOnShift: boolean;
  timeOnShift: string;
  timeOffShift: string;
};

const ShiftProvider = ({ children }: { children: React.ReactNode }) => {
  const [shiftState, setShiftState] = useState<ShiftState>(() => {
    const saved = localStorage.getItem('shiftState');
    return saved
      ? JSON.parse(saved)
      : {
          checkOffShift: false,
          checkOnShift: true,
          timeOnShift: '',
          timeOffShift: '',
        };
  });

  useEffect(() => {
    localStorage.setItem('shiftState', JSON.stringify(shiftState));
  }, [shiftState]);

  const setCheckOffShift = (value: boolean) =>
    setShiftState((prev: ShiftState) => ({ ...prev, checkOffShift: value }));

  const setCheckOnShift = (value: boolean) =>
    setShiftState((prev: ShiftState) => ({ ...prev, checkOnShift: value }));

  const setTimeOnShift = (value: string) =>
    setShiftState((prev: ShiftState) => ({ ...prev, timeOnShift: value }));

  const setTimeOffShift = (value: string) =>
    setShiftState((prev: ShiftState) => ({ ...prev, timeOffShift: value }));

  const resetShift = () => {
    const initialState: ShiftState = {
      checkOffShift: false,
      checkOnShift: true,
      timeOnShift: '',
      timeOffShift: '',
    };
    setShiftState(initialState);
    localStorage.removeItem('shiftState');
  };

  const value: ShiftContextType = {
    checkOffShift: shiftState.checkOffShift,
    setCheckOffShift,
    checkOnShift: shiftState.checkOnShift,
    setCheckOnShift,
    timeOnShift: shiftState.timeOnShift,
    setTimeOnShift,
    timeOffShift: shiftState.timeOffShift,
    setTimeOffShift,
    resetShift,
  };

  return <ShiftContext.Provider value={value}>{children}</ShiftContext.Provider>;
};

export default ShiftProvider;
