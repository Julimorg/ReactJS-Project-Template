import type { Login, LoginResponseTokenData } from '@/Interface/auth';
import axiosClient from './axiosClient';

import type { DevRegisterRequest, DevRegisterResposne } from '../Interface/TDevRegister';
import type { GetUserResponse } from '@/Interface/TGetUser';
import type { DeleteserviceRs, DetailService, ServiceCreate, TServiceItem, TServiceListResponse } from '@/Interface/TServiceItems';
import type { LanguageResponse } from '@/Interface/TLanguage';
import type { DiscountService, DiscountServiceRs } from '@/Interface/TDiscountService';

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
   getService: async (id: string, typeOfCustomer: string, is_Available: string,page:string,limit:string): Promise<TServiceListResponse> => {
  const url = `/service/${id}?typeOfCustomer=${typeOfCustomer}&is_Available=${is_Available}&page=${page}&limit=${limit}`;
  const res = await axiosClient.get(url);
  return res.data;
},
  /*--------------------------------------Detail Service --------------------------------------------------------------- */
getDetailService: async(service_id:string) :Promise<DetailService>=>{
  const url = `service/detail/${service_id}`;
  const res = await axiosClient.get(url);
  return res.data
},

 /*--------------------------------------Delete Service --------------------------------------------------------------- */

 deleteservice : async(service_id:string):Promise<DeleteserviceRs> =>{
  const url=`service/delete/${service_id}`
  const res = await axiosClient.patch(url)
  return res.data
 },
/*--------------------------------------Delete Service --------------------------------------------------------------- */
updateService : async(service_id:string,data: FormData): Promise<DeleteserviceRs> =>{
  const url=`service/update-service/${service_id}`
   const res = await axiosClient.patch(url, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data
},
  /*--------------------------------------CreateService --------------------------------------------------------------- */

  createService:async(data:FormData) :Promise<ServiceCreate>=>{
    const url =`service/create-service`
    const res = await axiosClient.post(url,data,{
    headers: { 'Content-Type': 'multipart/form-data' },
  });
    return res.data
  },

    /*--------------------------------------CreateService --------------------------------------------------------------- */
 editServiceDiscount:async(service_id:string,body:DiscountService):Promise<DiscountServiceRs>=>{
  const url =`price/edit/${service_id}`
  const res = await axiosClient.post(url,body)
  return res.data
 },

}