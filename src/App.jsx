import { useState,useEffect } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import NoteCard from "./components/NoteCard";
import NoteForm from "./components/NoteForm";

import { getNotes, saveNotes } from "./utils/storage";

function App() {

  // Notes state
  const [notes, setNotes] = useState(getNotes);

  // Search state
  const [search, setSearch] = useState("");

  // Page state
  const [page, setPage] = useState("notes");

  // Category state
  const [category, setCategory] = useState("All");

  // Form state
  const [showForm, setShowForm] = useState(false);
  const [editNote, setEditNote] = useState(null);

  // Sorting state
  const [sort, setSort] = useState("newest");

  // Bulk selection state
  const [selectedNotes, setSelectedNotes] = useState([]);

  // Save notes to localStorage
  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  // Get categories
  const categories = [
    ...new Set(
      notes
        .map((note) => note.tag)
        .filter(Boolean)
    )
  ];

  // Create and update notes
  function handleSave(noteData) {

    const duplicate = notes.some((note) => {

      return (
        note.id !== noteData.id &&
        note.title.toLowerCase() ===
          noteData.title.toLowerCase() &&
        note.content.toLowerCase() ===
          noteData.content.toLowerCase()
      );

    });

    if (duplicate) {
      return false;
    }

    if (noteData.id) {

      setNotes((prev) =>
        prev.map((note) =>
          note.id === noteData.id
            ? {
                ...note,
                ...noteData,
                updatedAt: new Date().toISOString()
              }
            : note
        )
      );

    } else {

      const newNote = {
        ...noteData,
        id: crypto.randomUUID(),
        pinned: false,
        archived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      setNotes((prev) => [newNote, ...prev]);

    }

    return true;
  }

  // Delete note
  function deleteNote(id) {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this note?"
    );

    if (!confirmDelete) return;

    setNotes((prev) =>
      prev.filter((note) => note.id !== id)
    );

    setSelectedNotes((prev) =>
      prev.filter((noteId) => noteId !== id)
    );
  }

  // Edit note
  function handleEdit(note) {
    setEditNote(note);
    setShowForm(true);
  }

  // Archive and unarchive
  function toggleArchive(id) {

    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              archived: !note.archived,
              updatedAt: new Date().toISOString()
            }
          : note
      )
    );

  }

  // Pin and unpin
  function togglePin(id) {

    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned: !note.pinned,
              updatedAt: new Date().toISOString()
            }
          : note
      )
    );

  }

  // Select and deselect
  function toggleSelect(id) {

    setSelectedNotes((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );

  }

  // Bulk delete
  function bulkDelete() {

    if (selectedNotes.length === 0) return;

    const confirmDelete = window.confirm(
      `Delete ${selectedNotes.length} selected notes?`
    );

    if (!confirmDelete) return;

    setNotes((prev) =>
      prev.filter(
        (note) => !selectedNotes.includes(note.id)
      )
    );

    setSelectedNotes([]);

  }

  // Search, filter and sort
  const visibleNotes = notes

    .filter((note) =>
      page === "archive"
        ? note.archived
        : !note.archived
    )

    .filter((note) =>
      category === "All" || page === "archive"
        ? true
        : note.tag === category
    )

    .filter((note) => {

      const searchText = search.toLowerCase();

      return (
        note.title.toLowerCase().includes(searchText) ||
        note.content.toLowerCase().includes(searchText) ||
        note.tag.toLowerCase().includes(searchText)
      );

    })

    .sort((a, b) => {

      if (a.pinned !== b.pinned) {
        return Number(b.pinned) - Number(a.pinned);
      }

      if (sort === "newest") {
        return new Date(b.updatedAt) -
          new Date(a.updatedAt);
      }

      if (sort === "oldest") {
        return new Date(a.createdAt) -
          new Date(b.createdAt);
      }

      if (sort === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sort === "color") {
        return a.color.localeCompare(b.color);
      }

      return 0;

    });

  // Open create form
  function openCreateForm() {
    setEditNote(null);
    setShowForm(true);
  }

  return (

    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      <div className="max-w-7xl mx-auto">

        <Header
          search={search}
          setSearch={setSearch}
        />

        <div className="flex flex-col md:flex-row gap-8">

          <Sidebar
            page={page}
            setPage={setPage}
            category={category}
            setCategory={setCategory}
            categories={categories}
          />

          <main className="flex-1 min-w-0">

            <div className="flex flex-wrap justify-between items-center gap-3 mb-6">

              <div>

                <h2 className="text-2xl font-bold text-gray-800">
                  {page === "archive"
                    ? "Archived Notes"
                    : category === "All"
                      ? "All Notes"
                      : category}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  {visibleNotes.length} notes
                </p>

              </div>

              {page === "notes" && (
                <button
                  onClick={openCreateForm}
                  className="bg-yellow-400 hover:bg-yellow-500 px-5 py-3 rounded-xl font-semibold"
                >
                  + Create Note
                </button>
              )}

            </div>

            {/* Sorting */}

            <div className="flex justify-end mb-6">

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border bg-white rounded-lg p-2 outline-none"
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title</option>
                <option value="color">Color</option>
              </select>

            </div>

            {/* Bulk delete */}

            {selectedNotes.length > 0 && (

              <div className="flex justify-between items-center bg-red-50 border border-red-200 p-4 rounded-xl mb-5">

                <p>
                  {selectedNotes.length} notes selected
                </p>

                <button
                  onClick={bulkDelete}
                  className="text-red-600 font-semibold"
                >
                  Delete selected
                </button>

              </div>

            )}

            {/* Notes grid */}

            {visibleNotes.length > 0 ? (

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

                {visibleNotes.map((note) => (

                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEdit}
                    onDelete={deleteNote}
                    onArchive={toggleArchive}
                    onPin={togglePin}
                    selected={selectedNotes.includes(note.id)}
                    onSelect={toggleSelect}
                  />

                ))}

              </div>

            ) : (

              <div className="flex flex-col items-center justify-center py-24 text-center">

                <h3 className="text-xl font-bold text-gray-700">
                  No notes found
                </h3>

                <p className="text-gray-500 mt-2">
                  Create your first note and keep your ideas organized.
                </p>

                {page === "notes" && (
                  <button
                    onClick={openCreateForm}
                    className="mt-5 bg-yellow-400 px-5 py-3 rounded-xl font-semibold"
                  >
                    Create your first note
                  </button>
                )}

              </div>

            )}

          </main>

        </div>

      </div>

      {/* Create and Edit Form */}

      {showForm && (

        <NoteForm
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditNote(null);
          }}
          editNote={editNote}
        />

      )}

    </div>

  );
}

export default App;