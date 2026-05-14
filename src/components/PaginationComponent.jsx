import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDarkMode } from "../context/DarkModeContext";

export default function PaginationComponent({ currentPage, totalPages, onPageChange }) {
  const { isDarkMode } = useDarkMode();

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`p-2 rounded-lg border ${
          currentPage === 1
            ? isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed' : 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed'
            : isDarkMode ? 'bg-gray-800 border-gray-700 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
        }`}
      >
        <ChevronLeft size={18} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 rounded-lg border ${
            currentPage === page
              ? 'bg-blue-600 text-white border-blue-600'
              : isDarkMode ? 'bg-gray-800 border-gray-700 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`p-2 rounded-lg border ${
          currentPage === totalPages
            ? isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-500 cursor-not-allowed' : 'bg-gray-200 border-gray-300 text-gray-400 cursor-not-allowed'
            : isDarkMode ? 'bg-gray-800 border-gray-700 text-white hover:bg-gray-700' : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
        }`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
