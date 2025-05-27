//? Convert num thành VNĐ
export const formatCurrency = (value: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);

//tach chuoi
export const parseCurrency = (value: string): number => {
  return parseInt(value.replace(/[^\d]/g, ''), 10) || 0;
};


const now = new Date();
const vietnamTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh" }));
export const formattedTime = vietnamTime.toLocaleString('vi-VN', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit',
  hour12: false
});
