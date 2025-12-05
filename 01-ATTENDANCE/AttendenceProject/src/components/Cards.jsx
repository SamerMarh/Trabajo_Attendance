export const Cards = ({ estudiante, cambiarEstado }) => {
    const { id, name, email, image, estado } = estudiante;

    const colorEstado = {
        Present: "bg-green-100 text-green-600",
        Absent: "bg-red-100 text-red-600",
        Late: "bg-yellow-100 text-yellow-600",
    };
    return (
        <section className="w-full">
            <div className="bg-white shadow-md rounded-xl p-4 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <img
                            alt={name}
                            src={image}
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                            <p className="font-semibold text-gray-800">{name}</p>
                            <p className="text-sm text-gray-500">ID: {id}</p>
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorEstado[estado]}`}>
                        {estado}
                    </span>
                </div>
                <div className="flex justify-between gap-2">
                    <button
                        type="button"
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium"
                        onClick={() => cambiarEstado(id, "Present")}
                    >
                        Present
                    </button>
                    <button
                        type="button"
                        className="w-full bg-red-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium"
                        onClick={() => cambiarEstado(id, "Absent")}
                    >
                        Absent
                    </button>
                    <button
                        type="button"
                        className="w-full bg-yellow-200 hover:bg-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium"
                        onClick={() => cambiarEstado(id, "Late")}
                    >
                        Late
                    </button>
                </div>
            </div>
        </section>
    );
};