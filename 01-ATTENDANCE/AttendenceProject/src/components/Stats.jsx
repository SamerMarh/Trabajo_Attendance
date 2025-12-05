export const Stats = ({ estados }) => {
    const [ total, presentes, ausentes, tarde ] = estados;
    return (
        <section className="grid grid-cols-1 sm:grid-cols-4 gap-4 w-full mt-6">
            
            <div className="bg-white shadow-md rounded-xl p-5 text-center">
                <p className="text-gray-500 text-sm">Total Students</p>
                <p className="text-3xl font-semibold">{total}</p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-5 text-center">
                <p className="text-gray-500 text-sm">Present</p>
                <p className="text-3xl font-semibold text-green-600">{presentes}</p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-5 text-center">
                <p className="text-gray-500 text-sm">Absent</p>
                <p className="text-3xl font-semibold text-red-600">{ausentes}</p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-5 text-center">
                <p className="text-gray-500 text-sm">Late</p>
                <p className="text-3xl font-semibold text-yellow-500">{tarde}</p>
            </div>

        </section>
    );
};