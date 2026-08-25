import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getJobById,
  updateJob
} from "../services/jobService";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    jobType: "Full Time",
    salary: "",
    description: ""
  });

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const response = await getJobById(id);

        setFormData({
          title: response.data.title,
          company: response.data.company,
          location: response.data.location,
          jobType: response.data.jobType,
          salary: response.data.salary,
          description: response.data.description
        });
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateJob(id, formData);

      alert("Job Updated Successfully!");

      navigate(`/job/${id}`);
    } catch (error) {
      console.log(error);
      alert("Failed to update job");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Edit Job</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Job Title</label>
          <br />
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Company Name</label>
          <br />
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Location</label>
          <br />
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Job Type</label>
          <br />
          <select
            name="jobType"
            value={formData.jobType}
            onChange={handleChange}
          >
            <option>Full Time</option>
            <option>Part Time</option>
            <option>Contract</option>
          </select>
        </div>

        <br />

        <div>
          <label>Salary</label>
          <br />
          <input
            type="number"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Description</label>
          <br />
          <textarea
            name="description"
            rows="5"
            cols="50"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <br />

        <button type="submit">
          Update Job
        </button>
      </form>
    </div>
  );
}

export default EditJob;