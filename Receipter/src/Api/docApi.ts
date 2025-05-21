import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';
import type { TServiceListResponse,TServiceItem } from '@/Interface/TServiceItems';

export const docApi = {
  Login: async (body: Login): Promise<LoginResponseTokenData> => {
        const url = `/account/log-in`
        const res = await axiosClient.post(url, body)
        return res.data
    },

 /*--------------------------------------Sẻvice---------------------------------------------------------------- */
 getService: async (id: string, typeOfCustomer: string): Promise<TServiceItem> => {
  const url = `/service/${id}?typeOfCustomer=${typeOfCustomer}`;
  const res = await axiosClient.get(url);
  return res.data.data;
},

}