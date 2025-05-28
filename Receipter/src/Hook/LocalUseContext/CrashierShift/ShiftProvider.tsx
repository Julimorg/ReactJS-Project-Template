// ShiftProvider.tsx
import React, { useState, useEffect } from 'react';
import { ShiftContext, ShiftContextType } from './ShiftContext';

const ShiftProvider = ({ children }: { children: React.ReactNode }) => {
  const [shiftState, setShiftState] = useState(() => {
    const saved = localStorage.getItem('shiftState');
    return saved
      ? JSON.parse(saved)
      : { checkOffShift: false, checkOnShift: true, timeShift: '' };
  });

  useEffect(() => {
    localStorage.setItem('shiftState', JSON.stringify(shiftState));
  }, [shiftState]);

  const setCheckOffShift = (value: boolean) =>
    setShiftState((prev) => ({ ...prev, checkOffShift: value }));
  
  const setCheckOnShift = (value: boolean) =>
    setShiftState((prev) => ({ ...prev, checkOnShift: value }));

  const setTimeOnShift = (value: string) =>
    setShiftState((prev) => ({ ...prev, timeOnShift: value }));

  const setTimeOffShift = (value: string) =>
    setShiftState((prev) => ({ ...prev, timeOffShift: value }));
  

  const resetShift = () => {
    const initialState = { checkOffShift: false, checkOnShift: true};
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