function EmptyState({ onAddClick }) {

  return (
    <div className="empty-state">

      <div className="empty-icon">
        ↗
      </div>

      <h2>Your library is empty</h2>

      <p>
        Start building your personal collection
        of useful links.
      </p>

      <button
        className="add-btn"
        onClick={onAddClick}
      >
        + Add Your First Link
      </button>

    </div>
  );

}

export default EmptyState;
