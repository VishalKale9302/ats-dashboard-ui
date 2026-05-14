import { motion } from "framer-motion";
import { useDarkMode } from "../../context/DarkModeContext";

function SummaryCard({ title, value, icon: Icon, color }) {
  const { isDarkMode } = useDarkMode();

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className={`p-6 rounded-2xl shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{title}</p>
          <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
        </div>
        {Icon && <Icon size={40} className={`${color} opacity-20`} />}
      </div>
    </motion.div>
  );
}

export default SummaryCard;