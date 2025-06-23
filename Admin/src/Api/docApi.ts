import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';
import type TServiceTicketResponse from '@/Interface/TServiceTicket';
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
  }


}