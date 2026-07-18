import { Link, useNavigate } from "react-router-dom";

function SavedRecipes() {
  const navigate = useNavigate();

  const recipes =
    JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || [];

  if (recipes.length === 0) {
    return (
      <div
        className="container"
        style={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
        }}
      >
        <h1 style={{ marginBottom: "10px" }}>Saved Recipes</h1>

        <p
          style={{
            color: "#9ca3af",
            marginBottom: "30px",
          }}
        >
          No saved recipes yet
        </p>

        <Link to="/">
          <button>Browse Menu</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <Link to="/">
        ← Back to Menu
      </Link>

      <h1
        style={{
          marginTop: "20px",
          marginBottom: "5px",
        }}
      >
        Saved Recipes
      </h1>

      <p
        style={{
          color: "#9ca3af",
          marginBottom: "35px",
        }}
      >
        {recipes.length} saved recipes
      </p>

      <div className="grid">
        {recipes.map((item) => (
          <div
            key={item.id}
            className="card"
            onClick={() => navigate(`/menu/${item.id}`)}
            style={{
              cursor: "pointer",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "18px" }}>
              <span
                className={item.isVeg ? "badgeVeg" : "badgeNonVeg"}
              >
                {item.isVeg ? "🌱 Veg" : "🍗 Non-Veg"}
              </span>

              <p
                style={{
                  color: "#f97316",
                  fontWeight: "bold",
                  marginTop: "15px",
                }}
              >
                {item.category.toUpperCase()}
              </p>

              <h3
                style={{
                  margin: "10px 0",
                }}
              >
                {item.name}
              </h3>

              <p
                style={{
                  color: "#bdbdbd",
                  lineHeight: "1.6",
                }}
              >
                {item.description}
              </p>

              <p
                style={{
                  color: "#9ca3af",
                  marginTop: "15px",
                }}
              >
                {item.servings}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();

                  const updated = recipes.filter(
                    (recipe) => recipe.id !== item.id
                  );

                  localStorage.setItem(
                    "party_menu_saved_recipes",
                    JSON.stringify(updated)
                  );

                  window.location.reload();
                }}
                style={{
                  marginTop: "20px",
                  width: "100%",
                  background: "#dc2626",
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavedRecipes;