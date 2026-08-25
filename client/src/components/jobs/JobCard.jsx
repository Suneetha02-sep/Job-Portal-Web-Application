import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h2>{job.title}</h2>

      <p>
        <strong>Company:</strong>{" "}
        {job.company}
      </p>

      <p>
        <strong>Location:</strong>{" "}
        {job.location}
      </p>

      <p>
        <strong>Type:</strong>{" "}
        {job.jobType}
      </p>

      <p>
        <strong>Salary:</strong> ₹
        {job.salary}
      </p>

      <Link to={`/job/${job._id}`}>
        <button>
          View Details
        </button>
      </Link>
    </div>
  );
}

export default JobCard;