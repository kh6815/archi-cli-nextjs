'use client';
import { JSX } from 'react';

export interface IAlert {
  isOpen: boolean;
  content: JSX.Element | string;
  title?: string;
  isCancelBtn?: boolean;
  onConfirm?: () => void;
}
