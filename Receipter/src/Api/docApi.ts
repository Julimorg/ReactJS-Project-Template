import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';
import type { TServiceListResponse,TServiceItem } from '@/Interface/TServiceItems';
import { OrderedService, OrderPayload, OrderResponse } from '@/Interface/SendOder';
import { OrderSuccessResponse } from '@/Interface/OderSuccess';


export const docApi = {
  Login: async (body: Login): Promise<LoginResponseTokenData> => {
        const url = `/account/log-in`
        const res = await axiosClient.post(url, body)
        return res.data
    },

  /*--------------------------------------Sẻvice---------------------------------------------------------------- */
 getService: async (id: string, typeOfCustomer: string, is_Available: string): Promise<TServiceItem> => {
  const url = `/service/${id}?typeOfCustomer=${typeOfCustomer}&is_Available=${is_Available='true'}`;
  const res = await axiosClient.get(url);
  return res.data.data;
},

  /*--------------------------------------PostOder---------------------------------------------------------------- */
  sendOrder: async (body: OrderPayload): Promise<OrderResponse> => {
    // console.log('BODY:',body);
    
    const url = '/order/place-order';
    const res = await axiosClient.post(url, body);
    return res.data;
  },
/*--------------------------------------Payment---------------------------------------------------------------- */
  OrderSuccess: async (cart_id: string, method: 'cash' | 'momo'): Promise<OrderSuccessResponse> => {
    const url = `/order/order-successfully/${cart_id}`;
    const res = await axiosClient.post(url,{method});
    // console.log('OrderSuccess response data:', res.data);
    return res.data;
  }



}