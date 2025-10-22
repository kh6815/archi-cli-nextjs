'use client';

import React from 'react';
import { deleteNotice } from '@/app/_api/adminApi';
import { useMutation } from '@tanstack/react-query';
import { NoticeDto } from '@/app/_api/dto/post';
import { AxiosError } from 'axios';
import { DeleteNoticeReq } from '@/app/_api/dto/admin';
// Props 타입 정의
interface NoticeDeleteProps {
  notice: NoticeDto;
  close: (isSuccess: boolean) => void;
}

const NoticeDelete: React.FC<NoticeDeleteProps> = ({ notice, close }) => {
  const deleteNoticeApi = async (deleteNoticeReq: DeleteNoticeReq) => {
    const res = await deleteNotice(deleteNoticeReq);
    return res;
  };

  const { mutate: deleteNoticeMutate } = useMutation({
    mutationFn: deleteNoticeApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        close(true);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('공지사항 삭제 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  return (
    <div
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                bg-white p-5 rounded-lg shadow-md w-96 z-50"
    >
      <h2 className="text-lg font-bold mb-2">공지사항 삭제</h2>
      <div className="text-base mb-5">해당 공지사항을 삭제하시겠습니까?</div>
      <div className="flex justify-end gap-2">
        <button
          onClick={() => deleteNoticeMutate({ ids: [notice.id] })}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          삭제
        </button>
        <button onClick={() => close(false)} className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700">
          닫기
        </button>
      </div>
    </div>
  );
};

export default NoticeDelete;
