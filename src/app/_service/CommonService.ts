'use client';
import http from '@/app/_libs/http/http.interceptors.request';
import { IAxiosResponse } from '../_types/interface/common';

// 데드라인 체크
const checkDealine = (payload: any) => {
  return http.post<IAxiosResponse>(`/common/check/deadline`, payload);
};

const CommonService = {
  checkDealine,
};

export default CommonService;
