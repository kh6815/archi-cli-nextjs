'use client';
import { JSX } from 'react';

export interface IModal {
  isOpen: boolean;
  content: JSX.Element | string;
  title?: string;
  isBtn?: boolean;
  confirmBtnName?: string;
  onConfirm?: () => void;
  onReset?: () => void;
  renderCount: number;
}
