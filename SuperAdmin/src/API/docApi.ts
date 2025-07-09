import axiosClient from '@/API/axiosClient';
import type { CreateOrgRequest, GetOrg } from '@/Interface/TOrg';
import type { Login, LoginResponseTokenData } from '@/Interface/Login';
import type { CreatePermission, CreatePermissionRs, Permission, UpdatePermissionPayload } from '@/Interface/Permission';

/*--------------------------------------Get all permission-------------------------------------------------------------- */
export const docApi = {
      Login: async (body: Login): Promise<LoginResponseTokenData> => {
    const url = `/account/log-in`;
    const res = await axiosClient.post(url, body);
    return res.data;
  },
getAllPermission:async():Promise<Permission[]>=>{
  const url =`permission/get-all`
  const res= await axiosClient.get(url)
  return res.data
},
/*--------------------------------------Createpermission-------------------------------------------------------------- */
createPermission:async(body:CreatePermission):Promise<CreatePermissionRs>=>{
  const url =`permission/create`
  const res = await axiosClient.post(url,body)
  return res.data
},

/*--------------------------------------Get permission by id -------------------------------------------------------------- */

getPermissonbyid :async(user_id:string):Promise<Permission[]>=>{
  const url =`/permission/${user_id}`
  const res = await axiosClient.get(url)
  return res.data
},
/*--------------------------------------update permission by id -------------------------------------------------------------- */
updatePermissionbyid: async(user_id:string,body:UpdatePermissionPayload):Promise<CreatePermissionRs>=>{
  const url =`permission/${user_id}`
  const res =await axiosClient.patch(url,body)
  return res.data
},
  /*--------------------------------------Create Org Module--------------------------------------------------------------- */
  CreateOrg: async (body: CreateOrgRequest): Promise<CreateOrgRequest> => {
    const url = 'org/create-org';
    const res = await axiosClient.post(url, body);
    return res.data;
  },

  /*--------------------------------------Get Org Module--------------------------------------------------------------- */

  GetOrg: async (): Promise<GetOrg> => {
    const url = '/org';
    const res = await axiosClient.get(url);
    return res.data.data;
  },
  /*--------------------------------------Update Org Module--------------------------------------------------------------- */

}
