import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-gray-600 text-sm gap-4">
        {/* 로고 + 간단 설명 */}
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <Link href="/" className="text-blue-600 font-bold">
            ConvertPDF
          </Link>
          <span className="hidden sm:inline">신뢰할 수 있는 변환서비스</span>
        </div>

        {/* 링크 최소화 */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/privacy" className="hover:text-blue-600">
            개인정보처리방침
          </Link>
          <Link href="/terms" className="hover:text-blue-600">
            이용약관
          </Link>
        </div>
      </div>

      {/* 저작권 */}
      <div className="text-center text-gray-400 text-xs py-2">
        © {new Date().getFullYear()} ConvertPDF. All rights reserved.
      </div>
    </footer>
  );
}
