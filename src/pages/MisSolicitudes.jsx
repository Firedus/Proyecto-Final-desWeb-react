import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import EtiquetaEstatus from '../components/EtiquetaEstatus';

export default function MisSolicitudes() {
  const { sesion } = useAuth();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarSolicitudes();
  }, [sesion]);

  async function cargarSolicitudes() {
    if (!sesion) return;
    const { data } = await supabase
      .from('solicitudes')
      .select('*, vacante:vacantes(titulo, empresa_id, empresa:perfiles(nombre))')
      .eq('candidato_id', sesion.user.id)
      .order('creada_en', { ascending: false });
    setSolicitudes(data || []);
    setCargando(false);
  }

  async function cancelarSolicitud(id) {
    if (!window.confirm('¿Seguro que quieres cancelar esta solicitud?')) return;

    await supabase
      .from('solicitudes')
      .update({ estatus: 'Cancelada' })
      .eq('id', id);

    cargarSolicitudes();
  }

  if (cargando) {
    return (
      <main id="principal" className="principal">
        <div className="contenedor pila"><p>Cargando…</p></div>
      </main>
    );
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <div className="encabezado-pagina">
          <h1>Mis solicitudes</h1>
          <p className="encabezado-pagina__texto">Aquí ves a qué vacantes te postulaste y cómo va cada una.</p>
        </div>

        <div className="mensaje mensaje--info">
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 11v6M12 7.5v.5"></path>
          </svg>
          <div>
            <p className="mensaje__titulo">Te avisaremos por correo</p>
            <p>Cada vez que una empresa cambie el estatus de tu solicitud, te llegará un aviso.</p>
          </div>
        </div>

        {solicitudes.length === 0 ? (
          <p>Aún no tienes solicitudes.</p>
        ) : (
          <ul className="lista-tarjetas">
            {solicitudes.map((s) => {
              const puedeAccionar = s.estatus !== 'Aceptada' && s.estatus !== 'Rechazada' && s.estatus !== 'Cancelada';
              return (
                <li key={s.id}>
                  <article className="tarjeta-fila">
                    <div className="tarjeta-fila_datos">
                      <h2 className="tarjeta-fila_titulo">{s.vacante?.titulo || 'Vacante'}</h2>
                      <p>{s.vacante?.empresa?.nombre || 'Empresa'}</p>
                      <p className="tarjeta-fila_fecha">
                        Enviada el <time dateTime={s.creada_en}>{new Date(s.creada_en).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                      </p>
                    </div>
                    <div className="tarjeta-fila_lado">
                      <EtiquetaEstatus valor={s.estatus} />
                    </div>
                    {puedeAccionar && (
                      <div className="tarjeta-fila_acciones">
                        <button className="boton boton--peligro" type="button" onClick={() => cancelarSolicitud(s.id)}>
                          Cancelar solicitud<span className="solo-lectores"> de {s.vacante?.titulo}</span>
                        </button>
                      </div>
                    )}
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
