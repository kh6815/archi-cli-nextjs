'use client';
import { useEffect, useRef } from 'react';

import { useRecoilValue } from 'recoil';
import Button from './Button';
import classNames from 'classnames';
import { isLoadingState } from '@/app/_atoms/atom';
import { useAlert } from '@/app/_libs/hooks/useAlert';
import { useModal } from '@/app/_libs/hooks/useModal';
import { Icon } from '@/app/_component/common/Icon';
import Loader from '@/app/_component/common/Loader';

export const Modal = () => {
  const isLoading = useRecoilValue(isLoadingState);
  const { alertDataState } = useAlert();
  const { isOpen: isAlertOpen } = alertDataState;
  const { modalDataState, closeModal } = useModal();
  const {
    isOpen,
    isBtn,
    title,
    content,
    callBack,
    onReset,
    btnName,
    className,
    secondBtnName,
    btnVariant,
    secondBtnVariant,
  } = modalDataState;

  const nowRef = useRef<any>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (isOpen) {
      html.style.overflowY = 'hidden';
    } else {
      html.style.overflowY = 'auto';
    }
    return () => {
      html.style.overflowY = 'auto';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (!isAlertOpen && isOpen && e.key === 'Escape') {
        closeModal();
        onReset && onReset();
      }
    };

    const clickOutside = (evt: MouseEvent) => {
      if (!isAlertOpen && nowRef.current && !nowRef.current.contains(evt.target as Node)) {
        closeModal();
        onReset && onReset();
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', clickOutside);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', clickOutside);
    };
  }, [isOpen, closeModal, onReset, isAlertOpen]);

  return (
    <>
      {isOpen && (
        <>
          <div className="z-30 fixed top-0 left-0 w-full h-full bg-black-primary/[0.3]"></div>
          <div className="flex items-center max-w-[90%] sm:max-w-[360px] justify-center fixed top-[53px] sm:top-[80px] left-1/2 transform -translate-x-1/2 w-full sm:h-[calc(100vh-80px)] h-[calc(100vh-53px)] z-50">
            <div
              className={classNames(
                'flex flex-col !z-50 sm:min-w-[500px] w-[90vw] max-w-[360px] bg-white p-5 pb-[24px] !max-h-[90%] overflow-y-auto rounded-[10px]',
                className
              )}
              ref={nowRef}
            >
              <div className="flex flex-col items-end">
                <Icon
                  title="close"
                  onClick={() => {
                    closeModal();
                    onReset && onReset();
                  }}
                />
                <span className={TextCommonConfig}>{title}</span>
              </div>
              {isLoading && <Loader size={15} color="text-gray-600" classNames='backdrop-blur-sm bg-black/30' isGenerateCertifiAndSendMail/>}
              {/* 리렌더링을 위한 키프롭 제공 */}

              {typeof content === 'string' ? <div dangerouslySetInnerHTML={{ __html: content }} /> : <>{content}</>}

              <div className="flex items-center justify-center gap-5 mt-7">
                <Button
                  label={btnName ? btnName : '확인'}
                  variant={btnVariant ? btnVariant : 'primaryFill'}
                  size="full"
                  onClick={callBack}
                />
                {isBtn && (
                  <Button
                    label={secondBtnName ? secondBtnName : '취소'}
                    variant={secondBtnVariant ? secondBtnVariant : 'defaultOutline'}
                    className=""
                    size="full"
                    onClick={() => {
                      closeModal();
                      onReset && onReset();
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

const TextCommonConfig = 'w-full text-[17px] leading-9 font-bold text-center';
