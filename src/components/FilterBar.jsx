function FilterBar({
  category,
  setCategory,
  diet,
  setDiet,
  searchText,
  setSearchText,
  setSearch,
}) {
  const buttonStyle = {
    marginRight: "10px",
    marginBottom: "10px",
    padding: "10px 18px",
    borderRadius: "25px",
    border: "1px solid #444",
    background: "#2a2a2a",
    color: "white",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        background: "#1f1f1f",
        padding: "25px",
        borderRadius: "15px",
        marginBottom: "30px",
      }}
    >
      <h3 style={{ marginBottom: "15px" }}>Category</h3>

      <button
        style={{
          ...buttonStyle,
          background: category === "all" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setCategory("all")}
      >
        All
      </button>

      <button
        style={{
          ...buttonStyle,
          background: category === "starter" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setCategory("starter")}
      >
        Starter
      </button>

      <button
        style={{
          ...buttonStyle,
          background: category === "main" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setCategory("main")}
      >
        Main
      </button>

      <button
        style={{
          ...buttonStyle,
          background: category === "sides" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setCategory("sides")}
      >
        Sides
      </button>

      <button
        style={{
          ...buttonStyle,
          background: category === "desert" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setCategory("desert")}
      >
        Desert
      </button>

      <br />
      <br />

      <h3 style={{ marginBottom: "15px" }}>Diet</h3>

      <button
        style={{
          ...buttonStyle,
          background: diet === "all" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setDiet("all")}
      >
        All
      </button>

      <button
        style={{
          ...buttonStyle,
          background: diet === "veg" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setDiet("veg")}
      >
        Veg
      </button>

      <button
        style={{
          ...buttonStyle,
          background: diet === "nonveg" ? "#f97316" : "#2a2a2a",
        }}
        onClick={() => setDiet("nonveg")}
      >
        Non-Veg
      </button>

      <br />
      <br />

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            flex: "1",
            minWidth: "250px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #444",
            background: "#121212",
            color: "white",
          }}
        />

        <button
          onClick={() => setSearch(searchText)}
          style={{
            padding: "12px 24px",
            background: "#f97316",
            color: "white",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Search
        </button>
      </div>
    </div>
  );
}

export default FilterBar;