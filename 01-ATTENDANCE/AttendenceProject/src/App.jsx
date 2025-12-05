import { useState } from 'react';
import { Header, Stats, Cards, Search } from './components/';
import { initialStudents } from './data/students';


const App = () => {
    const [estudiantes, setEstudiantes] = useState(initialStudents.map(estudiante => ({
        ...estudiante, estado: "Present"
    })))

const estados = [estudiantes.length, estudiantes.filter(estudiante => estudiante.estado==="Present").length,
        estudiantes.filter(estudiante => estudiante.estado==="Absent").length,
        estudiantes.filter(estudiante => estudiante.estado==="Late").length]

const cambiarEstado = (id, nuevoEstado) => {
    setEstudiantes(anterior =>
        anterior.map(estudiante => {
            if (estudiante.id !== id) return estudiante
            return {
                ...estudiante, estado: nuevoEstado
            }
        })
    )
}

return (
 <>
    <Header />
    <main className="w-full mx-auto px-4">
        <Stats estados={estados} />

        <Search />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {estudiantes.map((estudiante) => (
                <Cards
                    estudiante={estudiante}
                    key={estudiante.id}
                    cambiarEstado={cambiarEstado}
                />
            ))}
        </div>
    </main>
</>

)
}
export default App