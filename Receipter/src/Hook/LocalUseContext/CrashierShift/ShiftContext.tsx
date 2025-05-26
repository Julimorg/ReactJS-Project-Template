// ShiftContext.tsx
import { createContext, useContext } from 'react';

export interface ShiftContextType {
  checkOffShift: boolean;
  setCheckOffShift: (value: boolean) => void;
  checkOnShift: boolean;
  setCheckOnShift: (value: boolean) => void;
  timeShift: string;
  setTimeShift: (value: string) => void;
  resetShift: () => void; // Thêm resetShift vào interface
}

export const ShiftContext = createContext<ShiftContextType | null>(null);

export const useShiftContext = () => {
  const context = useContext(ShiftContext);
  if (!context) {
    throw new Error('useShiftContext must be used within a ShiftProvider');
  }
  return context;
};