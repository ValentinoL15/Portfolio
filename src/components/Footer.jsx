// Footer: el pie de página. El año se calcula solo.
export default function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {profile.nombre} · Hecho con React y Vite
        </p>
      </div>
    </footer>
  )
}
