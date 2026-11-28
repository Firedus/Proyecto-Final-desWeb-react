import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function PublicarVacante() {
  const navigate = useNavigate();
  const { sesion } = useAuth();
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [recibirTelefono, setRecibirTelefono] = useState(false);

  async function manejarSubmit(e) {
    e.preventDefault();
    setError('');
    const form = e.target;

    if (!form.titulo.value || !form.sueldo.value || !form.ubicacion.value || !form.horario.value || !form.categoria.value || !form.descripcion.value) {
      setError('Por favor llena todos los campos obligatorios.');
      return;
    }

    if (recibirTelefono && !form.telefono_contacto.value) {
      setError('Por favor escribe el teléfono de contacto.');
      return;
    }

    setCargando(true);

    const { error: insertError } = await supabase
      .from('vacantes')
      .insert({
        empresa_id: sesion.user.id,
        titulo: form.titulo.value,
        sueldo: form.sueldo.value,
        ubicacion: form.ubicacion.value,
        horario: form.horario.value,
        categoria: form.categoria.value,
        descripcion: form.descripcion.value,
        requisitos: form.requisitos.value,
        prestaciones: form.prestaciones.value,
        telefono_contacto: recibirTelefono ? form.telefono_contacto.value : null,
        estado: 'activa',
      });

    if (insertError) {
      setError(insertError.message);
      setCargando(false);
      return;
    }

    navigate('/empresa/vacantes');
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <Link className="boton boton--secundario" to="/empresa/vacantes">
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"></path>
          </svg>
          Volver a mis vacantes
        </Link>

        <div className="encabezado-pagina">
          <h1>Publicar una vacante</h1>
          <p className="encabezado-pagina__texto">Llena los datos del puesto que quieres ofrecer.</p>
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
            <h2 className="seccion-formulario_titulo">Datos de la vacante</h2>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="titulo">Título del puesto</label>
                <input type="text" id="titulo" name="titulo" placeholder="Ej. Auxiliar de recepción" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="sueldo">Sueldo</label>
                <input type="text" id="sueldo" name="sueldo" placeholder="Ej. $9,500 al mes" required />
              </div>
            </div>
            <div className="fila-campos fila-campos--2">
              <div className="campo-formulario">
                <label htmlFor="ubicacion">Ubicación</label>
                <input type="text" id="ubicacion" name="ubicacion" placeholder="Ej. Monterrey, Centro" required />
              </div>
              <div className="campo-formulario">
                <label htmlFor="horario">Horario</label>
                <select id="horario" name="horario" required>
                  <option value="">Elige una opción</option>
                  <option>Matutino</option>
                  <option>Vespertino</option>
                  <option>Medio tiempo</option>
                  <option>Fines de semana</option>
                </select>
              </div>
            </div>
            <div className="campo-formulario">
              <label htmlFor="categoria">Categoría</label>
              <select id="categoria" name="categoria" required>
                <option value="">Elige una opción</option>
                <option>Administrativo</option>
                <option>Ventas</option>
                <option>Salud y cuidado</option>
                <option>Servicios</option>
                <option>Seguridad</option>
                <option>Alimentos</option>
              </select>
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Descripción del puesto</h2>
            <div className="campo-formulario">
              <label htmlFor="descripcion">¿Qué hará la persona en este trabajo?</label>
              <textarea id="descripcion" name="descripcion" placeholder="Describe las actividades principales del puesto" required></textarea>
            </div>
            <div className="campo-formulario">
              <label htmlFor="requisitos">Requisitos</label>
              <textarea id="requisitos" name="requisitos" placeholder="¿Qué necesita saber o tener la persona?"></textarea>
            </div>
            <div className="campo-formulario">
              <label htmlFor="prestaciones">Prestaciones</label>
              <textarea id="prestaciones" name="prestaciones" placeholder="¿Qué ofrece la empresa?"></textarea>
            </div>
          </section>

          <section className="seccion-formulario">
            <h2 className="seccion-formulario_titulo">Contacto y publicación</h2>
            <div className="casilla">
              <input
                type="checkbox"
                id="recibir-telefono"
                name="recibir-telefono"
                checked={recibirTelefono}
                onChange={(e) => setRecibirTelefono(e.target.checked)}
              />
              <label htmlFor="recibir-telefono">Quiero recibir postulaciones por teléfono</label>
            </div>

            {recibirTelefono && (
              <div className="campo-formulario">
                <label htmlFor="telefono_contacto">Teléfono de contacto</label>
                <p className="campo-formulario_ayuda" id="tel-ayuda">Este número se mostrará a los candidatos</p>
                <input type="tel" id="telefono_contacto" name="telefono_contacto" placeholder="81 1234 5678" aria-describedby="tel-ayuda" />
              </div>
            )}

            <div className="grupo-botones">
              <button className="boton boton--primario" type="submit" disabled={cargando}>
                {cargando ? 'Publicando…' : 'Publicar vacante'}
              </button>
              <Link className="boton boton--secundario" to="/empresa/vacantes">Cancelar</Link>
            </div>
          </section>
        </form>
      </div>
    </main>
  );
}
