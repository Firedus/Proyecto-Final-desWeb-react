import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import TarjetaVacante from '../components/TarjetaVacante';

export default function ListadoVacantes() {
  const [vacantes, setVacantes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [horario, setHorario] = useState('');
  const [categoria, setCategoria] = useState('');

  useEffect(() => {
    cargarVacantes();
  }, [busqueda, horario, categoria]);

  async function cargarVacantes() {
    setCargando(true);
    let query = supabase
      .from('vacantes')
      .select('*, empresa:perfiles(nombre)')
      .eq('estado', 'activa');

    if (busqueda) {
      query = query.or(`titulo.ilike.%${busqueda}%,ubicacion.ilike.%${busqueda}%`);
    }
    if (horario) {
      query = query.eq('horario', horario);
    }
    if (categoria) {
      query = query.eq('categoria', categoria);
    }

    const { data } = await query;
    setVacantes(data || []);
    setCargando(false);
  }

  function manejarBusqueda(e) {
    e.preventDefault();
  }

  function limpiarFiltros() {
    setBusqueda('');
    setHorario('');
    setCategoria('');
  }

  return (
    <main id="principal" className="principal">
      <div className="contenedor pila">
        <div className="encabezado-pagina">
          <h1>Vacantes disponibles</h1>
          <p className="encabezado-pagina__texto">Encuentra un trabajo cerca de ti. Toca una vacante para ver todos los detalles.</p>
        </div>

        <form className="panel" onSubmit={manejarBusqueda} role="search" aria-label="Buscar vacantes">
          <div className="fila-filtros">
            <div className="campo-formulario">
              <label htmlFor="busqueda">¿Qué trabajo buscas?</label>
              <p className="campo-formulario_ayuda" id="busqueda-ayuda">Escribe el puesto, la empresa o la colonia</p>
              <input
                type="search"
                id="busqueda"
                name="busqueda"
                placeholder="Ejemplo: cajero, recepción, Guadalupe"
                aria-describedby="busqueda-ayuda"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
            <button className="boton boton--primario" type="submit">Buscar</button>
          </div>
          <div className="fila-filtros fila-filtros--2">
            <div className="campo-formulario">
              <label htmlFor="horario">Horario</label>
              <select id="horario" name="horario" value={horario} onChange={(e) => setHorario(e.target.value)}>
                <option value="">Todos los horarios</option>
                <option>Matutino</option>
                <option>Vespertino</option>
                <option>Medio tiempo</option>
                <option>Fines de semana</option>
              </select>
            </div>
            <div className="campo-formulario">
              <label htmlFor="tipo">Tipo de empleo</label>
              <select id="tipo" name="tipo" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="">Todos los tipos</option>
                <option>Administrativo</option>
                <option>Ventas</option>
                <option>Salud y cuidado</option>
                <option>Servicios</option>
                <option>Seguridad</option>
                <option>Alimentos</option>
              </select>
            </div>
            <button className="boton boton--secundario" type="button" onClick={limpiarFiltros}>Borrar filtros</button>
          </div>
        </form>

        <p className="resultados" aria-live="polite">
          {cargando ? 'Buscando vacantes…' : `Mostrando ${vacantes.length} vacantes`}
        </p>

        {!cargando && vacantes.length === 0 && (
          <p>No hay vacantes para mostrar.</p>
        )}

        <section className="lista-vacantes" aria-label="Lista de vacantes">
          {vacantes.map((v) => (
            <TarjetaVacante key={v.id} vacante={v} />
          ))}
        </section>
      </div>
    </main>
  );
}
