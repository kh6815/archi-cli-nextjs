'use client';
import axios from 'axios';

import responseInterceptors from './http.interceptors.response';
import { getAccessToken } from '@/app/_libs/utils/manageCookie';

const http = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}`,
  headers: {
    'Content-type': 'application/json',
  },
});
http.interceptors.request.use(
  (config: any) => {
    const accessToken = getAccessToken('accessToken');
    if (accessToken) {
      config.headers['Authorization'] = `Bearer ${accessToken}`;
    }
    config.withCredentials = true; // 모든 요청에 쿠키 포함
    return config;
  },
  (error: any) => {
    Promise.reject(error);
  }
);

http.interceptors.response.use(undefined, responseInterceptors(http));

export default http;

export const httpWithoutAuth = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_URL}`,
  headers: {
    'Content-type': 'application/json',
  },
});

httpWithoutAuth.interceptors.request.use(
  (config: any) => {
    return config;
  },
  (error: any) => {
    Promise.reject(error);
  }
);

export const httpForModule = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_MODULE_URL}`,
  headers: {
    'Content-type': 'application/json',
  },
});
