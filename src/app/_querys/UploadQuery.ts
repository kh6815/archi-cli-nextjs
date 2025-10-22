'use client';
import UploadService from '@/app/_service/UploadService';
import { useMutation } from '@tanstack/react-query';

interface UseMutationProps {
  onSuccess?: (data?: any, variables?: any) => void;
  onError?: (err: any) => void;
  params?: any;
  t?: any;
}

// export const useConvertHtmlToPdf = ({ onSuccess, onError }: UseMutationProps = {}) => {
//   return useMutation({
//     mutationFn: async (files: File[]) => {
//       const formData = new FormData();
//       files.forEach(file => formData.append('files', file));
//       const res = await UploadService.postFile(formData);
//       return res.data;
//     },
//     onSuccess: (data) => {
//       onSuccess?.(data);
//     },
//     onError: (err) => {
//       onError?.(err);
//     },
//   });
// };

export const usePostConvertHtmlToPdf = ({ onSuccess, onError }: UseMutationProps) => {
  return useMutation<string[], Error, File[]>({
    mutationKey: ['convert-html-to-pdf'],
    mutationFn: async (files: File[]) => {
      const formData = new FormData();
      files.forEach((file) => formData.append('files', file));

      const {
        data: { data, code },
      } = await UploadService.postFile(formData);

      if (code === 200) {
        return data; // string[] PDF URL 배열
      }
      throw new Error('파일 변환 실패');
    },
    onSuccess: (data) => {
      onSuccess?.(data);
    },
    onError: (err) => {
      onError?.(err);
    },
  });
};
