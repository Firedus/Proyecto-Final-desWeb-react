import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RutaProtegida({ rol, children }) {
  const { sesion, perfil, cargando } = useAuth();

  if (cargando) {
    return (
      <main id="principal" className="principal">
        <div className="contenedor pila">
          <p>Cargando…</p>
        </div>
      </main>
    );
  }

  if (!sesion) {
    return <Navigate to="/login" replace />;
  }

  if (rol && perfil?.rol !== rol) {
    return <Navigate to="/" replace />;
  }

  return children;
}
