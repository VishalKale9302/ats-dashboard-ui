import { useState, useMemo } from "react";
import MainLayout from "../layouts/MainLayout";
import { candidates } from "../data/candidates";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import PaginationComponent from "../components/PaginationComponent";
import CandidateTable from "../components/CandidateTable";
import { useDarkMode } from "../context/DarkModeContext";
import { motion } from "framer-motion";

function Candidates() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const { isDarkMode } = useDarkMode();

  const statuses = ["All", "Shortlisted", "Interview", "Rejected"];

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate => {
      const matchSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         candidate.position.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStatus = filterStatus === "All" || candidate.status === filterStatus;
      return matchSearch && matchStatus;
    });
  }, [searchTerm, filterStatus]);

  const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
  const paginatedCandidates = filteredCandidates.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <MainLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <h1 className={`text-3xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-800'}`}>Candidates</h1>

        {/* Search and Filter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <SearchBar 
            placeholder="Search by name, email, or position..." 
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }} 
          />
          <FilterDropdown
            options={statuses}
            label={filterStatus}
            onChange={(status) => {
              setFilterStatus(status);
              setCurrentPage(1);
            }}
            selectedValue={filterStatus}
          />
        </div>

        {/* Results count */}
        <p className={`mb-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Showing {paginatedCandidates.length} of {filteredCandidates.length} candidates
        </p>

        {/* Candidates Table */}
        {paginatedCandidates.length > 0 ? (
          <>
            <CandidateTable candidates={paginatedCandidates} />
            <PaginationComponent
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        ) : (
          <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            <p className="text-lg">No candidates found matching your criteria</p>
          </div>
        )}
      </motion.div>
    </MainLayout>
  );
}

export default Candidates;