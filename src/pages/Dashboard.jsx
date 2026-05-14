import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import SummaryCard from "../components/cards/SummaryCard";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Users, Briefcase, CheckCircle, XCircle, Calendar } from "lucide-react";
import { candidates } from "../data/candidates";
import { jobs } from "../data/jobs";
import CandidateTable from "../components/CandidateTable";
import { useDarkMode } from "../context/DarkModeContext";
import { motion } from "framer-motion";

function Dashboard() {
  const { isDarkMode } = useDarkMode();

  const totalCandidates = candidates.length;
  const shortlistedCount = candidates.filter(c => c.status === "Shortlisted").length;
  const rejectedCount = candidates.filter(c => c.status === "Rejected").length;
  const interviewCount = candidates.filter(c => c.status === "Interview").length;
  const totalJobs = jobs.length;

  // Bar chart data
  const barData = [
    { name: "Shortlisted", value: shortlistedCount },
    { name: "Interview", value: interviewCount },
    { name: "Rejected", value: rejectedCount },
  ];

  // Pie chart data
  const pieData = [
    { name: "Shortlisted", value: shortlistedCount },
    { name: "Interview", value: interviewCount },
    { name: "Rejected", value: rejectedCount },
  ];

  const COLORS = ["#10b981", "#3b82f6", "#ef4444"];

  const recentCandidates = candidates.slice(0, 5);

  return (
    <MainLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <h1 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-6">
          <SummaryCard title="Total Candidates" value={totalCandidates} icon={Users} color="text-blue-600" />
          <SummaryCard title="Total Jobs" value={totalJobs} icon={Briefcase} color="text-purple-600" />
          <SummaryCard title="Shortlisted" value={shortlistedCount} icon={CheckCircle} color="text-green-600" />
          <SummaryCard title="Rejected" value={rejectedCount} icon={XCircle} color="text-red-600" />
          <SummaryCard title="In Interview" value={interviewCount} icon={Calendar} color="text-yellow-600" />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Bar Chart */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
          >
            <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Candidate Status Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#374151' : '#e5e7eb'} />
                <XAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <YAxis stroke={isDarkMode ? '#9ca3af' : '#6b7280'} />
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#ffffff', border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}` }} />
                <Legend />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`p-6 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}
          >
            <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Candidate Breakdown</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#ffffff', border: `1px solid ${isDarkMode ? '#374151' : '#e5e7eb'}` }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Recent Candidates */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Recent Candidates</h2>
          <CandidateTable candidates={recentCandidates} />
        </motion.div>
      </motion.div>
    </MainLayout>
  );
}

export default Dashboard;