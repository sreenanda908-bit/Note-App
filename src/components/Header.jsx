function Header({ search, setSearch }) {
  return (
    <header className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">

      <h1 className="text-3xl font-bold text-gray-800">
        My Notes
      </h1>

      <div className="bg-white border rounded-xl px-4 py-3 w-full sm:w-96 shadow-sm">

        <input
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="outline-none w-full"
        />

      </div>

    </header>
  );
}

export default Header;