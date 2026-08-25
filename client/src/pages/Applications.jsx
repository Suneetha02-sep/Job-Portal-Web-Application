import { useState } from "react";
import { useParams } from "react-router-dom";
import { applyJob } from "../services/applicationService";

function Applications() {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    resume: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await applyJob(id, formData);

      alert("Application Submitted Successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        resume: ""
      });
    } catch (error) {
      console.log(error.response?.data);
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to submit application"
      );
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Apply For Job</h1>

      <p>
        <strong>Job ID:</strong> {id}
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
          />
        </div>

        <br />

        <div>
          <label>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <br />

        <div>
          <label>Phone Number</label>
          <br />
          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
          />
        </div>

        <br />

        <div>
          <label>Resume Link</label>
          <br />
          <input
            type="text"
            name="resume"
            value={formData.resume}
            onChange={handleChange}
            placeholder="Paste resume URL"
          />
        </div>

        <br />

        <button type="submit">
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default Applications;