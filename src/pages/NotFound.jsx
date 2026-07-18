import { Link } from "react-router-dom";

function NotFound() {
  const token = localStorage.getItem("party_menu_token");

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for does not exist.
      </p>

      <br />

      {token ? (
        <Link to="/">← Back to Menu</Link>
      ) : (
        <Link to="/signin">← Go to Sign In</Link>
      )}
    </div>
  );
}

export default NotFound;