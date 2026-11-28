import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import EtiquetaEstatus from '../components/EtiquetaEstatus';

export default function EmpresaVacantes() {
  const { sesion } = useAuth();
  const [vacantes, setVacantes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    cargarVacantes();
  }, [sesion]);

  async function cargarVacantes() {
    if (!sesion) return;
    const { data } = await supabase
      .from('vacantes')
      .select('*, solicitudes(count)')
      .eq('empresa_id', sesion.user.id)
      .order('creada_en', { ascending: false });
    setVacantes(data || []);
    setCargando(false);
  }

  async function cambiarEstado(id, nuevoEstado) {
    await supabase
      .from('vacantes')
      .update({ estado: nuevoEstado })
      .eq('id', id);
    cargarVacantes();
  }

  const activas = vacantes.filter((v) => v.estado === 'activa').length;
  const pausadas = vacantes.filter((v) => v.estado === 'pausada').length;
  const totalSolicitudes = vacantes.reduce((acc, v) => acc + (v.solicitudes?.[0]?.count || 0), 0);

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
        <div className="encabezado-con-accion">
          <div className="encabezado-pagina">
            <h1>Mis vacantes</h1>
            <p className="encabezado-pagina__texto">Aquí publicas y cuidas tus vacantes.</p>
          </div>
          <Link className="boton boton--primario" to="/empresa/publicar">Publicar una vacante</Link>
        </div>

        <ul className="resumen">
          <li className="dato-resumen">
            <span className="dato-resumen_numero">{activas}</span>
            <span className="dato-resumen_texto">Vacantes publicadas</span>
          </li>
          <li className="dato-resumen">
            <span className="dato-resumen_numero">{pausadas}</span>
            <span className="dato-resumen_texto">{pausadas === 1 ? 'Vacante en pausa' : 'Vacantes en pausa'}</span>
          </li>
          <li className="dato-resumen">
            <span className="dato-resumen_numero">{totalSolicitudes}</span>
            <span className="dato-resumen_texto">Solicitudes recibidas</span>
          </li>
        </ul>

        <ul className="lista-tarjetas">
          {vacantes.map((v) => {
            const conteo = v.solicitudes?.[0]?.count || 0;
            return (
              <li key={v.id}>
                <article className="tarjeta-fila">
                  <div className="tarjeta-fila_datos">
                    <h2 className="tarjeta-fila_titulo">{v.titulo}</h2>
                    <p className="tarjeta-fila_fecha">
                      Publicada el <time dateTime={v.creada_en}>{new Date(v.creada_en).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                    </p>
                    <p><strong>{conteo} solicitudes recibidas</strong></p>
                  </div>
                  <div className="tarjeta-fila_lado">
                    <EtiquetaEstatus valor={v.estado} />
                  </div>
                  <div className="tarjeta-fila_acciones">
                    <Link className="boton boton--primario" to="/empresa/solicitudes">
                      Ver solicitudes<span className="solo-lectores"> de {v.titulo}</span>
                    </Link>
                    {v.estado === 'activa' && (
                      <button className="boton boton--secundario" type="button" onClick={() => cambiarEstado(v.id, 'pausada')}>
                        Pausar<span className="solo-lectores"> {v.titulo}</span>
                      </button>
                    )}
                    {v.estado === 'pausada' && (
                      <button className="boton boton--secundario" type="button" onClick={() => cambiarEstado(v.id, 'activa')}>
                        Reactivar<span className="solo-lectores"> {v.titulo}</span>
                      </button>
                    )}
                    {v.estado !== 'cerrada' && (
                      <button className="boton boton--peligro" type="button" onClick={() => cambiarEstado(v.id, 'cerrada')}>
                        Cerrar<span className="solo-lectores"> {v.titulo}</span>
                      </button>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
