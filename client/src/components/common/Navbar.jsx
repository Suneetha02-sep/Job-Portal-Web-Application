import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Mini Job Portal
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/create-job">
          Create Job
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;