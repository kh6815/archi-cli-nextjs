'use client';

import { css } from '@emotion/react';
import { useEffect, useState } from 'react';
import { useRecoilState, useResetRecoilState } from 'recoil';
import { LogoutReqDto, ROLETPYE } from '../_api/dto/auth';
import { postLogOut } from '@/app/_api/authApi';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import PersonIcon from '@mui/icons-material/Person';
import { getNotificationList, patchUpdateReadNoti } from '@/app/_api/notificationApi';
import { NotificationListDto } from '@/app/_api/dto/notification';
import NotificationsSharpIcon from '@mui/icons-material/NotificationsSharp';
import { userAtom } from '@/app/_atoms/user';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export enum HeaderType {
    ORIGIN = "ORIGIN",
    LOGIN = "LOGIN",
    SIGNUP = "SIGNUP"
    // MAIN = 'MAIN',
  }

const Header: React.FC<{ type: HeaderType }> = ({ type }) => {

  const [userState] = useRecoilState(userAtom);
  const initUserState = useResetRecoilState(userAtom);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isNotiDropdownOpen, setIsNotiDropdownOpen] = useState(false);
  const [notificationList, setNotificationList] = useState<NotificationListDto[]>([]);
  const [isNewNoti, setIsNewNoti] = useState(false);
  const router = useRouter();

  const apiUrl = process.env.REACT_APP_API_URL;

  const logout = async (logoutReqDto: LogoutReqDto) => {
    const res = await postLogOut(logoutReqDto);
    return res;
  }

const { mutate: logoutMutate } = useMutation(
  {
    mutationFn: logout,
    onSuccess: mutateData => {
      if (mutateData.header.resultCode === 0) {
        // const userData = mutateData.data;
        initUserState();
        router.push('/');
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
        alert("로그아웃 실패");
    },
  },
);

  const getNotificationListApi = async () => {
    const res = await getNotificationList();
    return res;
  }

  const { mutate: notificationListMutate } = useMutation(
  {
    mutationFn: getNotificationListApi,
    onSuccess: mutateData => {
      if (mutateData.header.resultCode === 0) {
        const data = mutateData.data;

        data.some((noti: any) => {
          if(noti.readYn === "N"){
            setIsNewNoti(true);
            return;
          }
        });
        
        setNotificationList(data);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert("알림 업데이트 실패");
      } else {
        alert("서버 오류 발생");
      }
    },
  },
  );

  const patchUpdateReadNotiApi = async (notificationId:number) => {
    const res = await patchUpdateReadNoti(notificationId);
    return res;
  }

  const { mutate: updateReadNotiMutate } = useMutation(
  {
    mutationFn: patchUpdateReadNotiApi,
    onSuccess: mutateData => {
      if (mutateData.header.resultCode === 0) {
        notificationListMutate();
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert("알림 read 업데이트 실패");
      } else {
        alert("서버 오류 발생");
      }
    },
  },
  );

  const handleLogout = () => {
    if(userState.id !== null){
      logoutMutate({
        id: userState.id
      })
    }
  }

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(prev => !prev);
  };

  const closeUserDropdown = () => {
    setIsUserDropdownOpen(false);
  };

  const toggleNotiDropdown = () => {
    setIsNotiDropdownOpen(prev => !prev);
  };

  const closeNotiDropdown = () => {
    setIsNotiDropdownOpen(false);
  };

  const handleClickNoti = (notificationId:number, postId: number) => {

    setIsNewNoti(false);

    notificationList.some((noti) => {
      if(noti.readYn === "N"){
        setIsNewNoti(true);
        return;
      }
    });

    updateReadNotiMutate(notificationId);
    router.push(`/post/${postId}`)
  }

  useEffect(() => {
    closeUserDropdown();
    closeNotiDropdown();

    if(userState.id !== null){
      notificationListMutate();
    }
  }, [])

  useEffect(() => {
    let eventSource: EventSource | undefined;
    if(userState.id !== null){
      eventSource = new EventSource(`${apiUrl}/notifications/subscribe/${userState.id}`);

        eventSource.addEventListener('newComment', function(event) {
          notificationListMutate();
          const data = event.data;
          console.log('New comment notification:', data);
        });

        // 예외 처리
        eventSource.onerror = function(error) {
          console.error('EventSource failed:', error);
        };

        console.log('연결')
    } else {
      if(eventSource){
        eventSource.close();
        console.log('EventSource connection closed');
      }
    }
  }, [userState])

  return (
    <header className="flex justify-between items-center p-5 bg-[#333] text-white w-full box-border">
      <Link href="/" className="text-2xl font-bold no-underline text-white">
        백엔드 커뮤니티
      </Link>

      <div className="flex items-center gap-5">
        {userState.id === null && (
          <>
            <Link href="/login" className="text-white no-underline">
              로그인
            </Link>
            <Link href="/signup" className="text-white no-underline">
              회원가입
            </Link>
          </>
        )}

        {userState.id !== null && (
          <>
            {type === HeaderType.ORIGIN && (
              <>
                {/* 🔔 알림 아이콘 */}
                <div
                  className="relative inline-block cursor-pointer"
                  onClick={toggleNotiDropdown}
                >
                  <NotificationsSharpIcon />
                  {isNewNoti && (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </div>

                {/* 알림 드롭다운 */}
                {isNotiDropdownOpen && (
                  <div
                    className="absolute top-8 right-0 bg-white border border-gray-300 shadow-lg rounded p-2 flex flex-col w-[150px] z-[1000]"
                    onMouseLeave={closeNotiDropdown}
                  >
                    {notificationList.length === 0 && (
                      <li className="list-none border-b border-gray-300 text-[14px] text-gray-800 py-2">
                        새로운 알림이 없습니다.
                      </li>
                    )}
                    {notificationList.map((noti) => (
                      <li
                        key={noti.id}
                        className="list-none border-b border-gray-300 text-[14px] text-gray-800"
                      >
                        <div
                          onClick={() =>
                            handleClickNoti(noti.id, noti.contendId)
                          }
                          className="p-2 hover:bg-gray-100 cursor-pointer"
                        >
                          <div className="post-content">{noti.message}</div>
                        </div>
                      </li>
                    ))}
                  </div>
                )}
              </>
            )}

            {/* 👤 사용자 정보 */}
            <div className="flex items-center justify-start">
              <div className="mr-2 text-[15px]">{userState.nickName}</div>

              <div
                className="w-6 h-6 rounded-lg cursor-pointer"
                onClick={toggleUserDropdown}
              >
                {userState.imgUrl === null ? (
                  <PersonIcon />
                ) : (
                  <img
                    src={userState.imgUrl}
                    alt="User Profile"
                    className="max-w-full h-auto block rounded-lg"
                  />
                )}
              </div>

              {/* 유저 드롭다운 */}
              {isUserDropdownOpen && (
                <div
                  className="absolute top-8 right-0 bg-white border border-gray-300 shadow-lg rounded p-2 flex flex-col w-[150px] z-[1000]"
                  onMouseLeave={closeUserDropdown}
                >
                  {userState.role === ROLETPYE.ADMIN && (
                    <Link
                      href='/admin/setting'
                      className="text-[14px] text-gray-800 py-2 hover:bg-gray-100"
                    >
                      페이지 설정
                    </Link>
                  )}
                  <Link
                    href='/my'
                    className="text-[14px] text-gray-800 py-2 hover:bg-gray-100"
                  >
                    마이페이지
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-[14px] text-gray-800 text-left py-2 hover:bg-gray-100"
                  >
                    로그아웃
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
}

export default Header;
