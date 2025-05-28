
import { createContext, useContext } from 'react';

export interface ShiftContextType {
  checkOffShift: boolean;
  setCheckOffShift: (value: boolean) => void;
  checkOnShift: boolean;
  setCheckOnShift: (value: boolean) => void;
  timeOnShift: string;
  setTimeOnShift: (value: string) => void;
  timeOffShift: string;
  setTimeOffShift: (value: string) => void;
  resetShift: () => void; 
}

export const ShiftContext = createContext<ShiftContextType | null>(null);

export const useShiftContext = () => {
  const context = useContext(ShiftContext);
  if (!context) {
    throw new Error('useShiftContext must be used within a ShiftProvider');
  }
  return context;
};