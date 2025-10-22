// 'use client';

// import React, { useEffect, useState } from 'react';
// import 'react-quill/dist/quill.snow.css';
// // import { ImageResize } from 'quill-image-resize-module-ts';
// import { useMutation } from '@tanstack/react-query';
// import { AxiosError } from 'axios';
// // import { createBrowserHistory } from 'history';
// import { AddFileReqDto } from '@/app/_api/dto/file';
// import { AddPostReqDto } from '@/app/_api/dto/post';
// import { postAddFile } from '@/app/_api/fileApi';
// import { postAddPost } from '@/app/_api/postApi';
// import { getCategoryList } from '@/app/_api/postApi';
// import { CategoryDto } from '@/app/_api/dto/admin';
// import CustomReactQuill from '@/app/post/_components/CustomReactQuill';
// import { useRouter } from 'next/navigation';

// interface Category {
//   id: number;
//   categoryName: string;
// }

// const PostCreationPage = () => {
//   const router = useRouter();

//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');
//   // const [savaFileIdList, setSavaFileIdList] = useState<number[]>([]);
//   const [categoryList, setCategoryList] = useState<Category[]>([]);

//   const [categorySelected, setCategorySelected] = useState<number>(1);

//   const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     console.log(e.target.value);
//     setCategorySelected(Number(e.target.value));
//   };

//   const reverseRecursionCategory = (categoryList: CategoryDto[]) => {
//     categoryList.forEach((category) => {
//       setCategoryList((prevList) => [
//         ...prevList,
//         {
//           id: category.id,
//           categoryName: category.categoryName,
//         },
//       ]);

//       if (category.subCategories.length > 0) {
//         reverseRecursionCategory(category.subCategories);
//       }
//     });
//   };

//   const getCategoryListApi = async () => {
//     const res = await getCategoryList();
//     return res;
//   };

