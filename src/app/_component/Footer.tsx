'use client';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#333] text-white p-5 text-center w-full box-border">
      <p className="m-0">&copy; 2025 archi 백엔드 커뮤니티. All rights reserved.</p>
      <p className="m-0">
        <a href="/about" className="text-white no-underline">커뮤니티 사이트 입니다.</a> |{" "}
        <a href="/contact" className="text-white no-underline">링크드인 사이트</a>
      </p>
    </footer>
  );
}

export default Footer;
