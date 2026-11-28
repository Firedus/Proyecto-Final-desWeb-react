# Proyecto-Final-desWeb-react
# AMAC — Plataforma de Empleo para Adultos Mayores

Plataforma web que conecta a adultos mayores en búsqueda de oportunidades laborales (candidatos) con empresas que ofrecen vacantes adaptadas a sus necesidades, administrada y validada por AMAC. Esta aplicación corresponde a la migración completa de la interfaz estática hacia una Single Page Application (SPA) funcional construida con React + Vite, respaldada por Supabase (PostgreSQL, Auth y Row Level Security) y desplegada con integración continua en Vercel.

* **Aplicación en producción (Vercel):**https://proyecto-final-desweb-react2-i2t4ja34k.vercel.app
* **Video de presentación:** [Enlace a YouTube / Drive / OneDrive](https://PEGA-AQUI-EL-ENLACE-DEL-VIDEO)
* **Diapositivas:** [Enlace a presentación](https://PEGA-AQUI-EL-ENLACE-DE-DIAPOSITIVAS)

---

## Integrantes del Equipo y Contribuciones

| Integrante | Usuario GitHub | Contribuciones principales |
| :--- | :--- | :--- |
| Emilio Gael Serrano Carrasco | `@Firedus` | Configuración de React + Vite, integración con Supabase, políticas RLS, despliegue en Vercel y módulos de vacantes/solicitudes, componentes UI, estilos responsivos, flujo de autenticación / empresa, pruebas integrales, carga de datos de ejemplo, documentación y esquema SQL. |


---

## Cuentas de Prueba

Cuentas configuradas en Supabase Auth para validar los distintos roles y estados de aprobación en la aplicación desplegada:

| Tipo de cuenta / Rol | Correo electrónico | Contraseña | Comportamiento esperado |
| :--- | :--- | :--- | :--- |
| **Candidato aprobado** (`aprobado = true`) | `candidato.aprobado@correo.com` | `Emilio#1506` | Puede postularse a vacantes activas, ver *Mis solicitudes* y cancelar solicitudes no resueltas. |
| **Candidato sin aprobar** (`aprobado = false`) | `candidato.pendiente@correo.com` | `Emilio#1506` | Puede iniciar sesión y ver vacantes, pero RLS bloquea su postulación hasta ser aprobado por AMAC. |
| **Empresa** (`rol = 'empresa'`) | `empresa@correo.com` | `Emilio#1506` | Puede publicar vacantes, pausar/reactivar/cerrar sus ofertas y cambiar el estatus de solicitudes recibidas. |

---

## Tecnologías y Ejecución Local

### Stack Tecnológico
* **Frontend:** React, Vite, React Router DOM (`BrowserRouter`, `Routes`, `Route`, `useParams`), Context API (`AuthContext`), CSS3 responsivo (320 px – 1440 px).
* **Backend as a Service (BaaS):** Supabase (PostgreSQL, Supabase Auth, Triggers PL/pgSQL y Row Level Security).
* **Hosting & CI/CD:** GitHub + Vercel (`vercel.json` para reescritura de rutas SPA y HTTPS automático).

### Instalación y Ejecución en Local

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone [https://github.com/Firedus/Proyecto-Final-desWeb-react.git](https://github.com/Firedus/Proyecto-Final-desWeb-react.git)
   cd Proyecto-Final-desWeb-react
   npm install
