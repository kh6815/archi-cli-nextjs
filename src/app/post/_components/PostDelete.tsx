'use client';

import React from 'react';
import { deletePost } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { DeletePostReq, PostDto } from '@/app/_api/dto/post';
import { AxiosError } from 'axios';

// Props 타입 정의
interface PostDeleteProps {
  post: PostDto;
  close: (isSuccess: boolean) => void;
}

const PostDelete: React.FC<PostDeleteProps> = ({ post, close }) => {
  const deletePostApi = async (deletePostReq: DeletePostReq) => {
    const res = await deletePost(deletePostReq);
    return res;
  };

  const { mutate: deletePostMutate } = useMutation({
    mutationFn: deletePostApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        close(true);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('게시글 삭제 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  return (
    <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white p-5 rounded-lg shadow-md w-[400px] z-50">
      <h2 className="m-0 text-lg font-bold mb-2.5">게시글 삭제</h2>
      <div className="m-0 text-base mb-5">해당 게시글을 삭제하시겠습니까?</div>
      <div className="flex justify-end gap-2.5">
        <button
          onClick={() => deletePostMutate({ ids: [post.id] })}
          className="px-4 py-2 rounded text-white bg-blue-600 hover:bg-blue-800 transition-colors"
        >
          삭제
        </button>
        <button
          onClick={() => close(false)}
          className="px-4 py-2 rounded text-white bg-gray-600 hover:bg-gray-700 transition-colors"
        >
          닫기
        </button>
      </div>
    </div>
  );
};

export default PostDelete;
