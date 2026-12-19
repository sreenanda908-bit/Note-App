function NoteCard({
  note,
  onEdit,
  onDelete,
  onArchive,
  onPin,
  selected,
  onSelect
}) {
  return (
    <div
      className={`${note.color} border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition`}
    >

      <div className="flex justify-between items-start">

        <div className="flex items-start gap-2">

          <input
            type="checkbox"
            checked={selected}
            onChange={() => onSelect(note.id)}
            className="mt-1"
          />

          <div>
            <h3 className="font-bold text-lg break-words">
              {note.title || "Untitled"}
            </h3>

            {note.tag && (
              <span className="text-xs bg-white/70 px-2 py-1 rounded-full">
                {note.tag}
              </span>
            )}
          </div>

        </div>

        <button
          onClick={() => onPin(note.id)}
          className="text-sm font-medium text-gray-600 hover:text-yellow-700"
        >
          {note.pinned ? "Unpin" : "Pin"}
        </button>

      </div>

      <p className="mt-4 text-gray-700 whitespace-pre-wrap break-words min-h-16">
        {note.content}
      </p>

      <div className="mt-5 text-xs text-gray-500 space-y-1">

        <p>
          Created: {new Date(note.createdAt).toLocaleString()}
        </p>

        <p>
          Updated: {new Date(note.updatedAt).toLocaleString()}
        </p>

      </div>

      <div className="flex items-center justify-end gap-4 mt-5 pt-3 border-t border-black/10">

        {!note.archived && (
          <button
            onClick={() => onEdit(note)}
            className="text-blue-600 hover:underline"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onArchive(note.id)}
          className="text-purple-600 hover:underline"
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>

        <button
          onClick={() => onDelete(note.id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default NoteCard;