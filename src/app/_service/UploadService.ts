'use client';
import http from '@/app/_libs/http/http.interceptors.request';
import { IAxiosResponse } from '@/app/_types/interface/common';

const postFile = (formData: FormData) => {
  return http.post<IAxiosResponse>(`/convert/html-to-pdf`, formData, {
    headers: { 'Content-type': 'multipart/form-data' },
  });
};

const UploadService = {
  postFile,
};

export default UploadService;
