import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import EtiquetaEstatus from '../components/EtiquetaEstatus';

export default function SolicitudesRecibidas() {
  const { sesion } = useAuth();
  const [solicitudes, setSolicitudes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarSolicitudes();
  }, [sesion]);

  async function cargarSolicitudes() {
    if (!sesion) return;

    /* Obtener las vacantes de la empresa actual */
    const { data: vacantes } = await supabase
      .from('vacantes')
      .select('id, titulo')
      .eq('empresa_id', sesion.user.id);

    if (!vacantes || vacantes.length === 0) {
      setSolicitudes([]);
      setCargando(false);
      return;
    }

    const vacantesIds = vacantes.map((v) => v.id);

    /* Obtener solicitudes que NO estén canceladas */
    const { data } = await supabase
      .from('solicitudes')
      .select('*, candidato:perfiles(nombre, edad, colonia, experiencia), vacante:vacantes(titulo)')
      .in('vacante_id', vacantesIds)
      .neq('estatus', 'Cancelada')
      .order('creada_en', { ascending: false });

    setSolicitudes(data || []);
    setCargando(false);
  }

  async function actualizarEstatus(id, nuevoEstatus) {
    await supabase
      .from('solicitudes')
      .update({ estatus: nuevoEstatus })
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
          <h1>Solicitudes recibidas</h1>
          <p className="encabezado-pagina__texto">Revisa a las personas que se postularon a tus vacantes.</p>
        </div>

        <p className="resultados" aria-live="polite">
          Mostrando {solicitudes.length} personas
        </p>

        {solicitudes.length === 0 ? (
          <p>No hay solicitudes por revisar.</p>
        ) : (
          <ul className="lista-tarjetas">
            {solicitudes.map((s) => (
              <li key={s.id}>
                <article className="tarjeta-fila">
                  <div className="tarjeta-fila_datos">
                    <h2 className="tarjeta-fila_titulo">{s.candidato?.nombre || 'Candidato'}</h2>
                    <p>Edad: {s.candidato?.edad || '—'} años</p>
                    <p>Vive en: {s.candidato?.colonia || '—'}</p>
                    <p>Experiencia: {s.candidato?.experiencia || '—'}</p>
                    <p className="tarjeta-fila_fecha">Vacante: {s.vacante?.titulo || '—'}</p>
                  </div>
                  <div className="tarjeta-fila_lado">
                    <EtiquetaEstatus valor={s.estatus} />
                    <div className="tarjeta-fila_acciones">
                      {s.estatus !== 'Aceptada' && (
                        <button className="boton boton--primario" type="button" onClick={() => actualizarEstatus(s.id, 'Aceptada')}>
                          Aceptar<span className="solo-lectores"> a {s.candidato?.nombre}</span>
                        </button>
                      )}
                      {s.estatus !== 'En revisión' && (
                        <button className="boton boton--secundario" type="button" onClick={() => actualizarEstatus(s.id, 'En revisión')}>
                          En revisión<span className="solo-lectores"> a {s.candidato?.nombre}</span>
                        </button>
                      )}
                      {s.estatus !== 'Rechazada' && (
                        <button className="boton boton--peligro" type="button" onClick={() => actualizarEstatus(s.id, 'Rechazada')}>
                          Rechazar<span className="solo-lectores"> a {s.candidato?.nombre}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
