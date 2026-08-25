import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getApplications } from "../services/applicationService";

function ViewApplications() {
  const { id } = useParams();

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await getApplications(id);
        setApplications(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchApplications();
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Job Applications</h1>

      {applications.length === 0 ? (
        <h3>No Applications Found</h3>
      ) : (
        applications.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px"
            }}
          >
            <p>
              <strong>Name:</strong> {app.name}
            </p>

            <p>
              <strong>Email:</strong> {app.email}
            </p>

            <p>
              <strong>Phone:</strong> {app.phone}
            </p>

            <p>
              <strong>Applied On:</strong>{" "}
              {new Date(
                app.createdAt
              ).toLocaleDateString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewApplications;