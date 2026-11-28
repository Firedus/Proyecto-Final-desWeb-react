import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function IconoVacantes() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="13" rx="2"></rect>
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"></path>
    </svg>
  );
}

function IconoSolicitudes() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="3" width="14" height="18" rx="2"></rect>
      <path d="M9 8h6M9 12h6M9 16h4"></path>
    </svg>
  );
}

function IconoEntrar() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"></circle>
      <path d="M4 21a8 8 0 0 1 16 0"></path>
    </svg>
  );
}

function IconoCrearCuenta() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="8" r="4"></circle>
      <path d="M2.5 21a7.5 7.5 0 0 1 15 0M19 8v6M16 11h6"></path>
    </svg>
  );
}

function IconoEmpresa() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="1"></rect>
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"></path>
    </svg>
  );
}

function IconoTelefono() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path>
    </svg>
  );
}

function IconoSolicitudesRecibidas() {
  return (
    <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3.5"></circle>
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"></path>
    </svg>
  );
}

export default function Encabezado() {
  const { sesion, perfil, cerrarSesion } = useAuth();
  const location = useLocation();
  const rol = perfil?.rol;

  function esPaginaActual(ruta) {
    if (ruta === '/') {
      return location.pathname === '/' || location.pathname.startsWith('/vacantes/');
    }
    return location.pathname.startsWith(ruta);
  }

  return (
    <header className="encabezado">
      <div className="ayuda">
        <div className="contenedor ayuda__interior">
          <IconoTelefono />
          <p className="ayuda__texto">
            ¿Necesitas ayuda? Llama a AMAC y una persona te atiende:
            <strong className="ayuda__telefono">(81) 0000 0000</strong>
          </p>
          <a className="boton boton--primario" href="tel:+528100000000">Llamar ahora</a>
        </div>
      </div>
      <div className="contenedor encabezado__barra">
        <Link className="logo" to="/">
          <img className="logo__imagen" src="/img/logo-amac.svg" alt="AMAC, Bolsa de Trabajo. Ir al inicio" width="230" height="48" />
        </Link>

        <nav className="navegacion" aria-label="Navegación principal">
          <ul className="navegacion__lista">
            {/* Navegación para candidato con sesión */}
            {sesion && rol === 'candidato' && (
              <>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/" {...(esPaginaActual('/') && !esPaginaActual('/mis-solicitudes') ? { 'aria-current': 'page' } : {})}>
                    <IconoVacantes /><span>Vacantes</span>
                  </Link>
                </li>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/mis-solicitudes" {...(esPaginaActual('/mis-solicitudes') ? { 'aria-current': 'page' } : {})}>
                    <IconoSolicitudes /><span>Mis solicitudes</span>
                  </Link>
                </li>
              </>
            )}

            {/* Navegación para empresa con sesión */}
            {sesion && rol === 'empresa' && (
              <>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/empresa/vacantes" {...(esPaginaActual('/empresa/vacantes') ? { 'aria-current': 'page' } : {})}>
                    <IconoVacantes /><span>Mis vacantes</span>
                  </Link>
                </li>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/empresa/solicitudes" {...(esPaginaActual('/empresa/solicitudes') ? { 'aria-current': 'page' } : {})}>
                    <IconoSolicitudesRecibidas /><span>Solicitudes recibidas</span>
                  </Link>
                </li>
              </>
            )}

            {/* Navegación sin sesión */}
            {!sesion && (
              <>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/" {...(esPaginaActual('/') ? { 'aria-current': 'page' } : {})}>
                    <IconoVacantes /><span>Vacantes</span>
                  </Link>
                </li>
                <li className="navegacion__item">
                  <Link className="navegacion__enlace" to="/login" {...(esPaginaActual('/login') ? { 'aria-current': 'page' } : {})}>
                    <IconoEntrar /><span>Entrar</span>
                  </Link>
                </li>
                <li className="navegacion__item solo-escritorio">
                  <Link className="navegacion__enlace" to="/registro" {...(esPaginaActual('/registro') ? { 'aria-current': 'page' } : {})}>
                    <IconoCrearCuenta /><span>Crear cuenta</span>
                  </Link>
                </li>
                <li className="navegacion__item solo-escritorio">
                  <Link className="navegacion__enlace" to="/registro-empresa" {...(esPaginaActual('/registro-empresa') ? { 'aria-current': 'page' } : {})}>
                    <IconoEmpresa /><span>Soy empresa</span>
                  </Link>
                </li>
              </>
            )}

            <li className="navegacion__item navegacion__item--ayuda solo-movil">
              <a className="navegacion__enlace" href="tel:+528100000000">
                <IconoTelefono /><span>Ayuda</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="sesion">
          {sesion ? (
            <>
              <p className="sesion__usuario solo-escritorio">
                Hola, {perfil?.nombre || 'Usuario'}
              </p>
              <button className="boton boton--secundario boton--chico" type="button" onClick={cerrarSesion}>
                Salir
              </button>
            </>
          ) : (
            <Link className="boton boton--secundario boton--chico solo-movil" to="/registro">
              Crear cuenta
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
