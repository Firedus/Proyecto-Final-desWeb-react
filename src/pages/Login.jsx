import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    setCargando(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: correo,
      password: contrasena,
    });

    if (authError) {
      setError('Correo o contraseña incorrectos.');
      setCargando(false);
      return;
    }

    navigate('/');
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <div className="acceso">
          <aside className="bienvenida">
            <h2>Una bolsa de trabajo pensada para ti</h2>
            <ul className="lista-check">
              <li>
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"></path></svg>
                <span>Encuentra trabajo cerca de tu casa.</span>
              </li>
              <li>
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"></path></svg>
                <span>Postúlate con un solo botón.</span>
              </li>
              <li>
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-10"></path></svg>
                <span>Una persona de AMAC te ayuda por teléfono cuando lo necesites.</span>
              </li>
            </ul>
          </aside>

          <div className="pila">
            <div className="encabezado-pagina">
              <h1>Entrar a mi cuenta</h1>
              <p className="encabezado-pagina__texto">Escribe tu correo y tu contraseña para continuar.</p>
            </div>

            <form className="formulario-columna" onSubmit={manejarSubmit}>
              {error && (
                <div className="mensaje mensaje--error">
                  <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M12 7v5l3 2"></path>
                  </svg>
                  <div><p className="mensaje__titulo">{error}</p></div>
                </div>
              )}

              <div className="campo-formulario">
                <label htmlFor="correo">Correo electrónico</label>
                <p className="campo-formulario_ayuda" id="correo-ayuda">El que usaste cuando te registraste</p>
                <input
                  type="email" id="correo" name="correo" autoComplete="email"
                  placeholder="ejemplo@correo.com" required
                  aria-describedby="correo-ayuda"
                  value={correo} onChange={(e) => setCorreo(e.target.value)}
                />
              </div>

              <div className="campo-formulario">
                <label htmlFor="contrasena">Contraseña</label>
                <p className="campo-formulario_ayuda" id="contrasena-ayuda">Escríbela tal como la creaste</p>
                <input
                  type="password" id="contrasena" name="contrasena" autoComplete="current-password"
                  required aria-describedby="contrasena-ayuda"
                  value={contrasena} onChange={(e) => setContrasena(e.target.value)}
                />
              </div>

              <button className="boton boton--primario boton--bloque" type="submit" disabled={cargando}>
                {cargando ? 'Entrando…' : 'Entrar'}
              </button>
            </form>

            <hr className="separador" />

            <div className="formulario-columna">
              <p><strong>¿Aún no tienes cuenta?</strong></p>
              <Link className="boton boton--secundario boton--bloque" to="/registro">Crear mi cuenta</Link>
              <p><strong>¿Eres una empresa?</strong></p>
              <Link className="boton boton--secundario boton--bloque" to="/registro-empresa">Registrar mi empresa</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
