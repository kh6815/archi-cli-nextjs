'use client';
import { JSX, useCallback } from 'react';
import { useRecoilState } from 'recoil';
import { alertState } from '@/app/_atoms/atom';

export type OpenAlertType = {
  cancelBtnLabel?: string;
  confirmBtnLabel?: string;
  content: JSX.Element | string;
  isCancel?: boolean;
  callback?: () => void;
  className?: string;
  boxClassName?: string;
};

// 얼럿창 전체 상태관리
export const useAlert = () => {
  const [alertDataState, setAlertDataState] = useRecoilState(alertState);

  // 얼럿 닫기
  const closeAlert = useCallback(
    () =>
      setAlertDataState((prev) => {
        return { ...prev, isOpen: false };
      }),
    [setAlertDataState]
  );

  //얼럿 열기
  const openAlert = useCallback(
    ({ cancelBtnLabel, confirmBtnLabel, content, callback, isCancel, className, boxClassName }: OpenAlertType) =>
      setAlertDataState({
        isOpen: true,
        content: content,
        isCancel: isCancel,
        callBack: callback,
        confirmBtnLabel: confirmBtnLabel,
        cancelBtnLabel: cancelBtnLabel,
        className: className,
        boxClassName: boxClassName,
      }),
    [setAlertDataState]
  );

  return { alertDataState, closeAlert, openAlert };
};
