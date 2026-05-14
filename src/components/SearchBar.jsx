import { Search } from "lucide-react";
import { useDarkMode } from "../context/DarkModeContext";

export default function SearchBar({ placeholder = "Search...", onChange }) {
  const { isDarkMode } = useDarkMode();

  return (
    <div className={`flex items-center border rounded-lg px-4 py-2 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
      <Search size={20} className={isDarkMode ? 'text-gray-400' : 'text-gray-500'} />
      <input
        type="text"
        placeholder={placeholder}
        onChange={onChange}
        className={`ml-2 outline-none w-full ${isDarkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-white text-gray-700 placeholder-gray-500'}`}
      />
    </div>
  );
}
