import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav
      style={{
        padding: "10px 20px",
        background: "#0d6efd",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>
        Home
      </Link>
      <Link to="/history" style={{ color: "white", textDecoration: "none" }}>
        History
      </Link>
    </nav>
  );
};

export default Navbar;
