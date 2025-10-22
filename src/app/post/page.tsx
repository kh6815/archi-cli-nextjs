// 'use client';

// import React, { useEffect, useState } from 'react';
// import CategoryBar from '@/app/_components/CategoryBar';
// import PostList from './_components/PostList';
// import { usePathname } from 'next/navigation';

// const PostListPage: React.FC = () => {
//   const pathName = usePathname();
//   const [categoryId, setCategoryId] = useState<number>();

//   useEffect(() => {
//     if (pathName.includes('/category')) {
//       const categoryIdStr = pathName.split('/category/')[1];
//       setCategoryId(Number(categoryIdStr));
//     }
//   }, [pathName]);

//   return (
//     <>
//       {categoryId && (
//         <div className="flex flex-col min-h-screen overflow-visible">
//           <CategoryBar />
//           <div className="flex-1 p-5">
//             <PostList categoryId={categoryId} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default PostListPage;

'use client';

function Page() {
  return <div>페이지</div>;
}

export default Page;
