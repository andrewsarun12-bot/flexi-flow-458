import React from 'react';
import * as Icons from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getIcon = (iconName) => {
    const IconComponent = Icons?.[iconName] || Icons.HelpCircle;
    return IconComponent;
  };

  const ChevronLeftIcon = getIcon('ChevronLeft');
  const ChevronRightIcon = getIcon('ChevronRight');

  const pageNumbers = [];
  const maxPageButtons = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
  let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
  
  if (endPage - startPage < maxPageButtons - 1) {
    startPage = Math.max(1, endPage - maxPageButtons + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex items-center justify-center space-x-2">
      {/* Previous Button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`p-2 rounded-lg transition-all duration-200 ${
          currentPage === 1
            ? 'bg-white/30 text-gray-400 cursor-not-allowed'
            : 'bg-white/30 hover:bg-white/50 text-gray-700 hover:text-gray-900'
        }`}
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>

      {/* First Page */}
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-3 py-2 rounded-lg bg-white/30 hover:bg-white/50 text-gray-700 hover:text-gray-900 transition-all duration-200"
          >
            1
          </button>
          {startPage > 2 && (
            <span className="px-2 text-gray-500">...</span>
          )}
        </>
      )}

      {/* Page Numbers */}
      {pageNumbers.map((number) => (
        <button
          key={number}
          onClick={() => onPageChange(number)}
          className={`px-3 py-2 rounded-lg transition-all duration-200 ${
            currentPage === number
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
              : 'bg-white/30 hover:bg-white/50 text-gray-700 hover:text-gray-900'
          }`}
        >
          {number}
        </button>
      ))}

      {/* Last Page */}
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && (
            <span className="px-2 text-gray-500">...</span>
          )}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-3 py-2 rounded-lg bg-white/30 hover:bg-white/50 text-gray-700 hover:text-gray-900 transition-all duration-200"
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next Button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`p-2 rounded-lg transition-all duration-200 ${
          currentPage === totalPages
            ? 'bg-white/30 text-gray-400 cursor-not-allowed'
            : 'bg-white/30 hover:bg-white/50 text-gray-700 hover:text-gray-900'
        }`}
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

export default Pagination;