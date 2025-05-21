import { Input } from "antd";

interface TextFieldProps {
  title: string; 
  type?: string; 
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  width?: string | number; 
  height?: string | number; 
  backgroundColor?: string; 
  fontSize?: string | number; 
}

const TextFieldText: React.FC<TextFieldProps> = ({
  title,
  type = 'text', 
  value,
  onChange,
  width,
  height,
  backgroundColor,
  fontSize,
}) => {
  
  const inputStyle: React.CSSProperties = {
    width: width || '100%', 
    height: height || 32,
    backgroundColor: backgroundColor || 'transparent', 
    fontSize: fontSize || 14, 
  };

  return (
    <Input
      type={type}
      placeholder={title}
      value={value}
      onChange={onChange}
      style={inputStyle}
    />
  );
};

export default TextFieldText;