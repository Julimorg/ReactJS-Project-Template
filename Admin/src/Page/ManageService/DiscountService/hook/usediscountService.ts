import { docApi } from "@/Api/docApi";
import { QueryKeys } from "@/Constant/query-key";
import type { DiscountService, DiscountServiceRs } from "@/Interface/TDiscountService";
import { useMutation, type UseMutationOptions } from "@tanstack/react-query";


type EditServiceDiscountVariables = {
  service_id: string;
  body: DiscountService;
};

type UseEditServiceDiscountOptions = UseMutationOptions<
  DiscountServiceRs,          
  unknown,                    
  EditServiceDiscountVariables 
>;

export const useEditServiceDiscount = (options?: UseEditServiceDiscountOptions) => {
  return useMutation({
    mutationKey: [QueryKeys.EDITDISCOUNTSERVICE],
    mutationFn: ({ service_id, body }: EditServiceDiscountVariables) =>
      docApi.editServiceDiscount(service_id, body),
    ...options,
  });
};
