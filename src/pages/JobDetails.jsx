import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { jobs } from "../data/jobs";
import { motion } from "framer-motion";
import { useDarkMode } from "../context/DarkModeContext";
import { ArrowLeft, Briefcase, Calendar, Clipboard, BarChart2, Users } from "lucide-react";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isDarkMode } = useDarkMode();

  const job = jobs.find((jobItem) => jobItem.id === Number(id));

  if (!job) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Job not found</p>
        </div>
      </MainLayout>
    );
  }

  const statusColor = job.status === "Open"
    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
    : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";

  return (
    <MainLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <button
          onClick={() => navigate("/jobs")}
          className={`flex items-center gap-2 mb-6 px-4 py-2 rounded-lg ${isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
        >
          <ArrowLeft size={20} />
          Back to Jobs
        </button>

        <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className={`p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h1 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{job.title}</h1>
                  <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{job.department} · {job.experience}</p>
                </div>
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${statusColor}`}>
                  {job.status}
                </span>
              </div>

              <p className={`leading-7 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{job.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                  <div className="flex items-center gap-3 mb-3 text-sm font-semibold text-blue-600">
                    <Briefcase size={18} />
                    <span>Department</span>
                  </div>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{job.department}</p>
                </div>
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                  <div className="flex items-center gap-3 mb-3 text-sm font-semibold text-blue-600">
                    <Calendar size={18} />
                    <span>Experience</span>
                  </div>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{job.experience}</p>
                </div>
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                  <div className="flex items-center gap-3 mb-3 text-sm font-semibold text-blue-600">
                    <Users size={18} />
                    <span>Applications</span>
                  </div>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{job.applications}</p>
                </div>
                <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
                  <div className="flex items-center gap-3 mb-3 text-sm font-semibold text-blue-600">
                    <BarChart2 size={18} />
                    <span>Status</span>
                  </div>
                  <p className={isDarkMode ? 'text-gray-300' : 'text-gray-600'}>{job.status}</p>
                </div>
              </div>
            </div>
          </div>

          <div className={`space-y-4 p-6 rounded-xl shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
            <div className="rounded-2xl p-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <h2 className="text-lg font-bold">Quick Actions</h2>
              <p className="mt-2 text-sm text-blue-100">Manage the job opening or open candidate matches from the jobs list.</p>
            </div>

            <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-gray-50 border border-gray-200'}`}>
              <h3 className={`text-lg font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Job Brief</h3>
              <ul className={`space-y-3 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                <li className="flex items-start gap-3">
                  <Clipboard size={18} className="mt-1 text-blue-600" />
                  <span>{job.title} role for the {job.department} team.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clipboard size={18} className="mt-1 text-blue-600" />
                  <span>{job.experience} experience required.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clipboard size={18} className="mt-1 text-blue-600" />
                  <span>{job.applications} applications received so far.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </MainLayout>
  );
}

export default JobDetails;
