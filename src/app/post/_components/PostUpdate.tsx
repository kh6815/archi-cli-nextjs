'use client';

import React, { useEffect, useState } from 'react';
import { getCategoryList, updatePost } from '@/app/_api/postApi';
import { useMutation } from '@tanstack/react-query';
import { PostDto, UpdatePostReq } from '@/app/_api/dto/post';
import { AxiosError } from 'axios';
import 'react-quill/dist/quill.snow.css';

import { CategoryDto } from '@/app/_api/dto/admin';
import { AddFileReqDto } from '@/app/_api/dto/file';
import { postAddFile } from '@/app/_api/fileApi';
import CustomReactQuill from './CustomReactQuill';

interface Category {
  id: number;
  categoryName: string;
}

// Props 타입 정의
interface PostUpdateProps {
  postData: PostDto;
  close: (isSuccess: boolean) => void;
}

const PostUpdate: React.FC<PostUpdateProps> = ({ postData, close }) => {
  const [post] = useState(postData);

  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  // const [savaFileIdList, setSavaFileIdList] = useState<number[]>([]);
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [categorySelected, setCategorySelected] = useState<number>(1);

  // const [addFileList, setAddFileList] = useState<AddFileRes[]>([]);
  // const [deleteFileList, setDeleteFileList] = useState<AddFileRes[]>([]);

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategorySelected(Number(e.target.value));
  };

  const reverseRecursionCategory = (categoryList: CategoryDto[]) => {
    categoryList.forEach((category) => {
      setCategoryList((prevList) => [
        ...prevList,
        {
          id: category.id,
          categoryName: category.categoryName,
        },
      ]);

      if (category.categoryName === post.categoryName) {
        setCategorySelected(category.id);
      }

      if (category.subCategories.length > 0) {
        reverseRecursionCategory(category.subCategories);
      }
    });
  };

  const getCategoryListApi = async () => {
    const res = await getCategoryList();
    return res;
  };

  const { mutate: getCategoryListMutate } = useMutation({
    mutationFn: getCategoryListApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        const data = mutateData.data;

        reverseRecursionCategory(data.categoryList);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert('게시글 업로드 실패');
      } else {
        alert('서버 오류 발생');
      }
    },
  });

  // const patchCommentApi = async (updateCommentInfo: UpdateCommentReq) => {
  //   const res = await patchUpdateComment(updateCommentInfo);
  //   return res;
  // }

  // const { mutate: patchCommentMutate } = useMutation({
  //   mutationFn: patchCommentApi,
  //   onSuccess: (mutateData) => {
  //     if (mutateData.header.resultCode === 0) {
  //       close(true);
  //     } else {
  //       alert(mutateData.header.resultMessage);
  //     }
  //   },
  //   onError: (error: AxiosError) => {
  //     if (error.response?.status === 400) {
  //       alert("댓글 업데이트 실패");
  //     } else {
  //       alert("서버 오류 발생");
  //     }
  //   },
  // });

  const addFileApi = async (addFileApi: AddFileReqDto) => {
    const res = await postAddFile(addFileApi);
    return res;
  };

  const handleUpdate = async () => {
    if (title && content) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(content, 'text/html');
      const images = doc.querySelectorAll('img');
      const addFileIdList: number[] = [];
      const updateFileMap = new Map<number, string>();
      // const updateFileIdMap: Map<number, string> = new Map();
      const deleteFileIdList: number[] = [];

      const haveContentFileUrlList: string[] = [];

      // for(let i = 0; i < images.length; i++){
      //   const img = images[i];
      //   const src = img.getAttribute('src');

      //   if (src && src.startsWith('data:image/')) {
      //     const response = await fetch(src);
      //     const blob = await response.blob();
      //     const file = new File([blob], `image${i}.png`, { type: blob.type });

      //     // 새로운 파일 등록
      //     addFileList.push(file);
      //   } else if(src && src.startsWith('https:')){

      //     const findFile = post.fileList.find(((file) => {
      //       if(file.fileUrl === src){
      //         return file
      //       }
      //     }))

      //     if(findFile !== undefined){
      //       // 이미 있던거는 파일 이름을 수정
      //       updateFileIdMap.set(findFile.fileId, `image${i}.png`);
      //     }

      //     haveContentFileUrlList.push(src);
      //   }
      // }

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        const src = img.getAttribute('src');

        console.log('src = ' + src);
        if (src && src.startsWith('data:image/')) {
          console.log('data:image/ = ' + src);
          const response = await fetch(src);
          const blob = await response.blob();

          // 원래 파일 이름 가져오기 (이미지에 파일 이름을 넣어놓았다고 가정)
          const originalFileName = img.getAttribute('data-filename') || `image${i}.png`;
          const file = new File([blob], originalFileName, { type: blob.type });

          const fileReq: AddFileReqDto = { file };

          const res = await addFileApi(fileReq);
          if (res.header.resultCode === 0) {
            // 성공
            const fileRes = res.data;
            img.setAttribute('src', fileRes.fileUrl);
            addFileIdList.push(fileRes.fileId);
            // setSavaFileIdList(prevList => [...prevList, fileRes.fileId]);
          } else {
            // 실패
            alert('파일 등록 실패');
            return false;
          }
        } else if (src && src.startsWith('https:')) {
          console.log('https: = ' + src);
          // const findFile = post.fileList.find(((file) => {
          //   if(file.fileUrl === src){
          //     return file
          //   }
          // }))

          const findFile = post.fileList.find((file) => file.fileUrl === src);

          console.log('findFile = ' + findFile);

          if (findFile !== undefined) {
            // 이미 있던거는 파일 이름을 수정
            updateFileMap.set(findFile.fileId, `image${i}.png`);
          }

          haveContentFileUrlList.push(src);
        }
      }
      //삭제 리스트 찾기
      post.fileList.forEach((file) => {
        if (!haveContentFileUrlList.includes(file.fileUrl)) {
          deleteFileIdList.push(file.fileId);
        }
      });

      try {
        const updatedContent = doc.body.innerHTML;

        console.log('게시글 수정:', { title, content: updatedContent });

        console.log('updateFileMap = ' + updateFileMap);

        const updatePostReq: UpdatePostReq = {
          id: post.id,
          categoryId: categorySelected,
          title: title,
          content: updatedContent,
          addFileIdList: addFileIdList,
          updateFileMap: Object.fromEntries(updateFileMap),
          deleteFileIdList: deleteFileIdList,
        };

        await updatePost(updatePostReq);
        close(true);
        console.log('게시글 수정 요청 완료');
      } catch (error) {
        console.error('게시글 수정 요청 실패:', error);
      }
    }
  };

  const handleClose = () => {
    if (title && content) {
      if (window.confirm('해당 페이지를 벗어나겠습니까?')) {
        close(false);
      } else {
        return;
      }
    }
  };

  // useEffect(() => {
  //   getCategoryListMutate();
  // }, [])

  useEffect(() => {
    // Your effect logic here
    getCategoryListMutate();
  }, [getCategoryListMutate]);

  return (
    <div
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                bg-white p-5 rounded-lg shadow-md w-[90%] max-w-2xl max-h-[80vh] overflow-y-auto z-50"
    >
      <div className="flex flex-col p-5">
        {/* 버튼 래퍼 */}
        <div className="flex justify-between items-center mb-5">
          <button className="bg-red-500 text-white px-5 py-2.5 rounded text-base" onClick={handleClose}>
            닫기
          </button>
          <button
            className="bg-green-500 text-white px-5 py-2.5 rounded text-base disabled:bg-gray-400 disabled:cursor-not-allowed"
            onClick={handleUpdate}
            disabled={!title || !content}
          >
            게시글 수정
          </button>
        </div>

        {/* 카테고리 선택 */}
        <div className="flex items-center mb-5">
          <select
            onChange={handleSelect}
            value={categorySelected}
            className="px-3 py-2 border border-gray-300 rounded mr-5 text-base"
          >
            {categoryList.map((item) => (
              <option value={item.id} key={item.categoryName}>
                {item.categoryName}
              </option>
            ))}
          </select>
        </div>

        {/* 제목 입력 */}
        <div className="flex justify-between items-center mb-5">
          <input
            type="text"
            placeholder="게시글 제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 text-lg border border-gray-300 rounded"
          />
        </div>

        {/* 본문 */}
        <CustomReactQuill content={content} setContent={setContent} />
      </div>
    </div>
  );
};

export default PostUpdate;
