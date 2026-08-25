import { useEffect, useState } from "react";
import { getJobs } from "../services/jobService";
import JobCard from "../components/jobs/JobCard";
import SearchBar from "../components/jobs/SearchBar";
import FilterBar from "../components/jobs/FilterBar";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadJobs = async () => {
      try {
        const response = await getJobs();

        if (isMounted) {
          setJobs(response.data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadJobs();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "" || job.jobType === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="jobs-container">
      <h1>Available Jobs</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <FilterBar
        filter={filter}
        setFilter={setFilter}
      />

      <div className="jobs-grid">
  {filteredJobs.length > 0 ? (
    filteredJobs.map((job) => (
      <JobCard
        key={job._id}
        job={job}
      />
    ))
  ) : (
    <div className="empty-state">
      <h2>No Jobs Found</h2>
      <p>
        No jobs match your search or filter.
      </p>
    </div>
  )}
</div>
    </div>
  );
}

export default Home;