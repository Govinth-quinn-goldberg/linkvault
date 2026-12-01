// import { useState } from "react";
// import "./App.css";
// import Sidebar from "./components/Sidebar";
// import Header from "./components/Header";
// import EmptyState from "./components/EmptyState";
// import AddLink from "./components/AddLink";
// function App() {
//   const [showModal, setShowModal] = useState(false);
//   // Stores all bookmarks
//   const [links, setLinks] = useState([]);
//   // Adds a new bookmark
//   function addLink(newLink) {
//     setLinks([...links, newLink]);
//   }
//   return (
//     <div className="app">
//       <Sidebar />
//       <main className="main">
//         <Header onAddClick={() => setShowModal(true)} />
//         <section className="content">
//           <h1>My Library</h1>
//           <p className="subtitle">
//             Your personal collection of useful links.
//           </p>
//           {links.length === 0 ? (
//             <EmptyState onAddClick={() => setShowModal(true)} />
//           ) : (
//             <div className="bookmark-grid">
//               {links.map((link) => (
//                 <div className="bookmark-card" key={link.id}>
//                   <h3>{link.title}</h3>
//                   <a href={link.url} target="_blank" rel="noreferrer">
//                     {link.url}
//                   </a>
//                   <p>{link.description}</p>
//                   <span>{link.category || "Uncategorized"}</span>
//                   <div className="keywords">
//                     {link.keywords.map((word, index) => (
//                       <span key={index}>{word}</span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </section>
//       </main>
//       {showModal && (
//         <AddLink
//           onClose={() => setShowModal(false)}
//           onSave={addLink}
//         />
//       )}
//     </div>
//   );
// }
// export default App;


import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import EmptyState from "./components/EmptyState";
import AddLink from "./components/AddLink";

import Loadingscreen from "./components/Loadingscreen";

const API_URL = "http://localhost:5000/api/bookmarks";

function App() {
  const [showModal, setShowModal] = useState(false);
  const [links, setLinks] = useState([]);
  const [editingLink, setEditingLink] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All Links");
  const [sortOrder, setSortOrder] = useState("newest");

  // Fetch bookmarks when the page loads
  useEffect(() => {
    async function fetchLinks() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        if (!response.ok) {
          throw new Error("Failed to fetch bookmarks");
        }

        setLinks(data);

      } catch (error) {
        console.error(error);
        alert("Could not load bookmarks");
      }
    }

    fetchLinks();
  }, []);

  // Get unique categories
  const categories = [
    ...new Set(links.map(link => link.category || "Uncategorized"))
  ];

  // Filter bookmarks
  let filteredLinks = links;

  if (selectedCategory === "Favourites") {
    filteredLinks = links.filter(link => link.favourite);
  } else if (selectedCategory !== "All Links") {
    filteredLinks = links.filter(
      link => (link.category || "Uncategorized") === selectedCategory
    );
  }

  // Sort bookmarks
  filteredLinks = [...filteredLinks].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortOrder === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }

    return a.title.localeCompare(b.title);
  });

  // Add or edit a bookmark
  async function handleSave(linkData) {
    const isEditing = editingLink !== null;

    try {
      const response = await fetch(
        isEditing ? `${API_URL}/${editingLink._id}` : API_URL,
        {
          method: isEditing ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(linkData)
        }
      );

      const savedLink = await response.json();

      if (!response.ok) {
        throw new Error(savedLink.message || "Failed to save bookmark");
      }

      if (isEditing) {
        setLinks(current =>
          current.map(link =>
            link._id === savedLink._id ? savedLink : link
          )
        );
      } else {
        setLinks(current => [...current, savedLink]);
      }

      setShowModal(false);
      setEditingLink(null);

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  // Open edit form
  function editLink(link) {
    setEditingLink(link);
    setShowModal(true);
  }

  // Delete a bookmark
  async function deleteLink(id) {
    if (!window.confirm("Delete this bookmark?")) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete bookmark");
      }

      setLinks(current =>
        current.filter(link => link._id !== id)
      );

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  // Add or remove favourite
  async function toggleFavourite(link) {
    try {
      const response = await fetch(`${API_URL}/${link._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          favourite: !link.favourite
        })
      });

      const updatedLink = await response.json();

      if (!response.ok) {
        throw new Error("Could not update favourite");
      }

      setLinks(current =>
        current.map(item =>
          item._id === updatedLink._id ? updatedLink : item
        )
      );

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  }

  // Open empty form
  function openAddModal() {
    setEditingLink(null);
    setShowModal(true);
  }
  if (isLoading) {
  return (
    <Loadingscreen onFinish={() => setIsLoading(false)} />
  );
}
  return (
    <div className="app">

      <Sidebar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="main">

        <Header onAddClick={openAddModal} />

        <section className="content">

          <h1>
            {selectedCategory === "All Links"
              ? "My Library"
              : selectedCategory}
          </h1>

          <p className="subtitle">
            Your personal collection of useful links.
          </p>

          {/* Sorting */}
          <div className="sort-controls">
            <label>Sort by:</label>

            <select
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="az">A - Z</option>
            </select>
          </div>

          {filteredLinks.length === 0 ? (
            <EmptyState onAddClick={openAddModal} />
          ) : (

            <div className="bookmark-grid">

              {filteredLinks.map(link => (

                <div className="bookmark-card" key={link._id}>

                  <h3>{link.title}</h3>

                  <a href={link.url} target="_blank" rel="noreferrer">
                    {link.url}
                  </a>

                  <p>{link.description}</p>

                  <span>{link.category || "Uncategorized"}</span>

                  <div className="keywords">
                    {link.keywords.map((word, index) => (
                      <span key={index}>{word}</span>
                    ))}
                  </div>

                  <div className="bookmark-actions">

                    <button onClick={() => toggleFavourite(link)}>
                      {link.favourite ? "★ Favourited" : "☆ Favourite"}
                    </button>

                    <button onClick={() => editLink(link)}>
                      Edit
                    </button>

                    <button onClick={() => deleteLink(link._id)}>
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>
          )}

        </section>

      </main>

      {showModal && (
        <AddLink
          key={editingLink ? editingLink._id : "new"}
          onClose={() => {
            setShowModal(false);
            setEditingLink(null);
          }}
          onSave={handleSave}
          initialData={editingLink}
        />
      )}

    </div>
  );
}

export default App;
