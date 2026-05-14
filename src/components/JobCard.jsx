import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useDarkMode } from "../context/DarkModeContext";

export default function JobCard({ job }) {
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();

  const statusColor = job.status === "Open" ? "text-green-600" : "text-red-600";
  const statusBg = job.status === "Open" ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`p-6 rounded-lg shadow-lg border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>{job.title}</h3>
          <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{job.department}</p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusBg} ${statusColor}`}>
          {job.status}
        </span>
      </div>

      <div className={`grid grid-cols-2 gap-4 mb-4 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
        <div>
          <p className="font-medium">Experience</p>
          <p>{job.experience}</p>
        </div>
        <div>
          <p className="font-medium">Applications</p>
          <p>{job.applications}</p>
        </div>
      </div>

      <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{job.description}</p>

      <button
        onClick={() => navigate(`/jobs/${job.id}`)}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
      >
        View Details
      </button>
    </motion.div>
  );
}
