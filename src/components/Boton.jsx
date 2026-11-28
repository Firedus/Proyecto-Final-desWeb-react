import { Link } from 'react-router-dom';

export default function Boton({
  children,
  variante = 'primario',
  chico = false,
  bloque = false,
  to,
  href,
  ...props
}) {
  const clases = [
    'boton',
    `boton--${variante}`,
    chico && 'boton--chico',
    bloque && 'boton--bloque',
  ].filter(Boolean).join(' ');

  if (to) {
    return <Link className={clases} to={to} {...props}>{children}</Link>;
  }

  if (href) {
    return <a className={clases} href={href} {...props}>{children}</a>;
  }

  return <button className={clases} type="button" {...props}>{children}</button>;
}
