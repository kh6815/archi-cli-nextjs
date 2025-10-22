// 'use client';

// import React, { useEffect, useState } from 'react';
// import { GetNotice } from '@/app/_api/postApi';
// import { useMutation } from '@tanstack/react-query';
// import { NoticeDto } from '@/app/_api/dto/post';
// import { AxiosError } from 'axios';
// import {
//   Folder as FolderIcon,
//   Delete as DeleteIcon,
//   Edit as EditIcon,
//   ExpandLess,
//   ExpandMore,
//   Add as AddIcon,
// } from '@mui/icons-material';
// import PersonIcon from '@mui/icons-material/Person';
// import { useRecoilState } from 'recoil';
// import { userAtom } from '@/app/_atoms/user';
// import Modal from '@/app/_components/Modal';
// import NoticeDelete from '../_components/NoticeDelete';
// import NoticeUpdate from '../_components/NoticeUpdate';
// import { usePathname, useRouter } from 'next/navigation';

// const NoticePage: React.FC = () => {
//   const [notice, setNotice] = useState<NoticeDto>();
//   const pathName = usePathname();
//   const router = useRouter();
//   const [userState, setUserState] = useRecoilState(userAtom);

//   const [isUpdateNoticeModalOpen, setIsUpdateNoticeModalOpen] = useState(false);
//   const closeUpdateNoticeModal = () => setIsUpdateNoticeModalOpen(false);

//   const [isDeleteNoticeModalOpen, setIsDeleteNoticeModalOpen] = useState(false);
//   const closeDeleteNoticeModal = () => setIsDeleteNoticeModalOpen(false);

//   const getNoticeApi = async (noticeId: number) => {
//     const res = await GetNotice(noticeId);
//     return res;
//   };

//   const { mutate: getNoticeMutate } = useMutation({
//     mutationFn: getNoticeApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         setNotice(data);
//       } else if (mutateData.header.resultCode === 2001) {
//         alert('삭제되었거나, 존재하지 않는 공지사항입니다.');
//         router.push('/');
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 조회 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const handleUpdatenotice = () => {
//     setIsUpdateNoticeModalOpen(true);
//   };

//   const handleDeletenotice = () => {
//     setIsDeleteNoticeModalOpen(true);
//   };

//   useEffect(() => {
//     if (pathName.includes('/notice')) {
//       const noticeIdStr = pathName.split('/notice/')[1];
//       getNoticeMutate(Number(noticeIdStr));
//     }
//   }, [pathName]);

//   return (
//     <>
//       {notice && (
//         <div className="flex flex-col items-center justify-start p-10 px-5 min-h-screen bg-gray-100">
//           <div className="bg-white border border-gray-200 rounded-xl shadow-md w-full max-w-4xl p-8 my-8">
//             {/* 공지 작성자 정보 */}
//             <div className="flex items-center justify-between mb-6 text-gray-500">
//               <div className="flex items-center">
//                 {!notice.noticeAuthorImgUrl ? (
//                   <div className="w-6 h-6 rounded-lg flex items-center justify-center">
//                     <PersonIcon />
//                   </div>
//                 ) : (
//                   <div className="w-6 h-6 rounded-lg overflow-hidden">
//                     <img src={notice.noticeAuthorImgUrl} alt="author" className="w-full h-auto block" />
//                   </div>
//                 )}
//                 <div className="ml-1 text-sm">{notice.noticeAuthorNickName}</div>
//               </div>
//               <div className="text-xs">{notice.updatedAt}</div>
//             </div>

//             {/* 공지 메뉴 (수정, 삭제) */}
//             <div className="flex items-center justify-end mb-6 text-gray-500 gap-2">
//               {notice.isAvailableUpdate && (
//                 <>
//                   <span className="cursor-pointer" onClick={handleUpdatenotice}>
//                     <EditIcon />
//                   </span>
//                   <span className="cursor-pointer" onClick={handleDeletenotice}>
//                     <DeleteIcon />
//                   </span>
//                 </>
//               )}
//             </div>

//             {/* 제목 */}
//             <h1 className="text-3xl font-bold mb-6 text-gray-800">{notice.title}</h1>

//             {/* 내용 */}
//             <div
//               className="text-lg leading-relaxed mb-10 text-gray-700"
//               dangerouslySetInnerHTML={{ __html: notice.content }}
//             ></div>
//           </div>

//           {/* 공지 수정 모달 */}
//           <Modal isOpen={isUpdateNoticeModalOpen} onClose={closeUpdateNoticeModal}>
//             <NoticeUpdate
//               noticeData={notice}
//               close={(isSuccess: boolean) => {
//                 if (isSuccess) {
//                   alert('공지사항이 수정되었습니다.');
//                   getNoticeMutate(notice.id);
//                 }
//                 closeUpdateNoticeModal();
//               }}
//             />
//           </Modal>

//           {/* 공지 삭제 모달 */}
//           <Modal isOpen={isDeleteNoticeModalOpen} onClose={closeDeleteNoticeModal}>
//             <NoticeDelete
//               notice={notice}
//               close={(isSuccess: boolean) => {
//                 if (isSuccess) {
//                   alert('게시글이 삭제되었습니다.');
//                   router.push('/');
//                 }
//                 closeDeleteNoticeModal();
//               }}
//             />
//           </Modal>
//         </div>
//       )}
//     </>
//   );
// };

// export default NoticePage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
