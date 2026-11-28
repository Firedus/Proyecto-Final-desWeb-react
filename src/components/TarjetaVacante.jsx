import { Link } from 'react-router-dom';

export default function TarjetaVacante({ vacante }) {
  return (
    <article className="tarjeta-vacante">
      <h2 className="tarjeta-vacante_titulo">{vacante.titulo}</h2>
      <p className="tarjeta-vacante_empresa">{vacante.empresa?.nombre || 'Empresa'}</p>
      <ul className="tarjeta-vacante_datos">
        <li>
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="6" width="18" height="12" rx="2"></rect>
            <circle cx="12" cy="12" r="2.8"></circle>
          </svg>
          <span><span className="solo-lectores">Sueldo: </span>{vacante.sueldo}</span>
        </li>
        <li>
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"></path>
            <circle cx="12" cy="10" r="2.5"></circle>
          </svg>
          <span><span className="solo-lectores">Ubicación: </span>{vacante.ubicacion}</span>
        </li>
        <li>
          <svg className="icono" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="9"></circle>
            <path d="M12 7v5l3 2"></path>
          </svg>
          <span><span className="solo-lectores">Horario: </span>{vacante.horario}</span>
        </li>
      </ul>
      <p className="etiqueta">
        <span className="solo-lectores">Categoría: </span>{vacante.categoria}
      </p>
      <Link className="boton boton--primario" to={`/vacantes/${vacante.id}`}>
        Ver detalles<span className="solo-lectores"> de {vacante.titulo}</span>
      </Link>
    </article>
  );
}
