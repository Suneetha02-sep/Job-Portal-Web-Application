import {
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/common/Navbar";

import Home from "./pages/Home";
import CreateJob from "./pages/CreateJob";
import EditJob from "./pages/EditJob";
import JobDetails from "./pages/JobDetails";
import Applications from "./pages/Applications";
import ViewApplications from "./pages/ViewApplications";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/create-job"
          element={<CreateJob />}
        />

        <Route
          path="/job/:id"
          element={<JobDetails />}
        />

        <Route
          path="/edit-job/:id"
          element={<EditJob />}
        />

        <Route
          path="/applications/:id"
          element={<Applications />}
        />

        <Route
          path="/view-applications/:id"
          element={<ViewApplications />}
        />
      </Routes>
    </>
  );
}

export default App;