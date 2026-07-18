import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { getMenuItemById } from "../data/menuData";

function FoodDetail() {
  const { id } = useParams();

  const item = getMenuItemById(id);

  if (!item) {
    return <h2>Food not found</h2>;
  }

  const [savedRecipes, setSavedRecipes] = useState(
    JSON.parse(localStorage.getItem("party_menu_saved_recipes")) || []
  );

  const isSaved = savedRecipes.some(
    (recipe) => recipe.id === item.id
  );

  const handleSave = () => {
    let updatedRecipes;

    if (isSaved) {
      updatedRecipes = savedRecipes.filter(
        (recipe) => recipe.id !== item.id
      );
    } else {
      updatedRecipes = [...savedRecipes, item];
    }

    localStorage.setItem(
      "party_menu_saved_recipes",
      JSON.stringify(updatedRecipes)
    );

    setSavedRecipes(updatedRecipes);
    window.location.reload();
  };

  return (
    <div className="container">
      {/* Top Buttons */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <Link to="/">
          <button
            style={{
              background: "#1f1f1f",
              border: "1px solid #444",
            }}
          >
            ← Back to Menu
          </button>
        </Link>

        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          <Link to="/saved-recipes">
            <button
              style={{
                background: "#1f1f1f",
                border: "1px solid #444",
              }}
            >
              Saved Recipes
            </button>
          </Link>

          <button onClick={handleSave}>
            {isSaved ? "Saved ✓" : "Save Recipe"}
          </button>
        </div>
      </div>

      {/* Image + Details */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "35px",
          alignItems: "start",
        }}
      >
        <img
          src={item.image}
          alt={item.name}
          style={{
            width: "100%",
            height: "380px",
            objectFit: "cover",
            borderRadius: "16px",
          }}
        />

        <div>
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                background: "#3d2b13",
                color: "#f97316",
                padding: "6px 14px",
                borderRadius: "20px",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              {item.category.toUpperCase()}
            </span>

            <span
              className={item.isVeg ? "badgeVeg" : "badgeNonVeg"}
            >
              {item.isVeg ? "Veg" : "Non-Veg"}
            </span>
          </div>

          <h1
            style={{
              fontSize: "42px",
              marginBottom: "15px",
            }}
          >
            {item.name}
          </h1>

          <p
            style={{
              color: "#9ca3af",
              marginBottom: "25px",
              fontSize: "18px",
            }}
          >
            {item.servings}
          </p>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "17px",
            }}
          >
            {item.fullDescription}
          </p>
        </div>
      </div>

      {/* Ingredients */}

      <div
        style={{
          marginTop: "45px",
          background: "#1b1b26",
          padding: "30px",
          borderRadius: "18px",
        }}
      >
        <h2
          style={{
            marginBottom: "25px",
          }}
        >
          Ingredients
        </h2>

        {item.ingredients.map((ingredient, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "18px",
              marginBottom: "15px",
              background: "#121212",
              border: "1px solid #333",
              borderRadius: "12px",
            }}
          >
            <strong>{ingredient.name}</strong>

            <span
              style={{
                color: "#9ca3af",
              }}
            >
              {ingredient.quantity}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodDetail;