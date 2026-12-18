// ProjectCard: la tarjeta de UN proyecto. Recibe un objeto del archivo
// src/data/projects.json y muestra sus datos. Los campos opcionales
// (detalles, resultados, demo, nota) solo se muestran si existen.
export default function ProjectCard({ project }) {
  const {
    titulo,
    categoria,
    descripcion,
    detalles,
    tecnologias = [],
    resultados = [],
    repo,
    demo,
    nota,
  } = project

  // Clase CSS distinta según la categoría, para darle un color propio a la etiqueta.
  const claseCategoria =
    categoria === 'Machine Learning' ? 'badge badge-ml' : 'badge badge-data'

  return (
    <article className="card">
      <span className={claseCategoria}>{categoria}</span>
      <h3>{titulo}</h3>
      <p className="desc">{descripcion}</p>
      {detalles && <p className="details">{detalles}</p>}

      {resultados.length > 0 && (
        <dl className="metrics">
          {resultados.map((r) => (
            <div className="metric" key={r.metrica}>
              <dt>{r.metrica}</dt>
              <dd>{r.valor}</dd>
              {r.detalle && <small>{r.detalle}</small>}
            </div>
          ))}
        </dl>
      )}

      <ul className="tags" aria-label="Tecnologías">
        {tecnologias.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      {nota && <p className="note">{nota}</p>}

      <div className="card-links">
        {repo && (
          <a className="btn btn-primary" href={repo} target="_blank" rel="noreferrer">
            Código en GitHub
          </a>
        )}
        {demo && (
          <a className="btn" href={demo} target="_blank" rel="noreferrer">
            Ver demo
          </a>
        )}
      </div>
    </article>
  )
}
