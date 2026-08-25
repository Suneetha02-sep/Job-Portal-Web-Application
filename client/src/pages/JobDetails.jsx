import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getJobById, deleteJob } from "../services/jobService";

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await getJobById(id);
        setJob(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job?"
    );

    if (!confirmDelete) return;

    try {
      await deleteJob(id);

      alert("Job Deleted Successfully!");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Failed to delete job");
    }
  };

  if (!job) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{job.title}</h1>

      <p>
        <strong>Company:</strong> {job.company}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      <p>
        <strong>Job Type:</strong> {job.jobType}
      </p>

      <p>
        <strong>Salary:</strong> ₹{job.salary}
      </p>

      <p>
        <strong>Description:</strong> {job.description}
      </p>

      <br />

      <Link to={`/applications/${job._id}`}>
        <button>Apply Now</button>
      </Link>

      {" "}

      <Link to={`/edit-job/${job._id}`}>
        <button>Edit Job</button>
      </Link>

      {" "}

      <button onClick={handleDelete}>
        Delete Job
      </button>

      {" "}

      <Link to={`/view-applications/${job._id}`}>
        <button>View Applications</button>
      </Link>
    </div>
  );
}

export default JobDetails;