
import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import EmptyState from "./components/EmptyState";
import AddLink from "./components/AddLink";

function App() {

  const [showModal, setShowModal] = useState(false);

  // Stores all bookmarks
  const [links, setLinks] = useState([]);

  // Adds a new bookmark
  function addLink(newLink) {
    setLinks([...links, newLink]);
  }

  return (
    <div className="app">

      <Sidebar />

      <main className="main">

        <Header onAddClick={() => setShowModal(true)} />

        <section className="content">

          <h1>My Library</h1>

          <p className="subtitle">
            Your personal collection of useful links.
          </p>

          {links.length === 0 ? (
            <EmptyState onAddClick={() => setShowModal(true)} />
          ) : (
            <div className="bookmark-grid">

              {links.map((link) => (
                <div className="bookmark-card" key={link.id}>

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

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

      {showModal && (
        <AddLink
          onClose={() => setShowModal(false)}
          onSave={addLink}
        />
      )}

    </div>
  );
}

export default App;
