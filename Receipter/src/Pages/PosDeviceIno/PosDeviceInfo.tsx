import { useDeviceStore } from '@/Store/deviceStore';
import React, { useEffect } from 'react';


const PosInfo: React.FC = () => {
  const { ipAddress, setIpAddress } = useDeviceStore();

  useEffect(() => {
    const fetchIpAddress = async () => {
      try {
        const ip = await window.electronAPI.getIpAddress();
        setIpAddress(ip);
      } catch (error) {
        console.error('Lỗi khi lấy IP:', error);
        setIpAddress('Lỗi khi lấy IP');
      }
    };

    fetchIpAddress();
  }, [setIpAddress]);

  return (
    <div>
      <h1>Địa chỉ IP của máy POS: {ipAddress}</h1>
    </div>
  );
};

export default PosInfo;