// Punto de entrada: este archivo arranca React.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Busca el <div id="root"> de index.html y dibuja ahí el componente <App />.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
