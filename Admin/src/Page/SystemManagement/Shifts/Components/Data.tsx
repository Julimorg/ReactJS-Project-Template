

export interface Data {
  id: number;
  name: string;
  start: string;
  end: string;
  staff: string;
  status: 'active' | 'inactive';
}

export const Data: Data[] = [
  { id: 1, name: 'Ca sáng', start: '08:00', end: '12:00', staff: 'Phong, Huy',status: 'active' },
  { id: 2, name: 'Ca chiều', start: '14:00', end: '18:00', staff: 'Hân, Thy',status: 'active' },
  { id: 3, name: 'Ca tối', start: '18:00', end: '22:00', staff: 'Nam, Thành', status: 'active' },
  { id: 4, name: 'Ca đặc biệt', start: '20:00', end: '03:00', staff: 'Phước, Hậu', status: 'inactive' },
]