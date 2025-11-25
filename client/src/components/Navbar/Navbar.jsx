import { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      document.body.classList.add("logged-in");
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    document.body.classList.remove("logged-in");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "12px 20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "white",
            textDecoration: "none",
            textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
          }}
          onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
        >
          nexio
        </Link>

        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "rgba(255,255,255,0.2)",
              padding: "8px 16px",
              borderRadius: "20px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                color: "#667eea",
                fontSize: "14px",
              }}
            >
              {user.firstName?.[0]}
              {user.lastName?.[0]}
            </div>
            <span style={{ color: "white", fontWeight: "600" }}>
              {user.firstName} {user.lastName}
            </span>
          </div>

          <button
            onClick={handleLogout}
            style={{
              padding: "10px 24px",
              backgroundColor: "rgba(255,255,255,0.2)",
              border: "2px solid white",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "600",
              color: "white",
              fontSize: "15px",
              transition: "all 0.2s",
              backdropFilter: "blur(10px)",
            }}
            onMouseOver={(e) => {
              e.target.style.backgroundColor = "white";
              e.target.style.color = "#667eea";
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = "rgba(255,255,255,0.2)";
              e.target.style.color = "white";
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
