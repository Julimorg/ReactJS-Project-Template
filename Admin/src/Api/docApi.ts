import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';

import type { DevRegisterRequest, DevRegisterResposne } from '../Interface/TDevRegister';
import type { GetUserResponse } from '@/Interface/TGetUser';
import type { TServiceItem, TServiceListResponse } from '@/Interface/TServiceItems';
import type { LanguageResponse } from '@/Interface/TLanguage';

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





  
}