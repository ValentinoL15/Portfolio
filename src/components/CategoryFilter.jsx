// CategoryFilter: la fila de botones para filtrar por categoría.
// No guarda nada por sí mismo: recibe la categoría elegida desde App
// y, cuando hacés clic, le avisa a App con la función onCambiar.
export default function CategoryFilter({ opciones, seleccionada, conteo, onCambiar }) {
  return (
    <div className="filter" role="group" aria-label="Filtrar por categoría">
      {opciones.map((opcion) => (
        <button
          key={opcion}
          type="button"
          className={opcion === seleccionada ? 'chip active' : 'chip'}
          aria-pressed={opcion === seleccionada}
          onClick={() => onCambiar(opcion)}
        >
          {opcion}
          <span className="chip-count">{conteo[opcion] ?? 0}</span>
        </button>
      ))}
    </div>
  )
}
