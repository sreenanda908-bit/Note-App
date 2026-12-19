function Sidebar({
  page,
  setPage,
  category,
  setCategory,
  categories
}) {
  return (
    <aside className="w-full md:w-56 shrink-0">

      <div className="space-y-2">

        <button
          onClick={() => {
            setPage("notes");
            setCategory("All");
          }}
          className={`w-full text-left p-3 rounded-xl ${
            page === "notes"
              ? "bg-yellow-100 font-semibold"
              : "hover:bg-gray-100"
          }`}
        >
          Notes
        </button>

        <button
          onClick={() => {
            setPage("archive");
            setCategory("All");
          }}
          className={`w-full text-left p-3 rounded-xl ${
            page === "archive"
              ? "bg-yellow-100 font-semibold"
              : "hover:bg-gray-100"
          }`}
        >
          Archive
        </button>

        <div className="pt-5">

          <p className="text-sm font-semibold text-gray-500 mb-3">
            CATEGORIES
          </p>

          <button
            onClick={() => {
              setPage("notes");
              setCategory("All");
            }}
            className="w-full text-left p-3 rounded-xl hover:bg-gray-100"
          >
            All Categories
          </button>

          {categories.map((item) => (
            <button
              key={item}
              onClick={() => {
                setPage("notes");
                setCategory(item);
              }}
              className={`w-full text-left p-3 rounded-xl ${
                category === item
                  ? "bg-yellow-100"
                  : "hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;