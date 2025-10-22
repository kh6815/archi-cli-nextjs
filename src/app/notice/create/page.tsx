// 'use client';

// import { useState } from 'react';
// import 'react-quill/dist/quill.snow.css';
// import { useMutation } from '@tanstack/react-query';
// import { AxiosError } from 'axios';
// // import { createBrowserHistory } from 'history';
// import { AddFileReqDto } from '@/app/_api/dto/file';
// import { postAddFile } from '@/app/_api/fileApi';
// import { postAddNotice } from '@/app/_api/adminApi';
// import { AddNoticeReq } from '@/app/_api/dto/admin';
// import CustomReactQuill from '../../post/_components/CustomReactQuill';
// import { useRouter } from 'next/navigation';

// const NoticeCreationPage = () => {
//   const router = useRouter();
//   const [title, setTitle] = useState('');
//   const [content, setContent] = useState('');

//   const addFileApi = async (addFileApi: AddFileReqDto) => {
//     const res = await postAddFile(addFileApi);
//     return res;
//   };

//   const addNoticeApi = async (addNoticeReq: AddNoticeReq) => {
//     const res = await postAddNotice(addNoticeReq);
//     return res;
//   };

//   const { mutate: addNoticeMutate } = useMutation({
//     mutationFn: addNoticeApi,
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

//   const handleSave = async () => {
//     if (title && content) {
//       const parser = new DOMParser();
//       const doc = parser.parseFromString(content, 'text/html');
//       const images = doc.querySelectorAll('img');
//       const savaFileIdList: number[] = [];

//       //   const isUploadFile = uploadImage(images);

//       for (let i = 0; i < images.length; i++) {
//         const img = images[i];
//         const src = img.getAttribute('src');
//         if (src && src.startsWith('data:image/')) {
//           const response = await fetch(src);
//           const blob = await response.blob();
//           const file = new File([blob], `image${i}.png`, { type: blob.type });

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
//         const updatedContent = doc.body.innerHTML;

//         console.log('공지사항 저장:', { title, content: updatedContent });

//         const addPostReq: AddNoticeReq = {
//           title: title,
//           content: updatedContent,
//           imgFileIdList: savaFileIdList,
//         };

//         await addNoticeMutate(addPostReq);
//         console.log('공지사항 저장 요청 완료');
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

//   return (
//     <div className="flex flex-col p-5">
//       {/* 버튼 래퍼 */}
//       <div className="flex justify-between items-center mb-5">
//         <button className="bg-red-500 text-white px-5 py-2.5 rounded text-base" onClick={handleClose}>
//           닫기
//         </button>
//         <button
//           className="bg-green-500 text-white px-5 py-2.5 rounded text-base disabled:bg-gray-400 disabled:cursor-not-allowed"
//           onClick={handleSave}
//           disabled={!title || !content}
//         >
//           공지사항 저장
//         </button>
//       </div>

//       {/* 제목 입력 */}
//       <div className="flex justify-between items-center mb-5">
//         <input
//           type="text"
//           placeholder="공지사항 제목"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           className="w-full px-3 py-2 text-lg border border-gray-300 rounded"
//         />
//       </div>

//       {/* 내용 */}
//       <CustomReactQuill content={content} setContent={setContent} />
//     </div>
//   );
// };

// export default NoticeCreationPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
