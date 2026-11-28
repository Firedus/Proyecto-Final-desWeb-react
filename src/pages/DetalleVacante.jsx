import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

export default function DetalleVacante() {
  const { id } = useParams();
  const { sesion, perfil } = useAuth();
  const [vacante, setVacante] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [enviada, setEnviada] = useState(false);
  const [mensaje, setMensaje] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    cargarVacante();
  }, [id]);

  async function cargarVacante() {
    const { data } = await supabase
      .from('vacantes')
      .select('*, empresa:perfiles(nombre)')
      .eq('id', id)
      .single();
    setVacante(data);
    setCargando(false);
  }

  async function postularse() {
    setErrorMsg('');
    const { error } = await supabase
      .from('solicitudes')
      .insert({ vacante_id: id, candidato_id: sesion.user.id, estatus: 'Enviada' });

    if (error) {
      if (error.code === '23505') {
        setErrorMsg('Ya te postulaste a esta vacante.');
      } else {
        setErrorMsg('Tu registro aún no ha sido aprobado por AMAC. Por favor espera.');
      }
      return;
    }

    setEnviada(true);
    setMensaje(`¡Listo! Tu solicitud fue enviada a ${vacante.empresa?.nombre || 'la empresa'} para ${vacante.titulo}.`);
  }

  if (cargando) {
    return (
      <main id="principal" className="principal">
        <div className="contenedor pila"><p>Cargando…</p></div>
      </main>
    );
  }

  if (!vacante) {
    return (
      <main id="principal" className="principal">
        <div className="contenedor pila"><p>Vacante no encontrada.</p></div>
      </main>
    );
  }

  /* Vista de confirmación de solicitud enviada */
  if (enviada) {
    return (
      <main id="principal" className="principal">
        <div className="centrado pila">
          <div className="encabezado-pagina"><h1>Solicitud enviada</h1></div>
          <div className="mensaje mensaje--exito">
            <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9"></circle>
              <path d="m8 12.5 3 3 5-6"></path>
            </svg>
            <div>
              <p className="mensaje__titulo">¡Listo! Tu solicitud fue enviada</p>
              <p>{mensaje}</p>
            </div>
          </div>
          <section className="panel">
            <h2>¿Qué sigue?</h2>
            <ol className="pasos">
              <li>La empresa revisa tu solicitud.</li>
              <li>Si le interesa tu perfil, te llama por teléfono celular.</li>
              <li>Te avisamos por correo cuando cambie el estatus.</li>
            </ol>
          </section>
          <div className="grupo-botones">
            <Link className="boton boton--primario" to="/mis-solicitudes">Ver mis solicitudes</Link>
            <Link className="boton boton--secundario" to="/">Seguir buscando vacantes</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <Link className="boton boton--secundario" to="/">
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6"></path>
          </svg>
          Volver a vacantes
        </Link>

        <div className="encabezado-pagina">
          <h1>{vacante.titulo}</h1>
          <p className="encabezado-pagina__empresa">{vacante.empresa?.nombre || 'Empresa'}</p>
        </div>

        <div className="dos-columnas">
          <div className="pila">
            <ul className="datos-vacante">
              <li className="datos-vacante_item">
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="6" width="18" height="12" rx="2"></rect>
                  <circle cx="12" cy="12" r="2.8"></circle>
                </svg>
                <span>
                  <span className="datos-vacante_etiqueta">Sueldo</span>
                  <strong>{vacante.sueldo}</strong>
                </span>
              </li>
              <li className="datos-vacante_item">
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path>
                  <circle cx="12" cy="10" r="2.5"></circle>
                </svg>
                <span>
                  <span className="datos-vacante_etiqueta">Lugar</span>
                  <strong>{vacante.ubicacion}</strong>
                </span>
              </li>
              <li className="datos-vacante_item">
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7v5l3 2"></path>
                </svg>
                <span>
                  <span className="datos-vacante_etiqueta">Horario</span>
                  <strong>{vacante.horario}</strong>
                </span>
              </li>
              <li className="datos-vacante_item">
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="7" width="18" height="13" rx="2"></rect>
                  <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"></path>
                </svg>
                <span>
                  <span className="datos-vacante_etiqueta">Tipo de empleo</span>
                  <strong>{vacante.categoria}</strong>
                </span>
              </li>
            </ul>

            {vacante.descripcion && (
              <section className="bloque-texto">
                <h2>¿Qué harás en este trabajo?</h2>
                <p>{vacante.descripcion}</p>
              </section>
            )}

            {vacante.requisitos && (
              <section className="bloque-texto">
                <h2>Requisitos</h2>
                <p>{vacante.requisitos}</p>
              </section>
            )}

            {vacante.prestaciones && (
              <section className="bloque-texto">
                <h2>Prestaciones</h2>
                <p>{vacante.prestaciones}</p>
              </section>
            )}
          </div>

          {/* Panel de postulación */}
          <div className="panel-postular" aria-labelledby="titulo-postular">
            <h2 id="titulo-postular">Postularme a esta vacante</h2>

            {errorMsg && (
              <div className="mensaje mensaje--error">
                <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9"></circle>
                  <path d="M12 7v5l3 2"></path>
                </svg>
                <div>
                  <p className="mensaje__titulo">{errorMsg}</p>
                </div>
              </div>
            )}

            {sesion && perfil?.rol === 'candidato' ? (
              <button className="boton boton--primario boton--bloque" type="button" onClick={postularse}>
                Postularme
              </button>
            ) : !sesion ? (
              <Link className="boton boton--primario boton--bloque" to="/login">
                Inicia sesión para postularte
              </Link>
            ) : null}

            {vacante.telefono_contacto && (
              <a
                className="boton boton--secundario boton--bloque"
                href={`tel:${vacante.telefono_contacto.startsWith('+') ? vacante.telefono_contacto.replace(/\s+/g, '') : `+52${vacante.telefono_contacto.replace(/\s+/g, '')}`}`}
              >
                Llamar a la empresa
              </a>
            )}

            <p className="panel-postular_nota">
              Al postularte, la empresa verá tu perfil y tu CV. Solo puedes postularte una vez a cada vacante.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
