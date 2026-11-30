# AMAC — Plataforma de Empleo para Adultos Mayores

Plataforma web que conecta a adultos mayores en búsqueda de oportunidades laborales (candidatos) con empresas que ofrecen vacantes adaptadas a sus necesidades, administrada y validada por AMAC. Esta aplicación corresponde a la migración completa de la interfaz estática hacia una Single Page Application (SPA) funcional construida con **React + Vite**, respaldada por **Supabase** (PostgreSQL, Auth y Row Level Security) y desplegada con integración continua en **Vercel**.

* **Aplicación en producción (Vercel):** [https://proyecto-final-desweb-react2-i2t4ja34k.vercel.app](https://proyecto-final-desweb-react2-i2t4ja34k.vercel.app)
* **Video de presentación:** https://youtu.be/RcDnqMgCOaE
* **Diapositivas:** https://docs.google.com/presentation/d/1usgrRLonzX0EkrvaiMaN9vdYj7DUww8p/edit?usp=sharing&ouid=118192588143400551792&rtpof=true&sd=true

---

## Integrantes del Equipo y Contribuciones

| Integrante | Usuario GitHub | Contribuciones principales |
| :--- | :--- | :--- |
| Emilio Gael Serrano Carrasco | `@Firedus` | Configuración de React + Vite, integración con Supabase, políticas RLS, despliegue en Vercel, módulos de vacantes/solicitudes, componentes UI, estilos responsivos, flujo de autenticación/empresa, pruebas integrales, carga de datos de ejemplo, documentación y esquema SQL. |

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
* **Frontend:** React, Vite, React Router DOM (`BrowserRouter`, `Routes`, `Route`, `useParams`), Context API (`AuthContext`), CSS3 responsivo (`320 px – 1440 px`).
* **Backend as a Service (BaaS):** Supabase (PostgreSQL, Supabase Auth, Triggers PL/pgSQL y Row Level Security).
* **Hosting & CI/CD:** GitHub + Vercel (`vercel.json` para reescritura de rutas SPA y HTTPS automático).

### Instalación y Ejecución en Local

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   git clone https://github.com/Firedus/Proyecto-Final-desWeb-react.git
   cd Proyecto-Final-desWeb-react
   npm install
   ```

2. **Configurar variables de entorno:**
   Crea un archivo `.env.local` en la raíz del proyecto (ignorado por Git) con las credenciales públicas de Supabase:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_tu_llave_publica
   ```

3. **Levantar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre `http://localhost:5173` en tu navegador.

---

## Tabla de Requerimientos Funcionales (RF)

| ID | Requerimiento | Flujo | Estado |
| :--- | :--- | :--- | :--- |
| **RF-001** | Listado de vacantes activas desde la base de datos | Candidato | ✅ Completo |
| **RF-002** | Búsqueda por palabra clave (título/ubicación) y filtros (horario/categoría) | Candidato | ✅ Completo |
| **RF-003** | Detalle completo de la vacante (`/vacantes/:id`) | Candidato | ✅ Completo |
| **RF-004** | Postularse a vacantes (solo candidatos aprobados y sin duplicados) | Candidato | ✅ Completo |
| **RF-005** | Visualización de *Mis solicitudes* con fecha, vacante, empresa y estatus | Candidato | ✅ Completo |
| **RF-006** | Cancelar solicitud con confirmación (bloqueado si es Aceptada/Rechazada) | Candidato | ✅ Completo |
| **RF-007** | Mensaje *"No hay vacantes para mostrar"* cuando no hay coincidencias | Candidato | ✅ Completo |
| **RF-008** | Inicio de sesión con mensaje de error genérico ante credenciales inválidas | General | ✅ Completo |
| **RF-009** | Cierre de sesión seguro (`signOut`) | General | ✅ Completo |
| **RF-010** | Rutas protegidas por rol (`RutaProtegida`) y políticas RLS en PostgreSQL | General | ✅ Completo |
| **RF-011 / 012 / 013** | Registro de candidato con datos completos y aceptación obligatoria de términos | Candidato | ✅ Completo |
| **RF-015** | Registro simplificado de empresa (nombre, giro, teléfono, correo, contraseña) | Empresa | ✅ Completo |
| **RF-019** | Publicar vacante con validación de campos y teléfono condicional | Empresa | ✅ Completo |
| **RF-020** | Listado de *Mis vacantes* con conteo de solicitudes recibidas | Empresa | ✅ Completo |
| **RF-021** | Pausar, reactivar y cerrar vacantes propias | Empresa | ✅ Completo |
| **RF-022** | Visualización de *Solicitudes recibidas* con datos del candidato | Empresa | ✅ Completo |
| **RF-024** | Cambio de estatus de solicitud (*En revisión*, *Aceptada*, *Rechazada*) | Empresa | ✅ Completo |
| **RF-051** | Botón de llamada directa (`<a href="tel:...">`) solo si la vacante incluye teléfono | Candidato | ✅ Completo |
| **RF-054** | Aprobación de candidatos mediante el campo `aprobado` en Supabase | Admin / AMAC | ✅ Completo |
| **RF-014 / 016 / 017** | Edición de perfil y carga de logo de empresa con Supabase Storage *(Opcional)* | Opcional | ❌ Pendiente |
| **RF-029 / 041 / 055** | Recuperar contraseña, vacantes favoritas y selección por etapas *(Opcional)* | Opcional | ❌ Pendiente |

---

## Arquitectura de Base de Datos

El script SQL completo con las tablas, restricciones (`CHECK`, `UNIQUE`, llaves foráneas con `ON DELETE CASCADE`), el disparador automático `crear_perfil()`, las funciones auxiliares `SECURITY DEFINER` y las 12 políticas RLS se encuentra en **`supabase/esquema.sql`**.

![Diagrama Relacional - Supabase Schema Visualizer](./public/img/image_2026-11-28_194342886.png)

---

## Políticas de Seguridad (Row Level Security - RLS)

Todas las tablas del esquema `public` tienen **Row Level Security (RLS)** activado para proteger la información directamente en PostgreSQL:

### 1. Tabla `public.perfiles`
* **Cada quien ve su perfil (`SELECT`):** Permite a cada usuario autenticado consultar únicamente su propio registro (`id = auth.uid()`).
* **Todos ven los perfiles de empresas (`SELECT`):** Permite visualizar los datos de perfiles con `rol = 'empresa'` para mostrar el nombre de la organización en el catálogo de vacantes.
* **La empresa ve a quien aplicó a sus vacantes (`SELECT`):** Autoriza a una empresa a leer los datos de contacto y experiencia únicamente de los candidatos postulados a sus vacantes mediante `empresa_ve_candidato(id)`.
* **Cada quien edita su perfil (`UPDATE`):** Permite actualizar solo el perfil propio (`id = auth.uid()`), restringiendo las columnas modificables con `GRANT UPDATE` para impedir que un usuario se autoasigne `rol = 'admin'` o `aprobado = true`.

### 2. Tabla `public.vacantes`
* **Ver vacantes activas o las propias (`SELECT`):** Muestra al público únicamente vacantes con `estado = 'activa'`, mientras cada empresa puede ver todas sus vacantes sin importar su estado (`empresa_id = auth.uid()`).
* **El candidato sigue viendo las vacantes a las que aplicó (`SELECT`):** Garantiza que el candidato conserve visibilidad sobre las vacantes de su historial de solicitudes aunque la empresa las pause o cierre (`candidato_aplico(id)`).
* **Solo empresas publican, a su nombre (`INSERT`):** Verifica que el usuario tenga `rol = 'empresa'` (`mi_rol()`) y que `empresa_id` coincida con `auth.uid()`.
* **La empresa edita sus vacantes (`UPDATE`):** Permite pausar, reactivar, cerrar o modificar únicamente vacantes pertenecientes a la empresa autenticada (`empresa_id = auth.uid()`).

### 3. Tabla `public.solicitudes`
* **Candidato ve las suyas; empresa ve las de sus vacantes (`SELECT`):** Aísla las postulaciones para que cada candidato vea solo las propias (`candidato_id = auth.uid()`) y cada empresa vea solo las asociadas a sus vacantes.
* **Solo candidatos aprobados se postulan (`INSERT`):** Exige que `candidato_id = auth.uid()`, que el estatus inicial sea `'Enviada'` y que `candidato_aprobado()` sea `true` (complementado por `UNIQUE(vacante_id, candidato_id)` para evitar duplicados).
* **Candidato cancela si no está resuelta (`UPDATE`):** Permite al candidato cambiar el estatus a `'Cancelada'` únicamente mientras la solicitud sigue en `'Enviada'` o `'En revisión'`.
* **Empresa cambia el estatus (`UPDATE`):** Permite a la empresa dueña de la vacante actualizar el estatus a `'En revisión'`, `'Aceptada'` o `'Rechazada'` siempre que no haya sido cancelada previamente (protegido a nivel de columna con `GRANT UPDATE (estatus)`).
   npm install

   ### **Captura de pantalla de la base de datos completa
   ![Diagrama Relacional - Supabase Schema Visualizer](./public/img/image_2026-11-28_194342886.png)
