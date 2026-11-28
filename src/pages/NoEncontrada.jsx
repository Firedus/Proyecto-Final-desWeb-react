import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <main id="principal" className="principal">
      <div className="centrado pila">
        <div className="encabezado-pagina">
          <h1>No encontramos esa página</h1>
          <p className="encabezado-pagina__texto">Puede que el enlace esté mal escrito o que la página ya no exista. Puedes regresar al inicio o llamar a AMAC para recibir ayuda.</p>
        </div>
        <div className="grupo-botones">
          <Link className="boton boton--primario" to="/">Ir a las vacantes</Link>
          <a className="boton boton--secundario" href="tel:+528100000000">Llamar a AMAC</a>
        </div>
      </div>
    </main>
  );
}
