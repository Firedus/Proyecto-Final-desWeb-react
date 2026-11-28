import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function RegistroEmpresa() {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    const form = e.target;

    if (form.clave.value !== form.clave2.value) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setCargando(true);

    const { error: authError } = await supabase.auth.signUp({
      email: form.correo.value,
      password: form.clave.value,
      options: {
        data: {
          rol: 'empresa',
          nombre: form.empresa.value,
          telefono: form.telefono.value,
          giro: form.giro.value,
        },
      },
    });

    if (authError) {
      setError(authError.message);
      setCargando(false);
      return;
    }

    setExito(true);
    setCargando(false);
  }

  if (exito) {
    return (
      <main id="principal" className="principal">
        <div className="centrado pila">
          <div className="encabezado-pagina"><h1>Registro enviado</h1></div>
          <div className="mensaje mensaje--exito">
            <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="m8 12.5 3 3 5-6"></path>
            </svg>
            <div>
              <p className="mensaje__titulo">Recibimos tu registro</p>
              <p>El equipo de AMAC lo revisará lo antes posible. Te avisaremos por el medio de contacto que elegiste.</p>
            </div>
          </div>
          <section className="panel">
            <h2>¿Qué sigue?</h2>
            <ol className="pasos">
              <li>Te enviamos un código para confirmar tu correo o celular.</li>
              <li>AMAC revisa tu registro.</li>
              <li>Te avisamos el resultado. Mientras tanto, puedes ver vacantes.</li>
            </ol>
          </section>
          <div className="grupo-botones">
            <Link className="boton boton--primario" to="/">Ver vacantes</Link>
            <Link className="boton boton--secundario" to="/login">Ir a inicio de sesión</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <Link className="boton boton--secundario" to="/login">
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"></path>
          </svg>
          Volver a entrar
        </Link>

        <div className="encabezado-pagina">
          <h1>Registrar mi empresa</h1>
          <p className="encabezado-pagina__texto">Llena los datos de tu empresa. AMAC los revisa antes de que puedas publicar vacantes.</p>
        </div>

        {error && (
          <div className="mensaje mensaje--error">
            <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="M12 7v5l3 2"></path>
            </svg>
            <div><p className="mensaje__titulo">{error}</p></div>
          </div>
        )}

        <form className="formulario-largo" onSubmit={manejarSubmit}>
          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Datos de la empresa</h2>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="empresa">Nombre de la empresa</label>
                <input type="text" id="empresa" name="empresa" placeholder="Ej. Clínica San Ángel" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="giro">Giro</label>
                <select id="giro" name="giro" required>
                  <option value="">Elige una opción</option>
                  <option>Salud</option>
                  <option>Comercio</option>
                  <option>Servicios</option>
                  <option>Alimentos</option>
                  <option>Educación</option>
                  <option>Otro</option>
                </select>
              </div>
            </div>
            <div className="fila-campos fila-campos--3">
              <div className="campo-formulario">
                <label htmlFor="rfc">RFC</label>
                <p className="campo-formulario_ayuda" id="rfc-ayuda">12 o 13 caracteres</p>
                <input type="text" id="rfc" name="rfc" placeholder="Ej. CSA010101AB1" required aria-describedby="rfc-ayuda" minLength="12" maxLength="13" />
              </div>
              <div className="campo-formulario">
                <label htmlFor="telefono">Teléfono</label>
                <input type="tel" id="telefono" name="telefono" autoComplete="tel" placeholder="81 1234 5678" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="correo">Correo electrónico</label>
                <input type="email" id="correo" name="correo" autoComplete="email" placeholder="empresa@correo.com" required />
              </div>
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Dirección</h2>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="calle">Calle y número</label>
                <input type="text" id="calle" name="calle" autoComplete="street-address" placeholder="Ej. Av. Juárez 123" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="colonia">Colonia</label>
                <input type="text" id="colonia" name="colonia" placeholder="Ej. Centro" required />
              </div>
            </div>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="cp">Código postal</label>
                <input type="text" id="cp" name="cp" autoComplete="postal-code" placeholder="Ej. 64000" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="municipio">Municipio o ciudad</label>
                <input type="text" id="municipio" name="municipio" placeholder="Ej. Monterrey" required />
              </div>
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Persona de contacto</h2>
            <div className="fila-campos fila-campos--3">
              <div className="campo-formulario">
                <label htmlFor="c-nombre">Nombre(s)</label>
                <input type="text" id="c-nombre" name="c-nombre" placeholder="Ej. Laura" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="c-paterno">Apellido paterno</label>
                <input type="text" id="c-paterno" name="c-paterno" placeholder="Ej. Montes" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="c-materno">Apellido materno</label>
                <input type="text" id="c-materno" name="c-materno" placeholder="Ej. Rivas" required />
              </div>
            </div>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="c-telefono">Teléfono de contacto</label>
                <input type="tel" id="c-telefono" name="c-telefono" placeholder="81 1234 5678" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="c-correo">Correo de contacto</label>
                <input type="email" id="c-correo" name="c-correo" placeholder="contacto@correo.com" required />
              </div>
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Contraseña y confirmación</h2>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="clave">Contraseña</label>
                <p className="campo-formulario_ayuda" id="clave-ayuda">Mínimo 8 caracteres</p>
                <input type="password" id="clave" name="clave" autoComplete="new-password" required aria-describedby="clave-ayuda" minLength="8" />
              </div>
              <div className="campo-formulario">
                <label htmlFor="clave2">Repetir contraseña</label>
                <p className="campo-formulario_ayuda" id="clave2-ayuda">Escríbela otra vez</p>
                <input type="password" id="clave2" name="clave2" autoComplete="new-password" required aria-describedby="clave2-ayuda" />
              </div>
            </div>
            <div className="casilla">
              <input type="checkbox" id="terminos" name="terminos" required />
              <label htmlFor="terminos">Leí y acepto los términos y condiciones</label>
            </div>
            <div className="casilla">
              <input type="checkbox" id="privacidad" name="privacidad" required />
              <label htmlFor="privacidad">Leí y acepto el aviso de privacidad</label>
            </div>
            <div className="mensaje mensaje--aviso">
              <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M12 7v5l3 2"></path>
              </svg>
              <div>
                <p className="mensaje__titulo">Revisión de AMAC</p>
                <p>Podrás publicar vacantes cuando AMAC apruebe el registro de tu empresa. Te avisaremos por correo.</p>
              </div>
            </div>
            <div className="grupo-botones">
              <button className="boton boton--primario" type="submit" disabled={cargando}>
                {cargando ? 'Registrando…' : 'Registrar mi empresa'}
              </button>
              <Link className="boton boton--secundario" to="/login">Cancelar</Link>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}
