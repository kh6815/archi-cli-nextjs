'use client';

import React, { useEffect, useState } from 'react';
import {getCategoryList} from '@/app/_api/postApi'
import { CategoryDto } from '@/app/_api/dto/admin';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import Link from 'next/link';

const CategoryItem: React.FC<{ categories: CategoryDto[], depth: number }> = ({ categories, depth }) => {
  return (
    <div
      className={
        depth === 2
          ? "absolute top-full left-0 bg-white border border-gray-300 rounded-md hidden group-hover:block z-[1000] w-[200px] p-2 shadow-md"
          : "absolute top-0 left-full bg-white border border-gray-300 rounded-md hidden group-hover:block z-[1000] w-[200px] p-2 shadow-md"
      }
    >
      {categories.map((subCategory) => (
        <div key={subCategory.id} className="relative group">
          <div className="my-1 p-2 rounded-md hover:bg-gray-100 cursor-pointer">
            <Link
              href={`/category/${subCategory.id}`}
              className="text-black no-underline"
            >
              {subCategory.categoryName}
            </Link>

            {subCategory.subCategories &&
              subCategory.subCategories.length > 0 && (
                <CategoryItem
                  categories={subCategory.subCategories}
                  depth={depth + 1}
                />
              )}
          </div>
        </div>
      ))}
    </div>
  );
};

const CategoryBar: React.FC = () => {
  const [categories, setCategories] = useState<CategoryDto[]>([]);

  const getCategoryListApi = async () => {
    const res = await getCategoryList();
    return res;
  };

  const { mutate: getCategoryListMutate } = useMutation({
    mutationFn: getCategoryListApi,
    onSuccess: (mutateData) => {
      if (mutateData.header.resultCode === 0) {
        setCategories(mutateData.data.categoryList);
      } else {
        alert(mutateData.header.resultMessage);
      }
    },
    onError: (error: AxiosError) => {
      if (error.response?.status === 400) {
        alert("게시글 업로드 실패");
      } else {
        alert("서버 오류 발생");
      }
    },
  });

  useEffect(() => {
    getCategoryListMutate();
  }, [getCategoryListMutate]);

  return (
    <nav className="flex overflow-x-auto bg-gray-100 p-2 border-b border-gray-300 whitespace-nowrap relative overflow-visible">
      {categories.map((category) => (
        <div key={category.id} className="relative inline-block mx-2 group">
          <div className="inline-block px-5 py-2 bg-white border border-gray-300 rounded-md cursor-pointer transition-all duration-300 hover:bg-gray-200 hover:shadow-md relative">
            <Link
              href={`/category/${category.id}`}
              className="text-black no-underline"
            >
              {category.categoryName}
            </Link>

            {category.subCategories &&
              category.subCategories.length > 0 && (
                <CategoryItem
                  categories={category.subCategories}
                  depth={2}
                />
              )}
          </div>
        </div>
      ))}
    </nav>
  );
};

export default CategoryBar;
