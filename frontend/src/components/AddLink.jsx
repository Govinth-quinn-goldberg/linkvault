
import { useState } from "react";

function AddLink({ onClose, onSave }) {

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [keywords, setKeywords] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newLink = {
      id: Date.now(),
      title,
      url,
      description,
      category,
      keywords: keywords.split(",").map(word => word.trim()).filter(word => word !== ""),
      favourite: false
    };

    onSave(newLink);
    onClose();
  }

  return (
    <div className="modal-overlay">
      <div className="modal">

        <div className="modal-header">
          <h2>Add New Link</h2>
          <button onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>URL</label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            required
          />

          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />

          <label>Keywords</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="React, JavaScript, Frontend"
          />

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="add-btn">
              Save Link
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddLink;
