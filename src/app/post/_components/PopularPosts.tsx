'use client';

import { useMutation } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { PopularPostDto } from '@/app/_api/dto/post';
import { GetPopularPostList } from '@/app/_api/postApi';
import { AxiosError } from 'axios';
import Link from 'next/link';

const PopularPosts: React.FC = ({}) => {
  const [popularPostList, setPopularPostList] = useState<PopularPostDto[]>([]);

  const getPopularPostListApi = async () => {
    const res = await GetPopularPostList();
    return res;
  };

  const { mutate: getPopularPostListMutate } = useMutation({
    mutationFn: getPopularPostListApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        const data = mutateData.data;

        setPopularPostList(data);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('인기 게시글 조회 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  useEffect(() => {
    getPopularPostListMutate();
  }, []);

  return (
    <section className="relative p-5">
      <h3 className="absolute top-0 left-0 m-0">인기 게시물</h3>

      <div className="flex gap-2.5 mt-10 overflow-x-auto pb-2.5">
        {popularPostList.map((post) => (
          <div key={post.id} className="min-w-[200px] bg-gray-100 p-2.5 rounded text-center flex flex-col items-center">
            <Link
              href={`/post/${post.id}`}
              className="flex flex-col items-center justify-center w-full text-gray-800 no-underline"
            >
              {post.imgUrl !== '' && (
                <img
                  src={post.imgUrl}
                  alt={post.title}
                  className="w-24 h-24 object-cover mb-2.5 flex flex-col items-center"
                />
              )}
              <span className="block w-full overflow-hidden text-ellipsis whitespace-nowrap max-w-[180px]">
                {post.title}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PopularPosts;
