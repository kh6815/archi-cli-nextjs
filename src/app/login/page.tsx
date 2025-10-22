// 'use client';

// import React, { useEffect, useState } from 'react';
// import axios, { AxiosError } from 'axios';
// import { LoginDto, LoginReqDto, OAuthLoginReqDto, SNSTPYE } from '@/app/_api/dto/auth';
// import { postLogin, postOAuthLogin } from '@/app/_api/authApi';
// import { useMutation } from '@tanstack/react-query';
// import { useRecoilState } from 'recoil';
// import { userAtom } from '@/app/_atoms/user';
// import { TailSpin } from 'react-loader-spinner';
// import Modal from '@/app/_components/Modal';
// import { InitPwReqDto } from '@/app/_api/dto/user';
// import { patchInitPw } from '@/app/_api/userApi';
// import GoogleLoginButton from '@/app/login/_components/GoogleLoginButton';
// import { CredentialResponse } from '@react-oauth/google';
// import { jwtDecode } from 'jwt-decode';
// import { useRouter } from 'next/navigation';

// const LoginPage: React.FC = () => {
//   const [isLoading, setIsLoading] = useState(false);
//   const [id, setId] = useState('');
//   const [pw, setPw] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');

//   const router = useRouter();

//   const [userState, setUserState] = useRecoilState(userAtom);

//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const openModal = () => setIsModalOpen(true);
//   const closeModal = () => setIsModalOpen(false);

//   const [initPwId, setInitPwId] = useState('');

//   const login = async (loginUserInfo: LoginReqDto) => {
//     // 뭔가 데이터 가져오는 함수
//     const res = await postLogin(loginUserInfo);
//     return res;
//   };

//   const { mutate: loginMutate } = useMutation({
//     mutationFn: login,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const userData = mutateData.data;
//         setUserState({
//           id: userData.id,
//           accessToken: userData.accessToken,
//           refreshToken: userData.refreshToken,
//           role: userData.role,
//           imgUrl: userData.imgUrl,
//           nickName: userData.nickName,
//         });
//         router.push('/');
//       } else {
//         setErrorMessage(mutateData.header.resultMessage);
//       }
//       setIsLoading(false);
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         setErrorMessage('로그인 실패');
//       } else {
//         // 다른 서버 에러 처리
//       }
//       setIsLoading(false);
//     },
//   });

//   const oauthlogin = async (oauthloginUserInfo: OAuthLoginReqDto) => {
//     // 뭔가 데이터 가져오는 함수
//     const res = await postOAuthLogin(oauthloginUserInfo);
//     return res;
//   };

//   const { mutate: oauthloginMutate } = useMutation({
//     mutationFn: oauthlogin,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const userData = mutateData.data;
//         setUserState({
//           id: userData.id,
//           accessToken: userData.accessToken,
//           refreshToken: userData.refreshToken,
//           role: userData.role,
//           imgUrl: userData.imgUrl,
//           nickName: userData.nickName,
//         });
//         router.push('/');
//       } else {
//         setErrorMessage(mutateData.header.resultMessage);
//       }
//       setIsLoading(false);
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         setErrorMessage('로그인 실패');
//       } else {
//         // 다른 서버 에러 처리
//       }
//       setIsLoading(false);
//     },
//   });

//   const initPw = async (initPwReq: InitPwReqDto) => {
//     // 뭔가 데이터 가져오는 함수
//     const res = await patchInitPw(initPwReq);
//     return res;
//   };

//   const { mutate: initPwMutate } = useMutation({
//     mutationFn: initPw,
//     onSuccess: (mutateData) => {
//       if (mutateData.header.resultCode === 0) {
//         const data = mutateData.data;

//         alert(data.message);
//       } else {
//         setErrorMessage(mutateData.header.resultMessage);
//       }
//       closeModal();
//     },
//     onError: (error: AxiosError) => {
//       if (error.response?.status === 400) {
//         alert('비밀번호 초기화 실패');
//       } else {
//         // 다른 서버 에러 처리
//       }
//       closeModal();
//     },
//   });

//   const handleLoginSuccess = async (response: CredentialResponse) => {
//     // Google의 ID 토큰 추출
//     const idToken = response.credential;
//     if (idToken) {
//       console.log(jwtDecode(idToken));

//       const info: any = jwtDecode(idToken);

//       oauthloginMutate({
//         snsType: SNSTPYE.GOOGLE,
//         providerId: info.sub,
//         email: info.email,
//         name: info.name,
//       });
//     }
//   };

//   const handleLoginFailure = () => {
//     alert('쇼셜 로그인 실패');
//   };

//   const handleLogin = async (event: React.FormEvent) => {
//     event.preventDefault();

//     if (isLoading) {
//       return;
//     }
//     // 입력 값 검증
//     if (!id || !pw) {
//       setErrorMessage('아이디와 비밀번호를 확인해주세요.');
//       return;
//     }

//     const request: LoginReqDto = {
//       id: id,
//       pw: pw,
//     };

//     setIsLoading(true);
//     setTimeout(() => {
//       loginMutate(request);
//     }, 1000);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
//       {isLoading && <TailSpin color="#00BFFF" height={80} width={80} />}

//       {/* 로그인 폼 */}
//       <form
//         onSubmit={handleLogin}
//         className="flex flex-col p-6 bg-white border border-gray-300 rounded-lg shadow-md w-72"
//       >
//         <h2 className="text-xl font-semibold mb-4 text-center">로그인</h2>

//         <input
//           type="text"
//           placeholder="아이디"
//           value={id}
//           onChange={(e) => setId(e.target.value)}
//           className="mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//         />

//         <input
//           type="password"
//           placeholder="비밀번호"
//           value={pw}
//           onChange={(e) => setPw(e.target.value)}
//           className="mb-3 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//         />

//         <button type="submit" className="p-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition">
//           로그인
//         </button>

//         {errorMessage && <p className="text-red-500 mt-2 text-center">{errorMessage}</p>}
//       </form>

//       {/* SNS 로그인 */}
//       <div className="my-3">
//         <GoogleLoginButton handleLoginSuccess={handleLoginSuccess} handleLoginFailure={handleLoginFailure} />
//       </div>

//       {/* 비밀번호 초기화 버튼 */}
//       <button
//         onClick={openModal}
//         className="mt-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition"
//       >
//         비밀번호 초기화
//       </button>

//       {/* 비밀번호 초기화 모달 */}
//       <Modal isOpen={isModalOpen} onClose={closeModal}>
//         <h2 className="text-lg font-semibold mb-3">비밀번호 초기화 (이메일로 새로운 비밀번호 전송)</h2>

//         <input
//           type="text"
//           placeholder="해당 유저 아이디"
//           value={initPwId}
//           onChange={(e) => setInitPwId(e.target.value)}
//           className="mb-3 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400"
//         />

//         <button
//           onClick={() => initPwMutate({ id: initPwId })}
//           className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 transition"
//         >
//           초기화
//         </button>
//       </Modal>
//     </div>
//   );
// };

// export default LoginPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
