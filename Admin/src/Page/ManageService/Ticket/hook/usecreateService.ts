import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { docApi } from '@/Api/docApi';

export const useCreateService = () => {
  return useMutation({
    mutationFn: (data: FormData) => docApi.createService(data),
    onSuccess: (data) => {
      toast.success('Tạo dịch vụ thành công');
     
    },
    onError: () => {
      toast.error('Tạo dịch vụ thất bại');
    },
  });
};
