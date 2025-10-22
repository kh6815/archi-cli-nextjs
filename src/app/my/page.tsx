// 'use client';

// import { useState, useEffect } from 'react';
// import { useRecoilState } from 'recoil';
// import { userAtom } from '@/app/_atoms/user';
// import { PagingDto } from '@/app/_api/dto/responseDto';
// import { deleteComment, deletePost, GetUserCommentList, GetUserPostList } from '@/app/_api/postApi';
// import { useMutation } from '@tanstack/react-query';
// import { DeleteCommentReq, DeletePostReq, PostListDto, UserCommentDto } from '@/app/_api/dto/post';
// import { AxiosError } from 'axios';
// import {
//   Folder as FolderIcon,
//   Delete as DeleteIcon,
//   Edit as EditIcon,
//   ExpandLess,
//   ExpandMore,
//   Add as AddIcon,
// } from '@mui/icons-material';
// import Pagination from '@/app/_components/Pagination';
// import { ChangeNickNameReq, ChangePasswordReq, ChangeProfileImageReq } from '@/app/_api/dto/user';
// import { getNickNameCheck, patchChangeNickName, patchChangeProfileImg, patchChangePw } from '@/app/_api/userApi';
// import { AddFileReqDto, AddFileRes } from '@/app/_api/dto/file';
// import { postAddFile } from '@/app/_api/fileApi';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';

// const MyPage = () => {
//   const [userState, setUserState] = useRecoilState(userAtom);
//   const router = useRouter();

//   const pageSize = 10;
//   const [postCurrentPage, setPostCurrentPage] = useState(1);
//   const [postTotalPages, setPostTotalPages] = useState(0);
//   const [posts, setPosts] = useState<PostListDto[]>([]);
//   const [selectedPosts, setSelectedPosts] = useState<number[]>([]);

//   const [commentCurrentPage, setCommentCurrentPage] = useState(1);
//   const [commentTotalPages, setCommentTotalPages] = useState(0);
//   const [comments, setComments] = useState<UserCommentDto[]>([]);
//   const [selectedComments, setSelectedComments] = useState<number[]>([]);

//   const [currentPassword, setCurrentPassword] = useState('');
//   const [password, setPassword] = useState('');
//   const [checkPassword, setCheckPassword] = useState('');
//   const [pwErrorMessage, setPwErrorMessage] = useState('');

//   const [newNickname, setNewNickname] = useState('');
//   const [nickNameCheck, setNickNameCheck] = useState<boolean | null>(null);
//   const [nickNameCheckMessage, setNickNameCheckMessage] = useState('');

//   const [profileImage, setProfileImage] = useState<File | null>(null);
//   const [changeNewFileInfo, setChangeNewFileInfo] = useState<AddFileRes>();

//   const pwRegex = /(?=.*[0-9])(?=.*[a-zA-Z])(?=.*\W)(?=\S+$).{8,20}/;

//   const getUserPostListApi = async (pagingDto: PagingDto) => {
//     const res = await GetUserPostList(pagingDto);
//     return res;
//   };

//   const { mutate: getUserPostListMutate } = useMutation({
//     mutationFn: getUserPostListApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         setPosts(data.content);
//         setPostTotalPages(data.totalPages);
//         setSelectedPosts([]);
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

//   const getUserCommentListApi = async (pagingDto: PagingDto) => {
//     const res = await GetUserCommentList(pagingDto);
//     return res;
//   };

//   const { mutate: getUserCommentListMutate } = useMutation({
//     mutationFn: getUserCommentListApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         setComments(data.content);
//         setCommentTotalPages(data.totalPages);
//         setSelectedComments([]);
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

//   const deletePostApi = async (deletePostReq: DeletePostReq) => {
//     const res = await deletePost(deletePostReq);
//     return res;
//   };

//   const { mutate: deletePostMutate } = useMutation({
//     mutationFn: deletePostApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setSelectedPosts([]);
//         alert('선택한 글이 삭제되었습니다.');

