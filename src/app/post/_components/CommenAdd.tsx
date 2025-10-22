'use client';

import React, { useState } from 'react';
import { postAddComment } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { AddCommentReq } from '@/app/_api/dto/post';
import { AxiosError } from 'axios';
// import { SelectClickComment } from '../[id]/page';

// Props 타입 정의
interface CommentCreateProps {
  postId: number;
  // selectClickComment: SelectClickComment;
  selectClickComment: any;
  close: (isSuccess: boolean) => void;
}

const CommentAdd: React.FC<CommentCreateProps> = ({ postId, selectClickComment, close }) => {
  const [commentValue, setCommentValue] = useState<string>();

  const addCommentApi = async (addCommentReq: AddCommentReq) => {
    const res = await postAddComment(addCommentReq);
    return res;
  };

  const { mutate: addCommentMutate } = useMutation({
    mutationFn: addCommentApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        close(true);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('댓글 추가 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-lg w-[400px] z-50">
      <h2 className="text-lg font-bold mb-2">댓글 추가</h2>

      {selectClickComment.commentParentId !== 0 && (
        <div>
          <span className="text-blue-500 underline">@{selectClickComment.sendUserName}</span>님에게 답글쓰기
        </div>
      )}

      <textarea
        placeholder="댓글을 입력하세요"
        value={commentValue}
        onChange={(e) => setCommentValue(e.target.value)}
        className="w-full p-2 mb-2 border border-gray-300 rounded resize-y h-24 box-border"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={() => {
            if (commentValue !== undefined) {
              addCommentMutate({
                contentId: postId,
                parentId: selectClickComment.commentParentId,
                comment: commentValue,
                sendUserNickName: selectClickComment.sendUserName,
              });
            }
          }}
          className={`px-4 py-2 text-sm rounded text-white bg-blue-600 hover:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed`}
        >
          추가
        </button>
        <button
          onClick={() => close(false)}
          className="px-4 py-2 text-sm rounded text-white bg-gray-600 hover:bg-gray-700"
        >
          닫기
        </button>
      </div>
    </div>
  );
};

export default CommentAdd;
