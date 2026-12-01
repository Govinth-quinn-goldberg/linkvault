// function Sidebar() {

//   return (
//     <aside className="sidebar">

//       <h2 className="logo">
//         LinkVault<span>.</span>
//       </h2>

//       <p className="menu-title">LIBRARY</p>

//       <div className="menu-item active">
//         All Links
//       </div>

//       <div className="menu-item">
//         Favourites
//       </div>

//       <p className="menu-title">CATEGORIES</p>

//     </aside>
//   );

// }

// export default Sidebar;

function Sidebar({ categories, selectedCategory, onSelectCategory }) {

  return (
    <aside className="sidebar">

      <h2 className="logo">
        LinkVault<span>.</span>
      </h2>

      <p className="menu-title">LIBRARY</p>

      <div
        className={`menu-item ${selectedCategory === "All Links" ? "active" : ""}`}
        onClick={() => onSelectCategory("All Links")}
      >
        All Links
      </div>

      <div
        className={`menu-item ${selectedCategory === "Favourites" ? "active" : ""}`}
        onClick={() => onSelectCategory("Favourites")}
      >
        Favourites
      </div>

      <p className="menu-title">CATEGORIES</p>

      {categories.map(category => (

        <div
          className={`menu-item ${selectedCategory === category ? "active" : ""}`}
          key={category}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </div>

      ))}

    </aside>
  );
}

export default Sidebar;
