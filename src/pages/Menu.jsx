import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { filterMenuItems } from "../data/menuData";
import Header from "../components/Header";
import FilterBar from "../components/FilterBar";

function Menu() {
  const navigate = useNavigate();

  const [category, setCategory] = useState("all");
  const [diet, setDiet] = useState("all");
  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");

  const items = filterMenuItems({
    category,
    diet,
    name: search,
  });

  return (
    <>
      <Header />

      <div className="container">
        <FilterBar
          category={category}
          setCategory={setCategory}
          diet={diet}
          setDiet={setDiet}
          searchText={searchText}
          setSearchText={setSearchText}
          setSearch={setSearch}
        />

        <h1
          style={{
            color: "#f97316",
            marginBottom: "10px",
          }}
        >
          Party Menu
        </h1>

        <p
          style={{
            color: "#bbb",
            marginBottom: "25px",
          }}
        >
          {items.length} items found
        </p>

        {items.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              background: "#1f1f1f",
              borderRadius: "12px",
            }}
          >
            <h2>No dishes found</h2>
            <p>Try different filters.</p>
          </div>
        ) : (
          <div className="grid">
            {items.map((item) => (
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
                    className={
                      item.isVeg ? "badgeVeg" : "badgeNonVeg"
                    }
                  >
                    {item.isVeg ? "🌱 Veg" : "🍗 Non-Veg"}
                  </span>

                  <p
                    style={{
                      color: "#f97316",
                      marginTop: "15px",
                      fontWeight: "bold",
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
                      color: "#ccc",
                      lineHeight: "1.5",
                    }}
                  >
                    {item.description}
                  </p>

                  <p
                    style={{
                      marginTop: "15px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.servings}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Menu;