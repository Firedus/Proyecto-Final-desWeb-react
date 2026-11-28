const CLASES_ESTATUS = {
  'Enviada': 'estatus--enviada',
  'En revisión': 'estatus--revision',
  'Aceptada': 'estatus--aceptada',
  'Rechazada': 'estatus--rechazada',
  'Cancelada': 'estatus--cancelada',
  'activa': 'estatus--publicada',
  'pausada': 'estatus--pausa',
  'cerrada': 'estatus--cerrada',
};

const ETIQUETAS_ESTADO = {
  'activa': 'Publicada',
  'pausada': 'En pausa',
  'cerrada': 'Cerrada',
};

export default function EtiquetaEstatus({ valor }) {
  const clase = CLASES_ESTATUS[valor] || '';
  const texto = ETIQUETAS_ESTADO[valor] || valor;

  return (
    <p className={`estatus ${clase}`}>
      <span className="solo-lectores">Estatus: </span>{texto}
    </p>
  );
}
