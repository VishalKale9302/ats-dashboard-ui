import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { candidates } from "../data/candidates";
import { motion } from "framer-motion";
import { useDarkMode } from "../context/DarkModeContext";
import { ArrowLeft, Mail, Phone, ExternalLink } from "lucide-react";

function CandidateDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();

  const candidate = candidates.find((c) => c.id === Number(id));

  if (!candidate) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Candidate not found</p>
        </div>
      </MainLayout>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "Shortlisted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Interview":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  return (
    <MainLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        {/* Back Button */}
        <button
          onClick={() => navigate("/candidates")}
          className={`flex items-center gap-2 mb-6 px-4 py-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
        >
          <ArrowLeft size={20} />
          Back to Candidates
        </button>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Side - Profile */}
          <div className={`lg:col-span-1 p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={candidate.image}
              alt={candidate.name}
              className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-blue-600"
            />
            
            <h1 className={`text-2xl font-bold text-center ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
              {candidate.name}
            </h1>
            
            <p className={`text-center mb-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {candidate.position}
            </p>

            <div className="mb-4">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(candidate.status)}`}>
                {candidate.status}
              </span>
            </div>

            {/* Contact Info */}
            <div className="space-y-3 border-t border-gray-300 dark:border-gray-700 pt-4">
              <div className="flex items-center gap-2">
                <Mail size={18} className="text-blue-600" />
                <a href={`mailto:${candidate.email}`} className="text-blue-600 hover:text-blue-800 break-all">
                  {candidate.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={18} className="text-blue-600" />
                <a href={`tel:${candidate.phone}`} className="text-blue-600 hover:text-blue-800">
                  {candidate.phone}
                </a>
              </div>
              <div>
                <a
                  href={candidate.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
                >
                  <ExternalLink size={18} />
                  View Resume
                </a>
              </div>
            </div>

            {/* Score */}
            <div className={`mt-6 p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Candidate Score</p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex-1 bg-gray-300 rounded-full h-2 mr-3">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${candidate.score}%` }}
                  ></div>
                </div>
                <span className={`text-lg font-bold ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>
                  {candidate.score}%
                </span>
              </div>
            </div>
          </div>

          {/* Right Side - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Experience */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Experience</h2>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{candidate.experience}</p>
            </motion.div>

            {/* Education */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Education</h2>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{candidate.education}</p>
            </motion.div>

            {/* Skills */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Skills</h2>
              <div className="flex gap-2 flex-wrap">
                {candidate.skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.1 }}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Interview Status */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Interview Status</h2>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{candidate.interviewStatus}</p>
            </motion.div>

            {/* Notes */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
            >
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Notes</h2>
              <p className={isDarkMode ? 'text-gray-300' : 'text-gray-700'}>{candidate.notes}</p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </MainLayout>
  );
}

export default CandidateDetails;