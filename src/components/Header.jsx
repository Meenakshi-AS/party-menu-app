import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const recipes =
        JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

      setSavedCount(recipes.length);
    };

    updateCount();

    window.addEventListener("storage", updateCount);

    return () => {
      window.removeEventListener("storage", updateCount);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <div
      className="container"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
      }}
    >
      <div>
        <h2
          style={{
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          🍽 Party Menu
        </h2>

        <p
          style={{
            color: "#9ca3af",
            marginTop: "6px",
          }}
        >
          Welcome, {user?.name}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <Link
          to="/saved-recipes"
          style={{
            background: "#1f1f1f",
            padding: "10px 18px",
            borderRadius: "10px",
            border: "1px solid #444",
            color: "white",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          📖 Saved Recipes

          <span
            style={{
              background: "#f97316",
              color: "white",
              borderRadius: "50%",
              minWidth: "24px",
              height: "24px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "13px",
              fontWeight: "bold",
            }}
          >
            {savedCount}
          </span>
        </Link>

        <button
          onClick={handleLogout}
          style={{
            background: "#dc2626",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;