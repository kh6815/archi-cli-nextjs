import { variantType } from '@/app/_components/common/Button';
import { JSX } from 'react';
import { atom } from 'recoil';
// import { recoilPersist } from 'recoil-persist';

// const sessionStorage = typeof window !== 'undefined' ? window.sessionStorage : undefined;

// const { persistAtom } = recoilPersist({
//   key: 'recoil-persist-atom',
//   storage: sessionStorage,
// });

type alertType = {
  isOpen: boolean;
  content: JSX.Element | string;
  isCancel?: boolean;
  callBack?: () => void;
  cancelBtnLabel?: string;
  confirmBtnLabel?: string;
  className?: string;
  boxClassName?: string;
};

export const alertState = atom<alertType>({
  key: 'alertState',
  default: {
    isOpen: false,
    isCancel: false,
    content: '',
    cancelBtnLabel: '',
    confirmBtnLabel: '',
    className: '',
    boxClassName: '',
  },
});

type modalType = {
  isOpen: boolean;
  title: string;
  content: JSX.Element | string;
  isBtn?: boolean;
  btnName?: string;
  secondBtnName?: string;
  btnVariant?: variantType;
  secondBtnVariant?: variantType;
  callBack?: () => void;
  onReset?: () => void;
  renderCount: number;
  className?: string;
};

export const modalState = atom<modalType>({
  key: 'modalState',
  default: {
    isOpen: false,
    isBtn: false,
    title: '',
    content: '',
    btnName: '확인',
    renderCount: 0,
    className: '',
  },
});

export const isLoadingState = atom<boolean>({
  key: 'isLoadingState',
  default: false,
});

