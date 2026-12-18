// Header: la cabecera con tu nombre, tu rol, una breve presentación
// y los links de contacto. Los textos salen de src/data/profile.json.
export default function Header({ profile }) {
  return (
    <header className="hero">
      <div className="container">
        <p className="eyebrow">{profile.rol}</p>
        <h1>{profile.nombre}</h1>
        <p className="bio">{profile.bio}</p>

        <div className="hero-links">
          <a className="btn btn-primary" href="#proyectos">
            Ver proyectos
          </a>
          {/* Cada link solo aparece si completaste ese dato en profile.json */}
          {profile.github && (
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          {profile.email && (
            <a className="btn" href={`mailto:${profile.email}`}>
              Email
            </a>
          )}
        </div>
      </div>
    </header>
  )
}
