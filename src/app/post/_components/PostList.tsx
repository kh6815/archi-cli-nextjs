'use client';

import React, { useState, useEffect } from 'react';
import Pagination from '@/app/_components/Pagination';
import { useRecoilState } from 'recoil';
import { userAtom } from '@/app/_atoms/user';
import { ROLETPYE } from '@/app/_api/dto/auth';
import { GetNoticeList, GetPostList } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { GetPostReqDto, NoticeListDto, PostListDto } from '@/app/_api/dto/post';
import Link from 'next/link';

const PostList: React.FC<{ categoryId: number }> = ({ categoryId }) => {
  const pageSize = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [paginatedPosts, setPaginatedPosts] = useState<PostListDto[]>([]);
  const [noticeList, setNoticeList] = useState<NoticeListDto[]>([]);
  const [userState, setUserState] = useRecoilState(userAtom);

  const getNoticeListApi = async () => {
    const res = await GetNoticeList();
    return res;
  };

  const { mutate: getNoticeListMutate } = useMutation({
    mutationFn: getNoticeListApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        const data = mutateData.data;

        setNoticeList(data);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('공지사항 조회 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  const getPostListApi = async (getPostReqDto: GetPostReqDto) => {
    const res = await GetPostList(getPostReqDto);
    return res;
  };

  const { mutate: getPostListMutate } = useMutation({
    mutationFn: getPostListApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        const data = mutateData.data;

        setPaginatedPosts(data.content);
        setTotalPages(data.totalPages);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('게시글 조회 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  useEffect(() => {
    if (categoryId === 0) {
      getNoticeListMutate();
    }

    getPostListMutate({
      categoryId: categoryId,
      page: currentPage - 1,
      size: pageSize,
    });
  }, [categoryId]);

  useEffect(() => {
    getPostListMutate({
      categoryId: categoryId,
      page: currentPage - 1,
      size: pageSize,
    });
  }, [currentPage]);

  // useEffect(() => {
  //   const indexOfLastPost = currentPage * postsPerPage;
  //   const indexOfFirstPost = indexOfLastPost - postsPerPage;
  //   setPaginatedPosts(posts.slice(indexOfFirstPost, indexOfLastPost));
  // }, [currentPage, posts, postsPerPage]);

  // const totalPages = Math.ceil(posts.length / postsPerPage);

  return (
    <section className="relative p-5">
      {userState.id !== null && (
        <div className="flex justify-end mb-5">
          {userState.role === ROLETPYE.ADMIN && (
            <Link href="/notice/create">
              <div className="mr-2.5 px-5 py-2.5 bg-red-500 text-white rounded cursor-pointer">공지사항 등록</div>
            </Link>
          )}
          <Link href="/post/create">
            <div className="px-5 py-2.5 bg-green-500 text-white rounded cursor-pointer">게시글 등록</div>
          </Link>
        </div>
      )}

      <ul className="list-none p-0">
        {categoryId === 0 &&
          noticeList.map((notice) => (
            <li key={notice.id} className="flex gap-2.5 p-2.5 border-b border-gray-300 bg-yellow-300">
              <Link href={`/notice/${notice.id}`} className="flex items-center w-full text-gray-800 no-underline">
                {!notice.imgUrl && <div className="w-20 h-20 bg-gray-300 flex-shrink-0" />}
                {notice.imgUrl && (
                  <img src={notice.imgUrl} alt={notice.title} className="w-20 h-20 object-cover flex-shrink-0" />
                )}
                <div className="flex-grow">{notice.title}</div>
              </Link>
            </li>
          ))}

        {paginatedPosts.map((post) => (
          <li key={post.id} className="flex gap-2.5 p-2.5 border-b border-gray-300">
            <Link href={`/post/${post.id}`} className="flex items-center w-full text-gray-800 no-underline">
              {!post.imgUrl && <div className="w-20 h-20 bg-gray-300 flex-shrink-0" />}
              {post.imgUrl && (
                <img src={post.imgUrl} alt={post.title} className="w-20 h-20 object-cover flex-shrink-0" />
              )}
              <div className="flex-grow">{post.title}</div>
            </Link>
          </li>
        ))}
      </ul>

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={(page) => setCurrentPage(page)} />
    </section>
  );
};

export default PostList;
