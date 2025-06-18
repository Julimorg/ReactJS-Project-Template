
export interface TicketData {
  id: number;
  type: string;
  name: string;
  price: string;
  description: string;
  image: string;
  combo: 'Yes' | 'No';
  discount:'Yes' | 'No';
  status: 'active' | 'inactive';
  afterDiscount?: string; // Optional field for value after discount
}

export const TicketData: TicketData[] = [
  { id: 1, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hai tạc',combo: 'Yes',discount:'Yes', status: 'active', afterDiscount: '90,000 VND' },
  { id: 2, type: 'Vé người lớn', name: 'Vé thăm quan', price: '90,000 VND', description: 'Mô tả',image:'dao hai tạc',combo: 'No',discount:'Yes', status: 'active', afterDiscount: '80,000 VND' },
  { id: 3, type: 'Vé người lớn', name: 'Vé thăm quan', price: '80,000 VND', description: 'Mô tả',image:'dao hai tạc',combo: 'Yes',discount:'Yes', status: 'active', afterDiscount: '70,000 VND' },
  { id: 4, type: 'Vé người lớn', name: 'Vé thăm quan', price: '70,000 VND', description: 'Mô tả',image:'dao hai tạc',combo: 'No',discount:'Yes', status: 'active', afterDiscount: '60,000 VND' },
  { id: 5, type: 'Vé người lớn', name: 'Vé thăm quan', price: '60,000 VND', description: 'Mô tả',image:'dao hai tạc',combo: 'Yes',discount:'Yes', status: 'active', afterDiscount: '50,000 VND'},

];
