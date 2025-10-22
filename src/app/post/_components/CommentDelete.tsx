'use client';

import React from 'react';
import { deleteComment } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { DeleteCommentReq, PostCommentListDto } from '@/app/_api//dto/post';
import { AxiosError } from 'axios';

// Props 타입 정의
interface CommentDeleteProps {
  comment: PostCommentListDto;
  close: (isSuccess: boolean) => void;
}

const CommentDelete: React.FC<CommentDeleteProps> = ({ comment, close }) => {
  const deleteCommentApi = async (deleteCommentReq: DeleteCommentReq) => {
    const res = await deleteComment(deleteCommentReq);
    return res;
  };

  const { mutate: deleteCommentMutate } = useMutation({
    mutationFn: deleteCommentApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        close(true);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('댓글 삭제 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-md w-96 z-50">
      <h2 className="m-0 text-lg font-bold mb-2">댓글 삭제</h2>
      <div className="py-2 border-b border-gray-300 text-base">{comment.comment}</div>
      <div className="flex justify-end gap-2 mt-5">
        <button
          onClick={() =>
            deleteCommentMutate({
              ids: [comment.id],
            })
          }
          className="px-4 py-2 rounded text-white bg-blue-600 hover:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed text-sm"
        >
          삭제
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

export default CommentDelete;
