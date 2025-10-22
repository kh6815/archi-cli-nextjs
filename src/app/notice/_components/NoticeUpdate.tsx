'use client';

import React, { useState } from 'react';
import { updateNotice } from '@/app/_api/adminApi';
import { NoticeDto } from '@/app/_api/dto/post';
import 'react-quill/dist/quill.snow.css';
import { UpdateNoticeReq } from '@/app/_api/dto/admin';
import { AddFileReqDto } from '@/app/_api/dto/file';
import { postAddFile } from '@/app/_api/fileApi';
import CustomReactQuill from '../../post/_components/CustomReactQuill';

// Props 타입 정의
interface NoticeUpdateProps {
  noticeData: NoticeDto;
  close: (isSuccess: boolean) => void;
}

const NoticeUpdate: React.FC<NoticeUpdateProps> = ({ noticeData, close }) => {
  const [notice] = useState(noticeData);
  // const navigate = useNavigate();

  const [title, setTitle] = useState(notice.title);
  const [content, setContent] = useState(notice.content);

  // const [addFileList, setAddFileList] = useState<AddFileRes[]>([]);
  // const [deleteFileList, setDeleteFileList] = useState<AddFileRes[]>([]);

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
          // const findFile = notice.fileList.find(((file) => {
          //   if(file.fileUrl === src){
          //     return file
          //   }
          // }))

          const findFile = notice.fileList.find((file) => file.fileUrl === src);

          console.log('findFile = ' + findFile);

          if (findFile !== undefined) {
            // 이미 있던거는 파일 이름을 수정
            updateFileMap.set(findFile.fileId, `image${i}.png`);
          }

          haveContentFileUrlList.push(src);
        }
      }
      //삭제 리스트 찾기
      notice.fileList.forEach((file) => {
        if (!haveContentFileUrlList.includes(file.fileUrl)) {
          deleteFileIdList.push(file.fileId);
        }
      });

      try {
        const updatedContent = doc.body.innerHTML;

        console.log('공지사항 수정:', { title, content: updatedContent });

        console.log('updateFileMap = ' + updateFileMap);

        const updateNoticeReq: UpdateNoticeReq = {
          id: notice.id,
          title: title,
          content: updatedContent,
          addFileIdList: addFileIdList,
          updateFileMap: Object.fromEntries(updateFileMap),
          deleteFileIdList: deleteFileIdList,
        };

        await updateNotice(updateNoticeReq);
        close(true);
        console.log('공지사항 수정 요청 완료');
      } catch (error) {
        console.error('공지사항 수정 요청 실패:', error);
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

  return (
    <div
      className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                bg-white p-5 rounded-lg shadow-md w-[90%] max-w-3xl max-h-[80vh] overflow-y-auto z-50"
    >
      <div className="flex flex-col p-5">
        {/* 버튼 영역 */}
        <div className="flex justify-between items-center mb-5">
          <button onClick={handleClose} className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
            닫기
          </button>
          <button
            onClick={handleUpdate}
            disabled={!title || !content}
            className="bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400 disabled:cursor-not-allowed hover:bg-green-700"
          >
            공지사항 수정
          </button>
        </div>

        {/* 제목 입력 */}
        <div className="flex justify-between items-center mb-5">
          <input
            type="text"
            placeholder="공지사항 제목"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 text-lg border rounded"
          />
        </div>

        {/* 에디터 */}
        <CustomReactQuill content={content} setContent={setContent} />
      </div>
    </div>
  );
};

export default NoticeUpdate;
