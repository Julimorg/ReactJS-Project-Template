import { useState, useEffect } from 'react';
import moment from 'moment-timezone';

export const useCurrentTime = () => {
  const [time, setTime] = useState(
    moment().tz('Asia/Ho_Chi_Minh').format('YYYY/MM/DD - HH:mm:ss')
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(moment().tz('Asia/Ho_Chi_Minh').format('YYYY/MM/DD - HH:mm:ss'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return time;
};
