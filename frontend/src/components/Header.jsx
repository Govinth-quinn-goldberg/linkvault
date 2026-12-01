function Header({ onAddClick }) {

  return (
    <header className="topbar">

      <input
        type="text"
        placeholder="Search your bookmarks..."
      />

      <button
        className="add-btn"
        onClick={onAddClick}
      >
        + Add Link
      </button>

    </header>
  );

}

export default Header;