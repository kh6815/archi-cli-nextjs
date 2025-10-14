'use client';

import { useState } from 'react';
import Header from '@/app/_component/Header';
import Footer from '@/app/_component/Footer';
import { usePostConvertHtmlToPdf } from '@/app/_querys/UploadQuery';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [pdfUrls, setPdfUrls] = useState<string[]>([]);

  const mutation = usePostConvertHtmlToPdf({
    onSuccess: (data) => setPdfUrls(data?.data || []),
    onError: (err) => alert(err?.response?.data?.message || '업로드 실패'),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files).filter((file) => file.name.toLowerCase().endsWith('.html'));
    setFiles(selectedFiles);
  };

  const handleSubmit = () => {
    if (files.length === 0) return alert('파일을 선택해주세요.');
    mutation.mutate(files);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 pt-28">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-lg p-8">
          <input type="file" accept=".html" multiple onChange={handleFileChange} />
          <button onClick={handleSubmit} disabled={mutation.isPending || files.length === 0}>
            {mutation.isPending ? '변환 중...' : 'PDF로 변환하기'}
          </button>

          {pdfUrls.length > 0 &&
            pdfUrls.map((url, idx) => (
              <a key={idx} href={url} download>
                PDF {idx + 1} 다운로드
              </a>
            ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
