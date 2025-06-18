
export interface TicketData {
  id: number;
  name: string;
  type: string;
  description: string;
  price: string;
  status: 'active' | 'inactive';
}

export const TicketData: TicketData[] = [
  { id: 1, name: 'Vé thăm quan', type: 'Vé người lớn', description: 'Mô tả', price: '100,000 VND', status: 'active' },
  { id: 2, name: 'Vé thăm quan', type: 'Vé trẻ em', description: 'Mô tả', price: '69,000 VND', status: 'active' },
  { id: 3, name: 'Công viên nước', type: 'Vé trẻ em', description: 'Mô tả', price: '69,000 VND', status: 'active' },
  { id: 4, name: 'Sở thú', type: 'Vé người lớn', description: 'Mô tả', price: '100,000 VND', status: 'active' },
  { id: 5, name: 'Dù lượn', type: 'Vé người lớn', description: 'Mô tả', price: '100,000 VND', status: 'inactive' },
];
