import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';

import type { DevRegisterRequest, DevRegisterResposne } from '../Interface/TDevRegister';
import type { GetUserResponse } from '@/Interface/TGetUser';
import type { TServiceItem, TServiceListResponse } from '@/Interface/TServiceItems';
import type { LanguageResponse } from '@/Interface/TLanguage';
import type { ChangePasswordPayload } from '@/Interface/ChangePassword';
import type { EditUserRequest } from '@/Interface/TEditUser';
import type { StatisticResponse } from '@/Interface/TRevenue';


;


export const docApi = {
  Login: async (body: Login): Promise<LoginResponseTokenData> => {
        const url = `/account/log-in`
        const res = await axiosClient.post(url, body)
        return res.data
    },

  /*--------------------------------------Get Language---------------------------------------------------------------- */
    getLanguage:async ():Promise<LanguageResponse>=>{
      const url = `/language `
      const res = await axiosClient.get<LanguageResponse>(url);
      return res.data
    },

  /*--------------------------------------Fetch ticket service--------------------------------------------------------------- */
  FetchTicketService: async():Promise<TServiceListResponse> => {
    const url = `/service-ticket`;
    const res = await axiosClient.get<TServiceListResponse>(url);
    return res.data;
  },


  /*--------------------------------------Create User Module--------------------------------------------------------------- */
  CreateUser: async(body: DevRegisterRequest): Promise<DevRegisterResposne> => {
    const url = "/account/dev-register";
    const res = await axiosClient.post(url, body);
    return res.data;
  },

  /*--------------------------------------Get User Module--------------------------------------------------------------- */
  GetUser: async(): Promise<GetUserResponse> => {
    const url = "/user/all";
    const res = await axiosClient.get(url);
    return res.data;
  },

  /*--------------------------------------Get --------------------------------------------------------------- */
   getService: async (id: string, typeOfCustomer: string, is_Available: string): Promise<TServiceItem> => {
  const url = `/service/${id}?typeOfCustomer=${typeOfCustomer}&is_Available=${is_Available}`;
  const res = await axiosClient.get(url);
  return res.data.data;
},
  /*--------------------------------------Delete Service --------------------------------------------------------------- */

  /*--------------------------------------Get User By ID--------------------------------------------------------------- */
  GetUserById: async (id: string) => {
    const res = await axiosClient.get(`/user/${id}`);
    return res.data;
  },

    ChangePassword: async (payload: ChangePasswordPayload) => {
    const url = '/account/change-password';
    const res = await axiosClient.post(url, payload);
    return res.data;
  },
    UpdateUser: async (id: string, payload: any) => {
    const res = await axiosClient.post(`/account/reset-password/${id}`, payload);
    return res.data;
  },

  /*--------------------------------------Edit User Profile Module--------------------------------------------------------------- */
  UpdateAdmin: async(body: EditUserRequest, id: string): Promise<void> => {
    const url = `/user/profile/b${id}`;
    const res = await axiosClient.patch(url, body);
    return res.data;
  },

  /*-------------------------------------- Revenue Statistic Module --------------------------------------------------------------- */
  StatisticRevenue: async(start_date: string , end_date: string): Promise<StatisticResponse> => {
    const url = `statistic/revenue?from=${start_date}&to=${end_date}`;
    const res = await axiosClient.get(url);
    return res.data;
  }
}