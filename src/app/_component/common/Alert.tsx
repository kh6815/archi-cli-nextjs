'use client';

import { useEffect, useRef } from 'react';
import { useRecoilValue } from 'recoil';
import { isLoadingState } from '@/app/_atoms/atom';
import { useAlert } from '@/app/_libs/hooks/useAlert';
import Button from '@/app/_component/common/Button';
import classNames from 'classnames';
import Loader from '@/app/_component/common/Loader';

export const Alert = () => {
  const isLoading = useRecoilValue(isLoadingState);
  const { alertDataState, closeAlert } = useAlert();
  const { isOpen, isCancel, content, callBack, cancelBtnLabel, confirmBtnLabel, className, boxClassName } =
    alertDataState;

  const nowRef = useRef<HTMLDivElement | null>(null);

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
      if (isOpen && e.key === 'Escape') {
        isCancel ? closeAlert : callBack;
      }
    };

    const clickOutside = (evt: MouseEvent) => {
      if (nowRef.current && !nowRef.current.contains(evt.target as Node)) {
        isCancel ? closeAlert : callBack;
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('mousedown', clickOutside);

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('mousedown', clickOutside);
    };
  }, [callBack, isCancel, isOpen, closeAlert]);

  return (
    <>
      {isOpen && (
        <>
          <div className={BackgroundConfig}></div>
          <div className={ContainerConfig}>
            <div className={classNames(BoxConfig, boxClassName)} ref={nowRef}>
              {isLoading && <Loader size={15} color="text-gray-600" classNames='backdrop-blur-sm bg-black/30' isGenerateCertifiAndSendMail/>}
              <div className={TextConfig}>{content}</div>
              <div className={classNames(ButtonContainerConfig, className)}>
                <Button
                  label={confirmBtnLabel ? confirmBtnLabel : '확인'}
                  variant={isCancel ? 'primaryOutline' : 'primaryFill'}
                  size={isCancel ? 'lg' : 'full'}
                  autoFocus={true}
                  onClick={callBack}
                  disabled={isLoading}
                />
                {isCancel && (
                  <Button
                    label={cancelBtnLabel ? cancelBtnLabel : '취소'}
                    variant="primaryFill"
                    size="lg"
                    onClick={closeAlert}
                    disabled={isLoading}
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

const BackgroundConfig = 'z-[100] fixed top-0 left-0 w-full h-full bg-black-primary/[0.3]';
const ContainerConfig =
  'flex items-center justify-center z-[101] fixed top-[53px] sm:top-[80px] left-0 w-full sm:h-[calc(100vh-80px)] h-[calc(100vh-53px)]';
const BoxConfig =
  'flex flex-col z-[52] sm:max-w-[334px] sm:w-[334px] h-max bg-white px-5 py-[24px] gap-[28px] items-center relative rounded-[10px]';
const TextConfig = 'text-center whitespace-pre-line break-keep';
const ButtonContainerConfig = 'flex gap-5 justify-center w-full';
