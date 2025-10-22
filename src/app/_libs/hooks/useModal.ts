'use client';
import { JSX, useCallback } from 'react';

import { useRecoilState } from 'recoil';

import { modalState } from '../../_atoms/atom';
import { variantType } from '@/app/_components/common/Button';

export type OpenModalType = {
  title: string;
  content: JSX.Element | string;
  isBtn?: boolean;
  btnName?: string;
  secondBtnName?: string;
  callback?: () => void;
  onReset?: () => void;
  renderCount?: number;
  className?: string;
  btnVariant?: variantType;
  secondBtnVariant?: variantType;
};

// 모달창 전체 상태관리
export const useModal = () => {
  const [modalDataState, setModalDataState] = useRecoilState(modalState);
  // 모달 닫기
  const closeModal = useCallback(
    () =>
      setModalDataState((prev) => {
        return { ...prev, isOpen: false };
      }),
    [setModalDataState]
  );

  // 모달 열기
  const openModal = useCallback(
    ({
      title,
      content,
      callback,
      onReset,
      isBtn,
      btnName,
      secondBtnName,
      btnVariant,
      secondBtnVariant,
      renderCount = 0,
      className = '',
    }: OpenModalType) =>
      setModalDataState({
        isOpen: true,
        isBtn: isBtn,
        title: title,
        content: content,
        callBack: callback,
        onReset: onReset,
        btnName: btnName,
        btnVariant: btnVariant,
        secondBtnVariant: secondBtnVariant,
        secondBtnName: secondBtnName,
        renderCount: renderCount,
        className: className,
      }),
    [setModalDataState]
  );

  return { modalDataState, closeModal, openModal };
};
