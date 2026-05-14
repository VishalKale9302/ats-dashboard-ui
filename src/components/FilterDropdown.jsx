import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useDarkMode } from "../context/DarkModeContext";

export default function FilterDropdown({ options, label, onChange, selectedValue }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isDarkMode } = useDarkMode();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 border rounded-lg ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-700'}`}
      >
        {label} <ChevronDown size={16} />
      </button>

      {isOpen && (
        <div className={`absolute top-full mt-1 left-0 w-48 border rounded-lg shadow-lg z-10 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white ${selectedValue === option ? 'bg-blue-500 text-white' : isDarkMode ? 'text-white' : 'text-gray-700'}`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
