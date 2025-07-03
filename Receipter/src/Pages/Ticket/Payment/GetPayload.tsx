import { OrderPayload } from '@/Interface/SendOder';
import { BookingItem, UserInfo } from '@/Store/BookingStore';

export function getBookingPayload(
  selectedItems: BookingItem[],
  userInfo: UserInfo,
  discountCode: string
): OrderPayload {
  const payload: OrderPayload = {
    services: selectedItems.map((item) => ({
      service_id: item.item_id,
      id: item.item_id,
      quantity: item.quantity,
      price: item.price,
      discount_code: discountCode || '',
      // customerType: item.type === 'Người lớn' ? 'ADULT' : 'CHILDREN',
    })),
    ...(userInfo.name && { customer_name: userInfo.name }),
    ...(userInfo.phone && { customer_phone_number: userInfo.phone }),
    ...(userInfo.email && { customer_email: userInfo.email }),
  };
  //   console.log('getBookingPayload', payload);

  return payload;
}
