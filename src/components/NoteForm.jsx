import { useState, useEffect } from "react";
import ColorPicker from "./ColorPicker";

function NoteForm({ onSave, onClose, editNote }) {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [color, setColor] = useState("bg-white");
  const [tag, setTag] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editNote) {
      setTitle(editNote.title);
      setContent(editNote.content);
      setColor(editNote.color);
      setTag(editNote.tag || "");
    }
  }, [editNote]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!content.trim()) {
      setError("Content cannot be empty!");
      return;
    }

    if (title.trim().length > 100) {
      setError("Title must be within 100 characters!");
      return;
    }

    if (content.trim().length > 5000) {
      setError("Content must be within 5000 characters!");
      return;
    }

    if (tag.trim().length > 30) {
      setError("Category must be within 30 characters!");
      return;
    }

    const saved = onSave({
      id: editNote?.id,
      title: title.trim(),
      content: content.trim(),
      color,
      tag: tag.trim(),
    });

    if (!saved) {
      setError("This note already exists!");
      return;
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">

      <form
        onSubmit={handleSubmit}
        className={`${color} w-full max-w-lg rounded-2xl p-6 shadow-xl space-y-4`}
      >

        <div className="flex justify-between items-center">

          <h2 className="text-xl font-bold">
            {editNote ? "Edit Note" : "Create Note"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-600 hover:text-red-600"
          >
            Close
          </button>

        </div>

        <div>
          <input
            type="text"
            placeholder="Title (optional)"
            value={title}
            maxLength={100}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border rounded-lg outline-none"
          />

          <p className="text-xs text-gray-500 text-right mt-1">
            {title.length}/100
          </p>
        </div>

        <div>
          <textarea
            placeholder="Write your note here..."
            value={content}
            maxLength={5000}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-40 p-3 border rounded-lg outline-none resize-none"
          />

          <p className="text-xs text-gray-500 text-right mt-1">
            {content.length}/5000
          </p>
        </div>

        <input
          type="text"
          placeholder="Category (optional)"
          value={tag}
          maxLength={30}
          onChange={(e) => setTag(e.target.value)}
          className="w-full p-3 border rounded-lg outline-none"
        />

        <div>
          <p className="font-medium mb-3">
            Choose note color
          </p>

          <ColorPicker
            color={color}
            setColor={setColor}
          />
        </div>

        {error && (
          <p className="text-red-600 text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-gray-900 text-white p-3 rounded-xl hover:bg-gray-700"
        >
          {editNote ? "Update Note" : "Add Note"}
        </button>

      </form>

    </div>
  );
}

export default NoteForm;