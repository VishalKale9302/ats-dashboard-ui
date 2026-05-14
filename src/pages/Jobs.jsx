import { useState, useMemo } from "react";
import MainLayout from "../layouts/MainLayout";
import { jobs } from "../data/jobs";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import JobCard from "../components/JobCard";
import { useDarkMode } from "../context/DarkModeContext";
import { motion } from "framer-motion";

function Jobs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDept, setFilterDept] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const { isDarkMode } = useDarkMode();

  const departments = ["All", ...new Set(jobs.map(j => j.department))];
  const statuses = ["All", "Open", "Closed"];

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchDept = filterDept === "All" || job.department === filterDept;
      const matchStatus = filterStatus === "All" || job.status === filterStatus;
      return matchSearch && matchDept && matchStatus;
    });
  }, [searchTerm, filterDept, filterStatus]);

  return (
    <MainLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <h1 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Jobs</h1>

        {/* Search and Filter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-1">
            <SearchBar placeholder="Search jobs..." onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <FilterDropdown
            options={departments}
            label={filterDept}
            onChange={setFilterDept}
            selectedValue={filterDept}
          />
          <FilterDropdown
            options={statuses}
            label={filterStatus}
            onChange={setFilterStatus}
            selectedValue={filterStatus}
          />
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <JobCard job={job} />
            </motion.div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <p className="text-lg">No jobs found matching your criteria</p>
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
}

export default Jobs;