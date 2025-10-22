// 'use client';

// import { useEffect, useState } from 'react';
// import Header, { HeaderType } from '@/app/_components/Header';
// import Footer from '@/app/_components/Footer';
// import CategoryBar from '@/app/_components/CategoryBar';
// import PopularPosts from '@/app/post/_components/PopularPosts';
// import PostList from '@/app/post/_components/PostList';
// import { usePathname, useRouter } from 'next/navigation';
// import AxiosInterceptors from '@/app/_util/AxiosInterceptors';

// export default function Home() {
//   const [urlPath, setUrlPath] = useState(HeaderType.ORIGIN);
//   const pathname = usePathname();

//   useEffect(() => {
//     // 로그인 페이지일 경우 LOGIN 타입을 설정, 그 외의 경우 ORIGIN 타입을 설정
//     if (pathname === '/login') {
//       setUrlPath(HeaderType.LOGIN);
//     } else if (pathname === '/signup') {
//       setUrlPath(HeaderType.SIGNUP);
//     } else {
//       setUrlPath(HeaderType.ORIGIN);
//     }
//   }, [pathname]);

//   return (
//     <div className="flex flex-col min-h-screen overflow-visible bg-gray-50">
//       {/* <AxiosInterceptors /> */}
//       <Header type={urlPath} />

//       <div className="flex flex-col min-h-screen overflow-visible">
//         <CategoryBar />
//         <div className="flex-1 p-5">
//           <PopularPosts />
//           <PostList categoryId={0} />
//         </div>
//         <Footer />
//       </div>

//       <Footer />
//     </div>
//   );
// }

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
