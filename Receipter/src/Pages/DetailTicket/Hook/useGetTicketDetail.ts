
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { docApi } from '@/Api/docApi';
import { TicketDetailResponse } from '@/Interface/TTicketDetail';

type UseGetTicketDetail = Omit<
  UseMutationOptions<TicketDetailResponse, unknown, string | undefined>,
  'mutationFn'
>;

export const useGetTicketDetail = (options?: UseGetTicketDetail) => {
  return useMutation<TicketDetailResponse, unknown, string | undefined >({
    mutationFn: docApi.GetDetailTicket,
    ...options,
  });
};