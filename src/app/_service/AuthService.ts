'use client';
import http, { httpWithoutAuth } from '@/app/_libs/http/http.interceptors.request';
import { getCookie } from 'cookies-next';

type authenticateUserType = {
  login_email: string;
  login_pw: string;
};

const getNewSession = async () => {
  return await http.get(`/auth/session`);
};

const authenticateUser = async (params: authenticateUserType) => {
  return await http.post(`/api/v1/auth/admin/login`, params);
};

// 엑세스 토큰 재발급
const getRefreshToken = async () => {
  try {
    const refreshToken = getCookie('refreshToken', { path: '/' });
    const response = await httpWithoutAuth.get(`/api/v1/auth/token/refresh`, {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    });
    return response;
  } catch (error) {
    throw new Error('Failed to refresh token');
  }
};

export const AuthService = {
  getNewSession,
  authenticateUser,
  getRefreshToken,
};
