// 'use client';

// import React, { useEffect, useState } from 'react';
// import { GetCommentList, GetPost, postUpdateCommentLike, postUpdateContentLike } from '@/app/_api/postApi';
// import { useMutation } from '@tanstack/react-query';
// import { PostCommentListDto, PostDto, UpdateCommentLikeReq, UpdateContentLikeReq } from '@/app/_api/dto/post';
// import { AxiosError } from 'axios';
// import FavoriteIcon from '@mui/icons-material/Favorite';
// import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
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
// import CommentUpdate from '@/app/post/_components/CommentUpdate';
// import CommentDelete from '@/app/post/_components/CommentDelete';
// import PostDelete from '@/app/post/_components/PostDelete';
// import PostUpdate from '../_components/PostUpdate';
// import CommentAdd from '../_components/CommenAdd';
// import { usePathname, useRouter } from 'next/navigation';

// export interface SelectClickComment {
//   commentParentId: number;
//   sendUserName: string;
// }

// const PostPage: React.FC = () => {
//   const [post, setPost] = useState<PostDto>();
//   const [commentList, setCommentList] = useState<PostCommentListDto[]>([]);
//   const pathName = usePathname();
//   const router = useRouter();
//   const [userState, setUserState] = useRecoilState(userAtom);
//   const [selectComment, setSelectComment] = useState<PostCommentListDto>();
//   const [selectClickComment, setSelectClickComment] = useState<SelectClickComment>();

//   const [isUpdatePostModalOpen, setIsUpdatePostModalOpen] = useState(false);
//   const closeUpdatePostModal = () => setIsUpdatePostModalOpen(false);

//   const [isDeletePostModalOpen, setIsDeletePostModalOpen] = useState(false);
//   const closeDeletePostModal = () => setIsDeletePostModalOpen(false);

//   const [isAddCommentModalOpen, setIsAddCommentModalOpen] = useState(false);
//   const closeAddCommentModal = () => setIsAddCommentModalOpen(false);

//   const [isUpdateCommentModalOpen, setIsUpdateCommentModalOpen] = useState(false);
//   const closeUpdateCommentModal = () => setIsUpdateCommentModalOpen(false);

//   const [isDeleteCommentModalOpen, setIsDeleteCommentModalOpen] = useState(false);
//   const closeDeleteCommentModal = () => setIsDeleteCommentModalOpen(false);

//   const getPostApi = async (postId: number) => {
//     const res = await GetPost(postId);
//     return res;
//   };

//   const { mutate: getPostMutate } = useMutation({
//     mutationFn: getPostApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         setPost(data);
//         getCommentListMutate(data.id);
//       } else if (mutateData.header.resultCode === 2001) {
//         alert('삭제되었거나, 존재하지 않는 게시글입니다.');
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

//   const getCommentListApi = async (postId: number) => {
//     const res = await GetCommentList(postId);
//     return res;
//   };

