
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
}

export const TicketData: TicketData[] = [
  { id: 1, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hao tạc',combo: 'Yes',discount:'No', status: 'active' },
  { id: 2, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hao tạc',combo: 'No',discount:'No', status: 'active' },
  { id: 3, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hao tạc',combo: 'Yes',discount:'No', status: 'active' },
  { id: 4, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hao tạc',combo: 'No',discount:'No', status: 'active' },
  { id: 5, type: 'Vé người lớn', name: 'Vé thăm quan', price: '100,000 VND', description: 'Mô tả',image:'dao hao tạc',combo: 'Yes',discount:'No', status: 'active' },

];
