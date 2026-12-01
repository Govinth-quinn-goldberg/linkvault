function Sidebar() {

  return (
    <aside className="sidebar">

      <h2 className="logo">
        LinkVault<span>.</span>
      </h2>

      <p className="menu-title">LIBRARY</p>

      <div className="menu-item active">
        All Links
      </div>

      <div className="menu-item">
        Favourites
      </div>

      <p className="menu-title">CATEGORIES</p>

    </aside>
  );

}

export default Sidebar;