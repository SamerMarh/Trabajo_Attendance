export const Header = () => {
  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-blue-600 text-4xl">
          school
        </span>
        <h1 className="text-2xl font-semibold text-gray-800">
          Attendance Dashboard
        </h1>
      </div>

      <button className="bg-white shadow p-2 rounded-full">
        <span className="material-symbols-outlined text-gray-700">person</span>
      </button>
    </header>
  );
};