//         getUserPostListMutate({
//           page: postCurrentPage - 1,
//           size: pageSize,
//         });
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('게시글 삭제 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const deleteCommentApi = async (deleteCommentReq: DeleteCommentReq) => {
//     const res = await deleteComment(deleteCommentReq);
//     return res;
//   };

//   const { mutate: deleteCommentMutate } = useMutation({
//     mutationFn: deleteCommentApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setSelectedComments([]);
//         alert('선택한 댓글이 삭제되었습니다.');

//         getUserCommentListMutate({
//           page: commentCurrentPage - 1,
//           size: pageSize,
//         });
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('댓글 삭제 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const changePwApi = async (changePasswordReq: ChangePasswordReq) => {
//     const res = await patchChangePw(changePasswordReq);
//     return res;
//   };

//   const { mutate: changePwMutate } = useMutation({
//     mutationFn: changePwApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setCurrentPassword('');
//         setPassword('');
//         setCheckPassword('');
//         setPwErrorMessage('');

//         alert('비밀번호가 변경되었습니다.');
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError<any, any>) => {
//       if (error.response?.status === 400) {
//         if (error.response.data.errorData) {
//           alert(error.response.data.errorData);
//         } else {
//           alert('비밀번호 변경 실패');
//         }
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const checkNickNameApi = async (nickName: string) => {
//     const res = await getNickNameCheck(nickName);
//     return res;
//   };

//   const { mutate: checkNickNameMutate } = useMutation({
//     mutationFn: checkNickNameApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setNickNameCheck(true);
//         setNickNameCheckMessage('사용가능한 닉네임입니다.');
//       } else {
//         setNickNameCheckMessage(mutateData.header.resultMessage);
//         setNickNameCheck(false);
//       }
//     },
//     onError: (error: AxiosError) => {
//       setNickNameCheck(null);
//       if (error.response?.status === 400) {
//         alert('닉네임 체크 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const changeNickNameApi = async (changeNickNameReq: ChangeNickNameReq) => {
//     const res = await patchChangeNickName(changeNickNameReq);
//     return res;
//   };

//   const { mutate: changeNickNameMutate } = useMutation({
//     mutationFn: changeNickNameApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setNewNickname('');
//         setNickNameCheck(null);
//         setNickNameCheckMessage('');

//         setUserState((prev) => ({ ...prev, nickName: newNickname }));
//         alert('닉네임이 변경되었습니다.');
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError<any, any>) => {
//       if (error.response?.status === 400) {
//         if (error.response.data.errorData) {
//           alert(error.response.data.errorData);
//         } else {
//           alert('닉네임 변경 실패');
//         }
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const addFileApi = async (addFileApi: AddFileReqDto) => {
//     const res = await postAddFile(addFileApi);
//     return res;
//   };

//   const { mutate: addImgMutate } = useMutation({
//     mutationFn: addFileApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const fileRes = mutateData.data;
//         setChangeNewFileInfo(fileRes);
//         changeProfileImgMutate({
//           fileId: fileRes.fileId,
//         });
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError<any, any>) => {
//       if (error.response?.status === 400) {
//         if (error.response.data.errorData) {
//           alert(error.response.data.errorData);
//         } else {
//           alert('파일 등록 실패');
//         }
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const changeProfileImgApi = async (changeProfileImageReq: ChangeProfileImageReq) => {
//     const res = await patchChangeProfileImg(changeProfileImageReq);
//     return res;
//   };

//   const { mutate: changeProfileImgMutate } = useMutation({
//     mutationFn: changeProfileImgApi,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         setProfileImage(null);

//         if (changeNewFileInfo !== undefined) {
//           setUserState((prev) => ({ ...prev, imgUrl: changeNewFileInfo?.fileUrl }));
//         }
//         alert('프로필 사진이 변경되었습니다.');
//       } else {
//         alert(mutateData.header.resultMessage);
//       }
//     },
//     onError: (error: AxiosError<any, any>) => {
//       if (error.response?.status === 400) {
//         alert('프로필 사진 변경 실패');
//       } else {
//         alert('서버 오류 발생');
//       }
//     },
//   });

//   const handlePostSelect = (postId: number) => {
//     setSelectedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]));
//   };

//   const handleCommentSelect = (commentId: number) => {
//     setSelectedComments((prev) =>
//       prev.includes(commentId) ? prev.filter((id) => id !== commentId) : [...prev, commentId]
//     );
//   };

//   const handleDeletePosts = async () => {
//     if (selectedPosts.length > 0) {
//       if (window.confirm('선택한 게시글을 삭제하시겠습니까?')) {
//         await deletePostMutate({
//           ids: selectedPosts,
//         });
//       }
//     }
//   };

//   const handleDeleteComments = async () => {
//     if (selectedComments.length > 0) {
//       if (window.confirm('선택한 댓글을 삭제하시겠습니까?')) {
//         await deleteCommentMutate({
//           ids: selectedComments,
//         });
//       }
//     }
//   };

//   const handlePasswordChange = async () => {
//     // await updatePassword(userState.id, password);
//     if (password !== checkPassword) {
//       setPwErrorMessage('두 비밀번호가 다릅니다.');
//       return;
//     }

//     if (!pwRegex.test(password)) {
//       setPwErrorMessage('비밀번호는 영문, 숫자, 특수문자를 포함하여 8자에서 20자 사이여야 합니다.');
//       return;
//     }

//     changePwMutate({
//       beforePassword: currentPassword,
//       newPassword: password,
//       checkPassword: checkPassword,
//     });
//   };

//   const handleNicknameChange = async () => {
//     // await updateNickname(userState.id, newNickname);
//     if (!(newNickname.length >= 2 && newNickname.length <= 10)) {
//       setNickNameCheck(false);
//       setNickNameCheckMessage('2글자 이상, 10글자 이하로 입력해야 합니다.');
//       return;
//     }

//     changeNickNameMutate({
//       newNickName: newNickname,
//     });
//   };

//   const handleProfileImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       setProfileImage(file);
//     }
//   };

//   const handleProfileImageSubmit = async () => {
//     if (profileImage) {
//       const fileReq: AddFileReqDto = {
//         file: profileImage,
//       };
//       await addImgMutate(fileReq);
//     }
//   };

//   useEffect(() => {
//     // 내가 쓴 글과 댓글을 불러오기
//     if (userState.id === null) {
//       alert('로그인 후 접근 가능한 페이지 입니다.');
//       router.push('/');
//       return;
//     }

//     getUserPostListMutate({
//       page: postCurrentPage - 1,
//       size: pageSize,
//     });

//     getUserCommentListMutate({
//       page: commentCurrentPage - 1,
//       size: pageSize,
//     });
//   }, []);

//   useEffect(() => {
//     getUserPostListMutate({
//       page: postCurrentPage - 1,
//       size: pageSize,
//     });
//   }, [postCurrentPage]);

//   useEffect(() => {
//     getUserCommentListMutate({
//       page: commentCurrentPage - 1,
//       size: pageSize,
//     });
//   }, [commentCurrentPage]);

//   return (
//     <>
//       {userState.id !== null && (
//         <div className="flex flex-col items-center p-5">
//           {/* 내가 쓴 글 */}
//           <div className="w-full max-w-2xl mb-5 p-5 border border-gray-300 rounded-lg">
//             <h2 className="text-xl font-semibold mb-3">내가 쓴 글</h2>

//             <div className="flex justify-end mb-2">
//               <div className="cursor-pointer text-red-500" onClick={() => handleDeletePosts()}>
//                 <DeleteIcon />
//               </div>
//             </div>

//             {posts.map((post) => (
//               <li key={post.id} className="flex items-center gap-2 p-2 border-b border-gray-200">
//                 <input
//                   type="checkbox"
//                   checked={selectedPosts.includes(post.id)}
//                   onChange={() => handlePostSelect(post.id)}
//                 />
//                 <Link
//                   className="flex items-center flex-grow gap-3 text-gray-800 no-underline"
//                   href={`/post/${post.id}`}
//                 >
//                   {!post.imgUrl && <div className="w-20 h-20 bg-gray-300 flex-shrink-0" />}
//                   {post.imgUrl && (
//                     <img src={post.imgUrl} alt={post.title} className="w-20 h-20 object-cover flex-shrink-0" />
//                   )}
//                   <div className="flex-grow">{post.title}</div>
//                   <div className="flex flex-col items-center justify-center">
//                     <div>좋아요</div>
//                     <div>{post.like}</div>
//                   </div>
//                 </Link>
//               </li>
//             ))}

//             <Pagination
//               currentPage={postCurrentPage}
//               totalPages={postTotalPages}
//               onPageChange={(page) => setPostCurrentPage(page)}
//             />
//           </div>

//           {/* 내가 쓴 댓글 */}
//           <div className="w-full max-w-2xl mb-5 p-5 border border-gray-300 rounded-lg">
//             <h2 className="text-xl font-semibold mb-3">내가 쓴 댓글</h2>

//             <div className="flex justify-end mb-2">
//               <div className="cursor-pointer text-red-500" onClick={() => handleDeleteComments()}>
//                 <DeleteIcon />
//               </div>
//             </div>

//             {comments.map((comment) => (
//               <li key={comment.id} className="flex items-center gap-2 p-2 border-b border-gray-200">
//                 <input
//                   type="checkbox"
//                   checked={selectedComments.includes(comment.id)}
//                   onChange={() => handleCommentSelect(comment.id)}
//                 />
//                 <Link
//                   className="flex items-center flex-grow gap-3 text-gray-800 no-underline"
//                   href={`/post/${comment.contentId}`}
//                 >
//                   <div className="flex items-center flex-grow">
//                     <div className="text-blue-500">{comment.contentTitle}</div>
//                     <div className="flex items-center flex-grow ml-2">
//                       <div className="flex-grow">{comment.comment}</div>
//                       <div className="flex flex-col items-center justify-center">
//                         <div>좋아요</div>
//                         <div>{comment.like}</div>
//                       </div>
//                     </div>
//                   </div>
//                 </Link>
//               </li>
//             ))}

//             <Pagination
//               currentPage={commentCurrentPage}
//               totalPages={commentTotalPages}
//               onPageChange={(page) => setCommentCurrentPage(page)}
//             />
//           </div>

//           {/* 비밀번호 변경 */}
//           <div className="w-full max-w-2xl mb-5 p-5 border border-gray-300 rounded-lg">
//             <h2 className="text-xl font-semibold mb-3">비밀번호 변경</h2>
//             <div className="flex flex-col items-center">
//               <input
//                 type="password"
//                 placeholder="현재 비밀번호"
//                 value={currentPassword}
//                 onChange={(e) => setCurrentPassword(e.target.value)}
//                 className="w-full mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//               />
//               <input
//                 type="password"
//                 placeholder="새 비밀번호(영문, 숫자, 특수문자 포함 8~20자)"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//               />
//               <input
//                 type="password"
//                 placeholder="새 비밀번호 확인"
//                 value={checkPassword}
//                 onChange={(e) => setCheckPassword(e.target.value)}
//                 className="w-full mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//               />
//               {pwErrorMessage && <p className="text-red-500 text-sm mb-2">{pwErrorMessage}</p>}
//               <button
//                 onClick={handlePasswordChange}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//               >
//                 비밀번호 변경
//               </button>
//             </div>
//           </div>

//           {/* 닉네임 변경 */}
//           <div className="w-full max-w-2xl mb-5 p-5 border border-gray-300 rounded-lg">
//             <h2 className="text-xl font-semibold mb-3">닉네임 변경</h2>
//             <div className="flex flex-col items-center">
//               <input
//                 type="text"
//                 placeholder="새 닉네임"
//                 value={newNickname}
//                 onChange={(e) => {
//                   setNickNameCheck(null);
//                   setNewNickname(e.target.value);
//                 }}
//                 onBlur={(e) => {
//                   if (e.target.value.length >= 2 && e.target.value.length <= 10) {
//                     checkNickNameMutate(e.target.value);
//                   }
//                 }}
//                 className="w-full mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//               />
//               {nickNameCheck !== null && (
//                 <p className={`text-sm mb-2 ${nickNameCheck ? 'text-green-500' : 'text-red-500'}`}>
//                   {nickNameCheckMessage}
//                 </p>
//               )}
//               <button
//                 onClick={handleNicknameChange}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//               >
//                 닉네임 변경
//               </button>
//             </div>
//           </div>

//           {/* 프로필 사진 변경 */}
//           <div className="w-full max-w-2xl mb-5 p-5 border border-gray-300 rounded-lg">
//             <h2 className="text-xl font-semibold mb-3">프로필 사진 변경</h2>
//             <div className="flex flex-col items-center">
//               <input
//                 type="file"
//                 accept="image/*"
//                 onChange={handleProfileImageChange}
//                 className="w-full mb-3 p-2 border border-gray-300 rounded-md"
//               />
//               <button
//                 onClick={handleProfileImageSubmit}
//                 className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
//               >
//                 프로필 사진 변경
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default MyPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
