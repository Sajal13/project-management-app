'use client';

import React from 'react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import Button from './Button';

interface PaginationProps {
  totalItems: number;
  pageSize: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
  size?: 'small' | 'medium' | 'large';
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

const Pagination = ({
  totalItems,
  pageSize,
  currentPage,
  onPageChange,
  siblingCount = 1,
  size = 'medium',
  color = 'primary'
}: PaginationProps) => {
  const totalPages = Math.ceil(totalItems / pageSize);

  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const startPage = Math.max(1, currentPage - siblingCount);
  const endPage = Math.min(totalPages, currentPage + siblingCount);

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-center space-x-1">
      <Button
        size={size}
        color={color}
        variant="outlined"
        shape="circle"
        onClick={handlePrev}
        disabled={currentPage === 1}
      >
        <IoChevronBack />
      </Button>

      {startPage > 1 && (
        <>
          <Button
            size={size}
            color={color}
            variant="outlined"
            onClick={() => onPageChange(1)}
            shape="circle"
          >
            1
          </Button>
          {startPage > 2 && <span className="px-2">...</span>}
        </>
      )}

      {pages.map(page => (
        <Button
          key={page}
          size={size}
          color={color}
          variant={page === currentPage ? 'filled' : 'outlined'}
          onClick={() => onPageChange(page)}
          shape="circle"
        >
          {page}
        </Button>
      ))}

      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="px-2">...</span>}
          <Button
            size={size}
            color={color}
            variant="outlined"
            onClick={() => onPageChange(totalPages)}
            shape="circle"
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button
        size={size}
        color={color}
        variant="outlined"
        shape="circle"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        <IoChevronForward />
      </Button>
    </div>
  );
};

export default Pagination;
