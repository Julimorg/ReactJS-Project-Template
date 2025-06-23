import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';
import type TServiceTicketResponse from '@/Interface/TServiceTicket';
import type { DevRegisterRequest, DevRegisterResposne } from '../Interface/TDevRegister';
import type { GetUserResponse } from '@/Interface/TGetUser';

;


export const docApi = {
  Login: async (body: Login): Promise<LoginResponseTokenData> => {
        const url = `/account/log-in`
        const res = await axiosClient.post(url, body)
        return res.data
    },
  /*--------------------------------------Fetch ticket service--------------------------------------------------------------- */
  FetchTicketService: async():Promise<TServiceTicketResponse> => {
    const url = `/service-ticket`;
    const res = await axiosClient.get<TServiceTicketResponse>(url);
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
  }

}