import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function RegistroCandidato() {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState(false);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    const form = e.target;

    const terminos = form.terminos.checked;
    if (!terminos) {
      setError('Debes aceptar los términos y condiciones.');
      return;
    }

    if (form.clave.value !== form.clave2.value) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setCargando(true);

    const { error: authError } = await supabase.auth.signUp({
      email: form.email.value,
      password: form.clave.value,
      options: {
        data: {
          rol: 'candidato',
          nombre: `${form.nombre.value} ${form.paterno.value} ${form.materno.value}`,
          telefono: form.celular.value,
          edad: parseInt(form.edad.value),
          colonia: form.colonia.value,
          experiencia: form.experiencia.value,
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

  /* Vista de confirmación de registro enviado */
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
          <h1>Crear mi cuenta</h1>
          <p className="encabezado-pagina__texto">Son 3 partes sencillas. Puedes llamar a AMAC en cualquier momento si necesitas ayuda.</p>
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
            <h2 className="seccion-formulario_titulo">Tus datos</h2>
            <div className="fila-campos fila-campos--3">
              <div className="campo-formulario">
                <label htmlFor="nombre">Nombre(s)</label>
                <input type="text" id="nombre" name="nombre" autoComplete="given-name" placeholder="Ej. María Elena" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="paterno">Apellido paterno</label>
                <input type="text" id="paterno" name="paterno" autoComplete="family-name" placeholder="Ej. Treviño" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="materno">Apellido materno</label>
                <input type="text" id="materno" name="materno" placeholder="Ej. Garza" required />
              </div>
            </div>
            <div className="fila-campos fila-campos--3">
              <div className="campo-formulario">
                <label htmlFor="edad">Edad</label>
                <input type="number" id="edad" name="edad" placeholder="Ej. 63" required min="18" max="120" />
              </div>
              <div className="campo-formulario">
                <label htmlFor="sexo">Sexo</label>
                <select id="sexo" name="sexo" required>
                  <option value="">Elige una opción</option>
                  <option>Mujer</option>
                  <option>Hombre</option>
                  <option>Prefiero no decirlo</option>
                </select>
              </div>
              <div className="campo-formulario">
                <label htmlFor="estudios">Máximo nivel de estudios</label>
                <select id="estudios" name="estudios" required>
                  <option value="">Elige una opción</option>
                  <option>Sin estudios</option>
                  <option>Primaria</option>
                  <option>Secundaria</option>
                  <option>Preparatoria</option>
                  <option>Licenciatura</option>
                  <option>Posgrado</option>
                </select>
              </div>
            </div>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="email">Correo electrónico</label>
                <p className="campo-formulario_ayuda" id="email-ayuda">Escribe al menos uno: correo o celular</p>
                <input type="email" id="email" name="email" autoComplete="email" placeholder="ejemplo@correo.com" aria-describedby="email-ayuda" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="celular">Teléfono celular</label>
                <p className="campo-formulario_ayuda" id="celular-ayuda">10 dígitos</p>
                <input type="tel" id="celular" name="celular" autoComplete="tel" placeholder="81 1234 5678" aria-describedby="celular-ayuda" />
              </div>
            </div>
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
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Tu experiencia y habilidades</h2>
            <div className="campo-formulario">
              <label htmlFor="experiencia">Experiencia laboral</label>
              <p className="campo-formulario_ayuda" id="experiencia-ayuda">Cuéntanos en qué has trabajado</p>
              <input type="text" id="experiencia" name="experiencia" placeholder="Ej. 10 años como cajera en una tienda" required aria-describedby="experiencia-ayuda" />
            </div>
            <div className="campo-formulario">
              <label htmlFor="habilidades">Habilidades</label>
              <p className="campo-formulario_ayuda" id="habilidades-ayuda">Cosas que sabes hacer bien</p>
              <input type="text" id="habilidades" name="habilidades" placeholder="Ej. atención a clientes, manejo de caja" required aria-describedby="habilidades-ayuda" />
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Confirmar y terminar</h2>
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
                <p className="mensaje__titulo">Un paso más antes de postularte</p>
                <p>AMAC revisará tu registro. Mientras tanto puedes ver vacantes, pero todavía no podrás postularte. Te avisaremos el resultado.</p>
              </div>
            </div>
            <div className="grupo-botones">
              <button className="boton boton--primario" type="submit" disabled={cargando}>
                {cargando ? 'Creando cuenta…' : 'Crear mi cuenta'}
              </button>
              <Link className="boton boton--secundario" to="/login">Cancelar</Link>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}
