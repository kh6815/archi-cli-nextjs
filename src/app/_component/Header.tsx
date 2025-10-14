'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react'; // 아이콘

export default function Header() {
  return (
    <>
      <Desktop />
      <Mobile />
    </>
  );
}


const navItems = [
  { href: '/', label: '홈', isShow: true },
  { href: '/features', label: '기능', isShow: true },
  { href: '/about', label: '소개', isShow: true },
];

function Desktop() {
  const pathname = usePathname();

  return (
      <header className="hidden sm:flex fixed top-0 left-0 right-0 bg-white shadow-sm h-16 items-center justify-between px-8 z-50">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          ConvertPDF
        </Link>

      {/* 메뉴 */}
        <nav className="flex items-center gap-8">
          {navItems
          .filter((p) => p.isShow)
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-gray-700 hover:text-blue-600 transition ${
                pathname === item.href ? 'font-semibold border-b-2 border-blue-600 pb-1' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
    </header>
  );
}

function Mobile() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* 모바일 헤더 */}
      <header className="sm:hidden fixed top-0 left-0 right-0 bg-white shadow-sm h-[56px] flex items-center justify-between px-5 z-50">
        <Link href="/" className="text-lg font-bold text-blue-600">
          ConvertPDF
        </Link>
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="text-gray-700"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* 모바일 네비게이션 패널 */}
      {open && (
        <div className="sm:hidden fixed inset-0 z-40">
          {/* 반투명 배경 */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />

          {/* 메뉴 슬라이드 */}
          <nav className="absolute top-0 right-0 h-full w-3/4 max-w-xs bg-white shadow-lg flex flex-col pt-20 px-6">
            {navItems
            .filter((p) => p.isShow)
            .map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block py-3 text-lg rounded-md ${
                  pathname === item.href
                    ? 'text-blue-600 font-semibold bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}