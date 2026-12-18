// App: el componente principal. Junta todas las partes de la página
// y guarda qué categoría está elegida en el filtro.
import { useState } from 'react'
import projects from './data/projects.json'
import profile from './data/profile.json'
import Header from './components/Header.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import Footer from './components/Footer.jsx'

// Categorías que siempre aparecen en el filtro, aunque todavía no haya
// proyectos de esa categoría. Si en el JSON usás otra categoría nueva,
// se agrega sola al final (ver más abajo).
const CATEGORIAS_BASE = ['Machine Learning', 'Análisis de datos']
const TODOS = 'Todos'

export default function App() {
  // useState guarda un valor que, cuando cambia, hace que React vuelva
  // a dibujar la página. Arranca mostrando "Todos".
  const [categoria, setCategoria] = useState(TODOS)

  // Lista de categorías: las base + cualquier otra que aparezca en los datos.
  const categoriasDeDatos = projects.map((p) => p.categoria)
  const categorias = [...new Set([...CATEGORIAS_BASE, ...categoriasDeDatos])]

  // Cuántos proyectos hay en cada categoría (para mostrar el número en el botón).
  const conteo = { [TODOS]: projects.length }
  for (const c of categorias) {
    conteo[c] = projects.filter((p) => p.categoria === c).length
  }

  // Los proyectos que se ven según el filtro elegido.
  const visibles =
    categoria === TODOS
      ? projects
      : projects.filter((p) => p.categoria === categoria)

  return (
    <>
      <Header profile={profile} />

      <main className="container" id="proyectos">
        <div className="section-head">
          <h2>Proyectos</h2>
          <CategoryFilter
            opciones={[TODOS, ...categorias]}
            seleccionada={categoria}
            conteo={conteo}
            onCambiar={setCategoria}
          />
        </div>

        {visibles.length > 0 ? (
          <div className="grid">
            {visibles.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        ) : (
          <p className="empty">
            Todavía no hay proyectos de <strong>{categoria}</strong>. ¡Pronto!
          </p>
        )}
      </main>

      <Footer profile={profile} />
    </>
  )
}
