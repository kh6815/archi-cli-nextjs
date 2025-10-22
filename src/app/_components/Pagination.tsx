'use client';

import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center mt-5">
      {pageNumbers.map((number) => (
        <button
          key={number}
          className={`
            mx-1 px-3 py-2 rounded-md border border-gray-300 text-center
            ${currentPage === number
              ? 'bg-gray-800 text-white'
              : 'bg-gray-200 text-black hover:bg-gray-300'}
            cursor-pointer
            transition-colors duration-200
          `}
          onClick={() => onPageChange(number)}
        >
          {number}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