//   const { mutate: getCategoryListMutate } = useMutation({
//     mutationFn: getCategoryListApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         reverseRecursionCategory(data.categoryList);
//         setCategorySelected(data.categoryList[0].id);
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 업로드 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const addFileApi = async (addFileApi: AddFileReqDto) => {
//     const res = await postAddFile(addFileApi);
//     return res;
//   };

//   //   const { mutate: addFileMutate } = useMutation(
//   //   {
//   //     mutationFn: addFileApi,
//   //     onSuccess: mutateData => {
//   //       if (mutateData.header.resultCode === 0) {
//   //         const data = mutateData.data;

//   //         // 성공 시 fileId를 리스트에 추가
//   //         // setSavaFileIdList(prevList => [...prevList, data.fileId]);
//   //       } else {
//   //         alert(mutateData.header.resultMessage);
//   //       }
//   //     },
//   //     onError: (error: AxiosError) => {
//   //         if (error.response?.status === 400) {
//   //             alert("파일 업로드 실패");
//   //           } else {
//   //             alert("서버 오류 발생");
//   //           }
//   //     },
//   //   },
//   //   );

//   const addPostApi = async (addPostApi: AddPostReqDto) => {
//     const res = await postAddPost(addPostApi);
//     return res;
//   };

//   const { mutate: addPostMutate } = useMutation({
//     mutationFn: addPostApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         // const data = mutateData.data;

//         router.push('/');
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 업로드 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   // const uploadImage = async (images: NodeListOf<HTMLImageElement>) => {
//   //       for(let i = 0; i < images.length; i++){
//   //           const img = images[i];
//   //           const src = img.getAttribute('src');
//   //           if (src && src.startsWith('data:image/')) {
//   //               const response = await fetch(src);
//   //               const blob = await response.blob();
//   //               const file = new File([blob], `image${i}.png`, { type: blob.type });

//   //               const fileReq: AddFileReqDto = { file };

//   //               const res = await addFileApi(fileReq);
//   //               if(res.header.resultCode === 0){
//   //                   // 성공
//   //                   const fileRes = res.data;
//   //                   img.setAttribute('src', fileRes.fileUrl);
//   //                   setSavaFileIdList(prevList => [...prevList, fileRes.fileId]);
//   //               } else {
//   //                   // 실패
//   //                   alert("파일 등록 실패");
//   //                   return false;
//   //               }
//   //           }
//   //       }
//   //       return true;
//   //   }

//   const handleSave = async () => {
//     if (title && content) {
//       const parser = new DOMParser();
//       const doc = parser.parseFromString(content, 'text/html');
//       const images = doc.querySelectorAll('img');
//       const savaFileIdList: number[] = [];

//       // const isUploadFile = uploadImage(images);

//       for (let i = 0; i < images.length; i++) {
//         const img = images[i];
//         const src = img.getAttribute('src');
//         if (src && src.startsWith('data:image/')) {
//           const response = await fetch(src);
//           const blob = await response.blob();

//           // 원래 파일 이름 가져오기 (이미지에 파일 이름을 넣어놓았다고 가정)
//           const originalFileName = img.getAttribute('data-filename') || `image${i}.png`;
//           const file = new File([blob], originalFileName, { type: blob.type });

//           const fileReq: AddFileReqDto = { file };

//           const res = await addFileApi(fileReq);
//           if (res.header.resultCode === 0) {
//             // 성공
//             const fileRes = res.data;
//             img.setAttribute('src', fileRes.fileUrl);
//             savaFileIdList.push(fileRes.fileId);
//             // setSavaFileIdList(prevList => [...prevList, fileRes.fileId]);
//           } else {
//             // 실패
//             alert('파일 등록 실패');
//             return false;
//           }
//         }
//       }

//       try {
//         // const fileIds = await Promise.all(uploadImagePromises as Promise<number>[]);
//         // console.log("fileIds = " + fileIds);

//         // Ensure `savaFileIdList` is updated correctly
//         // setSavaFileIdList(prevList => [...prevList, ...fileIds]);

//         const updatedContent = doc.body.innerHTML;

//         console.log('게시글 저장:', { title, content: updatedContent });

//         const addPostReq: AddPostReqDto = {
//           categoryId: categorySelected,
//           title: title,
//           content: updatedContent,
//           imgFileIdList: savaFileIdList,
//         };

//         await addPostMutate(addPostReq);
//         console.log('게시글 저장 요청 완료');
//       } catch (error) {
//         console.error('이미지 업로드 실패:', error);
//       }
//     }
//   };

//   const handleClose = () => {
//     if (title && content) {
//       if (window.confirm('해당 페이지를 벗어나겠습니까?')) {
//         router.push('/');
//       } else {
//         return;
//       }
//     } else {
//       router.push('/');
//     }
//   };

//   // useEffect(() => {
//   //   getCategoryListMutate();
//   // }, [])
//   useEffect(() => {
//     // Your effect logic here
//     getCategoryListMutate();
//   }, [getCategoryListMutate]);

//   useEffect(() => {
//     if (categoryList.length > 0) {
//       setCategorySelected(categoryList[0].id);
//     }
//   }, [categoryList]);

//   return (
//     <div className="flex flex-col p-5">
//       {/* 버튼 */}
//       <div className="flex justify-between items-center mb-5">
//         <button className="bg-red-500 text-white border-none px-5 py-2.5 rounded-md text-base" onClick={handleClose}>
//           닫기
//         </button>
//         <button
//           className={`bg-green-500 text-white border-none px-5 py-2.5 rounded-md text-base ${
//             !title || !content ? 'bg-gray-400 cursor-not-allowed' : ''
//           }`}
//           onClick={handleSave}
//           disabled={!title || !content}
//         >
//           게시글 저장
//         </button>
//       </div>

//       {/* 카테고리 선택 */}
//       <div className="flex items-center mb-5 gap-5">
//         <select
//           onChange={handleSelect}
//           value={categorySelected}
//           className="px-3 py-2 text-base border border-gray-300 rounded-md"
//         >
//           {categoryList.map((item) => (
//             <option value={item.id} key={item.categoryName}>
//               {item.categoryName}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* 제목 입력 */}
//       <div className="flex justify-between items-center mb-5">
//         <input
//           type="text"
//           placeholder="게시글 제목"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full px-3 py-2 text-lg border border-gray-300 rounded-md"
//         />
//       </div>

//       {/* 내용 입력 (CustomReactQuill 사용) */}
//       <CustomReactQuill content={content} setContent={setContent} />
//     </div>
//   );
// };

// export default PostCreationPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
