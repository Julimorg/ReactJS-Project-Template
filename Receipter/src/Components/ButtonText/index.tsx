import React from 'react';

interface ButtonTextProps {
  label: string;
  onClick: () => void;
  selected?: boolean;
  className?: string;
}

const ButtonText: React.FC<ButtonTextProps> = ({ label, onClick, selected, className }) => {
  const defaultClass = `px-4 py-2 rounded-lg border text-sm font-semibold transition  ${
    selected
      ? 'bg-green-100 text-black border-green-300'
      : 'bg-white text-gray-700 border-gray-300 hover:bg-green-200'
  }`;

  return (
    <button onClick={onClick} className={className ? className : defaultClass}>
      {label}
    </button>
  );
};

export default ButtonText;