//   const { mutate: getCommentListMutate } = useMutation({
//     mutationFn: getCommentListApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         setCommentList(data);
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('댓글 조회 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const postUpdateContentLikeApi = async (updateContentLikeInfo: UpdateContentLikeReq) => {
//     const res = await postUpdateContentLike(updateContentLikeInfo);
//     return res;
//   };

//   const { mutate: postUpdateContentLikeMutate } = useMutation({
//     mutationFn: postUpdateContentLikeApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         if (userState.id !== null && post !== undefined) {
//           if (post.likeUserIds.includes(userState.id)) {
//             const newLikeUserIds = post.likeUserIds.filter((e: any) => e !== userState.id);
//             post.likeUserIds = newLikeUserIds;
//             --post.like;
//           } else {
//             post.likeUserIds.push(userState.id);
//             ++post.like;
//           }
//         }
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 좋아요 업데이트 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const postUpdateCommentLikeApi = async (updateCommentLikeInfo: UpdateCommentLikeReq) => {
//     const res = await postUpdateCommentLike(updateCommentLikeInfo);
//     return res;
//   };

//   const { mutate: postUpdateCommentLikeMutate } = useMutation({
//     mutationFn: postUpdateCommentLikeApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         if (userState.id !== null && selectComment !== undefined) {
//           findSelectComment(commentList, selectComment.id);
//         }
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 좋아요 업데이트 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const findSelectComment = (commentList: PostCommentListDto[], findCommentId: number) => {
//     // 댓글은 1뎁스 까지 밖에 없음
//     commentList.forEach((comment) => {
//       if (comment.id === findCommentId) {
//         if (userState.id !== null) {
//           if (comment.likeUserIds.includes(userState.id)) {
//             const newLikeUserIds = comment.likeUserIds.filter((e: any) => e !== userState.id);
//             comment.likeUserIds = newLikeUserIds;
//             --comment.like;
//           } else {
//             comment?.likeUserIds.push(userState!.id);
//             ++comment.like;
//           }
//         }
//         return;
//       }

//       if (comment.children.length > 0) {
//         findSelectComment(comment.children, findCommentId);
//       }
//     });
//   };

//   const RenderCommentList: React.FC<{ commentList: PostCommentListDto[]; depth: number }> = ({
//     commentList,
//     depth,
//   }) => {
//     return (
//       <>
//         {commentList.map((comment) => (
//           <React.Fragment key={comment.id}>
//             <div
//               className={
//                 depth === 1
//                   ? 'flex flex-col p-4 mb-5 bg-gray-100 border border-gray-300 rounded-lg'
//                   : 'flex flex-col ml-7 p-3 mb-4 bg-gray-50 border border-gray-300 rounded-lg'
//               }
//             >
//               {/* 수정/삭제 버튼 */}
//               {comment.isWriteUser && comment.delYn === 'N' && (
//                 <div className="flex justify-end text-gray-700 gap-2 mb-2">
//                   <span onClick={() => handleUpdateComment(comment)} className="cursor-pointer hover:text-gray-800">
//                     <EditIcon />
//                   </span>
//                   <span onClick={() => handleDeleteComment(comment)} className="cursor-pointer hover:text-red-500">
//                     <DeleteIcon />
//                   </span>
//                 </div>
//               )}

//               {/* 작성자 정보 */}
//               <div className="flex justify-between items-center mb-3 text-gray-600">
//                 <div className="flex items-center gap-2">
//                   {comment.commentAuthorImgUrl ? (
//                     <img src={comment.commentAuthorImgUrl} alt="profile" className="w-6 h-6 rounded-md object-cover" />
//                   ) : (
//                     <PersonIcon className="w-6 h-6 text-gray-400" />
//                   )}
//                   <span className="text-sm">{comment.userNickName}</span>
//                   {comment.isContentAuthor && <span className="text-sm text-green-600">[작성자]</span>}
//                 </div>
//                 <div className="text-xs">{comment.updatedAt}</div>
//               </div>

//               {/* 답글 대상 표시 */}
//               {depth !== 1 && comment.sendUserNickName && (
//                 <div className="text-blue-600 underline mb-1">@{comment.sendUserNickName}</div>
//               )}

//               {/* 댓글 내용 */}
//               <div className={comment.delYn === 'Y' ? 'text-red-500' : 'text-gray-700'}>{comment.comment}</div>

//               {/* 댓글 하단 메뉴 */}
//               <div className="flex items-end gap-4 mt-2">
//                 {/* 좋아요 */}
//                 <div
//                   className="flex items-center gap-1 cursor-pointer text-pink-400"
//                   onClick={() => handleCommentLike(comment)}
//                 >
//                   {userState.id === null && <FavoriteBorderIcon />}
//                   {userState.id !== null && comment.likeUserIds.includes(userState.id) && <FavoriteIcon />}
//                   {userState.id !== null && !comment.likeUserIds.includes(userState.id) && <FavoriteBorderIcon />}
//                   <div>{comment.like}</div>
//                 </div>

//                 {/* 답글쓰기 */}
//                 {userState.id !== null && !comment.isWriteUser && (
//                   <span
//                     className="cursor-pointer text-blue-500 hover:underline"
//                     onClick={() => {
//                       let sendUserName = '';
//                       let parentCommentId = -1;
//                       if (depth === 1) {
//                         sendUserName = comment.userNickName;
//                         parentCommentId = comment.id;
//                       } else {
//                         sendUserName = comment.userNickName;
//                         parentCommentId = comment.parentCommentId;
//                       }
//                       handleAddComment(parentCommentId, sendUserName);
//                     }}
//                   >
//                     답글쓰기
//                   </span>
//                 )}
//               </div>
//             </div>

//             {/* 하위 댓글 재귀 렌더링 */}
//             {comment.children.length > 0 && <RenderCommentList commentList={comment.children} depth={depth + 1} />}
//           </React.Fragment>
//         ))}
//       </>
//     );
//   };

//   const handleContentLike = () => {
//     if (post?.id !== undefined) {
//       const contentLikeReq: UpdateContentLikeReq = {
//         contentId: post?.id,
//       };
//       postUpdateContentLikeMutate(contentLikeReq);
//     }
//   };

//   const handleCommentLike = (comment: PostCommentListDto) => {
//     const commentLikeReq: UpdateCommentLikeReq = {
//       commentId: comment.id,
//     };
//     setSelectComment(comment);
//     postUpdateCommentLikeMutate(commentLikeReq);
//   };

//   const handleUpdatePost = () => {
//     setIsUpdatePostModalOpen(true);
//   };

//   const handleDeletePost = () => {
//     setIsDeletePostModalOpen(true);
//   };

//   const handleAddComment = (commentParentId: number, sendUserName: string) => {
//     setSelectClickComment({
//       commentParentId: commentParentId,
//       sendUserName: sendUserName,
//     });
//     setIsAddCommentModalOpen(true);
//   };

//   const handleUpdateComment = (comment: PostCommentListDto) => {
//     setSelectComment(comment);
//     setIsUpdateCommentModalOpen(true);
//   };

//   const handleDeleteComment = (comment: PostCommentListDto) => {
//     setSelectComment(comment);
//     setIsDeleteCommentModalOpen(true);
//   };

//   useEffect(() => {
//     if (pathName.includes('/post')) {
//       const postIdStr = pathName.split('/post/')[1];
//       getPostMutate(Number(postIdStr));
//     }
//   }, [pathName]);
//   return (
//     <>
//       {post !== undefined && (
//         <>
//           <div className="flex flex-col items-center justify-start p-10 min-h-screen bg-gray-100">
//             <div className="bg-white border border-gray-200 rounded-xl shadow-lg w-4/5 max-w-3xl p-8 mb-8">
//               {/* 작성자 정보 */}
//               <div className="flex justify-between items-center mb-6 text-gray-600">
//                 <div className="flex items-center gap-2">
//                   {post.contentAuthorImgUrl ? (
//                     <img src={post.contentAuthorImgUrl} alt="profile" className="w-6 h-6 rounded-md object-cover" />
//                   ) : (
//                     <PersonIcon className="w-6 h-6 text-gray-400" />
//                   )}
//                   <span className="text-sm">{post.contentAuthorNickName}</span>
//                 </div>
//                 <div className="text-xs">{post.updatedAt}</div>
//               </div>

//               {/* 카테고리 / 수정삭제 */}
//               <div className="flex justify-between items-center mb-6">
//                 <div className="text-gray-700 font-medium">카테고리 &gt; {post?.categoryName}</div>
//                 {post.isAvailableUpdate && (
//                   <div className="flex gap-2 text-gray-600 cursor-pointer">
//                     <span onClick={handleUpdatePost} className="hover:text-gray-800">
//                       <EditIcon />
//                     </span>
//                     <span onClick={handleDeletePost} className="hover:text-red-500">
//                       <DeleteIcon />
//                     </span>
//                   </div>
//                 )}
//               </div>

//               {/* 제목 */}
//               <h1 className="text-3xl font-bold mb-6 text-gray-800">{post?.title}</h1>

//               {/* 본문 */}
//               <div className="text-gray-700 text-lg mb-8" dangerouslySetInnerHTML={{ __html: post!.content }}></div>

//               {/* 좋아요 */}
//               <div className="flex flex-col items-center text-pink-400 cursor-pointer mb-6" onClick={handleContentLike}>
//                 {userState.id === null && <FavoriteBorderIcon />}
//                 {userState.id !== null && post.likeUserIds.includes(userState.id) && <FavoriteIcon />}
//                 {userState.id !== null && !post.likeUserIds.includes(userState.id) && <FavoriteBorderIcon />}
//                 <span>{post.like}</span>
//               </div>
//             </div>

//             {/* 댓글 섹션 */}
//             <div className="w-4/5 max-w-3xl mt-10 border-t border-gray-300 pt-6">
//               <h3 className="text-2xl font-semibold text-gray-800 mb-4">댓글</h3>

//               {/* 댓글 추가 버튼 */}
//               {userState.id !== null && (
//                 <span
//                   className="cursor-pointer text-blue-500 hover:underline mb-4 inline-block"
//                   onClick={() => handleAddComment(0, post.contentAuthorNickName)}
//                 >
//                   <AddIcon />
//                 </span>
//               )}

//               <RenderCommentList commentList={commentList} depth={1} />
//             </div>
//           </div>

//           {/* 포스트 수정/삭제 모달 */}
//           <Modal isOpen={isUpdatePostModalOpen} onClose={closeUpdatePostModal}>
//             <PostUpdate
//               postData={post}
//               close={(isSuccess: boolean) => {
//                 if (isSuccess) {
//                   alert('게시글이 수정되었습니다.');
//                   getPostMutate(post.id);
//                 }
//                 closeUpdatePostModal();
//               }}
//             />
//           </Modal>
//           <Modal isOpen={isDeletePostModalOpen} onClose={closeDeletePostModal}>
//             <PostDelete
//               post={post}
//               close={(isSuccess: boolean) => {
//                 if (isSuccess) {
//                   alert('게시글이 삭제되었습니다.');
//                   router.push('/');
//                 }
//                 closeDeletePostModal();
//               }}
//             />
//           </Modal>

//           {/* 댓글 추가 모달 */}
//           {selectClickComment && (
//             <Modal isOpen={isAddCommentModalOpen} onClose={closeAddCommentModal}>
//               <CommentAdd
//                 postId={post.id}
//                 selectClickComment={selectClickComment}
//                 close={(isSuccess: boolean) => {
//                   if (isSuccess) getCommentListMutate(post.id);
//                   closeAddCommentModal();
//                 }}
//               />
//             </Modal>
//           )}

//           {/* 댓글 수정/삭제 모달 */}
//           {selectComment !== undefined && (
//             <>
//               <Modal isOpen={isUpdateCommentModalOpen} onClose={closeUpdateCommentModal}>
//                 <CommentUpdate
//                   comment={selectComment}
//                   close={(isSuccess: boolean) => {
//                     if (isSuccess) getCommentListMutate(post.id);
//                     closeUpdateCommentModal();
//                   }}
//                 />
//               </Modal>
//               <Modal isOpen={isDeleteCommentModalOpen} onClose={closeDeleteCommentModal}>
//                 <CommentDelete
//                   comment={selectComment}
//                   close={(isSuccess: boolean) => {
//                     if (isSuccess) getCommentListMutate(post.id);
//                     closeDeleteCommentModal();
//                   }}
//                 />
//               </Modal>
//             </>
//           )}
//         </>
//       )}
//     </>
//   );
// };

// export default PostPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
