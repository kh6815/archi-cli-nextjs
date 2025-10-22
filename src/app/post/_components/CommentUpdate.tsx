'use client';

import React, { useState } from 'react';
import { patchUpdateComment } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { PostCommentListDto, UpdateCommentReq } from '@/app/_api/dto/post';
import { AxiosError } from 'axios';

// Props 타입 정의
interface CommentUpdateProps {
  comment: PostCommentListDto;
  close: (isSuccess: boolean) => void;
}

const CommentUpdate: React.FC<CommentUpdateProps> = ({ comment, close }) => {
  const [commentValue, setCommentValue] = useState<string>(comment.comment);

  const patchCommentApi = async (updateCommentInfo: UpdateCommentReq) => {
    const res = await patchUpdateComment(updateCommentInfo);
    return res;
  };

  const { mutate: patchCommentMutate } = useMutation({
    mutationFn: patchCommentApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        close(true);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('댓글 업데이트 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-md w-96 z-50">
      <h2 className="m-0 text-lg font-bold mb-2">댓글 수정</h2>
      <textarea
        placeholder="댓글을 입력하세요"
        value={commentValue}
        onChange={(e) => setCommentValue(e.target.value)}
        className="w-full p-2.5 mb-2 border border-gray-300 rounded resize-y h-24 box-border"
      />
      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={() => {
            patchCommentMutate({
              commentId: comment.id,
              comment: commentValue,
            });
          }}
          className="px-4 py-2 rounded text-white bg-blue-600 hover:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
        >
          수정
        </button>
        <button
          onClick={() => close(false)}
          className="px-4 py-2 rounded text-white bg-gray-500 hover:bg-gray-700 text-sm"
        >
          닫기
        </button>
      </div>
    </div>
  );
};

export default CommentUpdate;
