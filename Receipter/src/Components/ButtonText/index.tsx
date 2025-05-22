import React from 'react';

interface ButtonTextProps {
  label: string;
  onClick: () => void;
  selected?: boolean;
}
const ButtonText: React.FC<ButtonTextProps> = ({ label, onClick, selected }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg border text-sm font-semibold
        ${
          selected
            ? 'bg-green-100 text-black border-green-300'
            : 'bg-white text-gray-700 border-gray-300'
        }
        hover:bg-green-200 transition`}
    >
      {label}
    </button>
  );
};

export default ButtonText;
