import { Link } from "react-router-dom";
import { LayoutDashboard, Briefcase, Users, X } from "lucide-react";
import { useDarkMode } from "../../context/DarkModeContext";
import { motion } from "framer-motion";

function Sidebar({ isOpen = true, onClose }) {
  const { isDarkMode } = useDarkMode();

  const menuItems = [
    { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { path: "/jobs", label: "Jobs", icon: Briefcase },
    { path: "/candidates", label: "Candidates", icon: Users },
  ];

  const handleLinkClick = () => {
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={!isOpen ? { x: -300 } : { x: 0 }}
        animate={isOpen ? { x: 0 } : { x: -300 }}
        transition={{ duration: 0.3 }}
        className={`fixed md:static w-64 h-screen p-5 z-40 ${isDarkMode ? 'bg-gray-800 border-r border-gray-700' : 'bg-white border-r border-gray-200'} shadow-lg md:shadow-none`}
      >
        <div className="flex justify-between items-center mb-10">
          <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>ATS</h2>
          <button onClick={onClose} className="md:hidden">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={handleLinkClick}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${isDarkMode ? 'hover:bg-gray-700 text-gray-300 hover:text-white' : 'hover:bg-gray-100 text-gray-700 hover:text-blue-600'}`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </>
  );
}

export default Sidebar;