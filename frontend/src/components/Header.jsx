import { Link } from "react-router-dom";

function Header() {

  const userString = localStorage.getItem("user");
  const user = userString ? JSON.parse(userString) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div
      style={{
        padding: "15px",
        borderBottom: "1px solid gray",
        marginBottom: "20px"
      }}
    >

      <Link to="/" style={{ marginRight: "15px" }}>Home</Link>

      <Link to="/profile" style={{ marginRight: "15px" }}>Profile</Link>

      {!user && (
        <>
          <Link to="/login" style={{ marginRight: "15px" }}>Login</Link>
          <Link to="/register" style={{ marginRight: "15px" }}>Register</Link>
        </>
      )}

      {user && (
        <>
          <span style={{ marginLeft: "20px", marginRight: "10px" }}>
            Xin chao, {user.username}
          </span>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      )}

    </div>
  );
}

export default Header;