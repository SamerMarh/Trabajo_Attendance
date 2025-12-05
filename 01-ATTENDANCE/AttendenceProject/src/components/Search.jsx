export const Search = () => {
  return (
    <section className="mt-4">
      <div className="bg-white p-3 rounded-2xl shadow flex items-center gap-3">
        <span className="material-symbols-outlined text-gray-500">
          search
        </span>
        <input
          type="text"
          className="w-full outline-none text-gray-700"
          placeholder="Buscar estudiante"
        />
      </div>
    </section>
  );
};
