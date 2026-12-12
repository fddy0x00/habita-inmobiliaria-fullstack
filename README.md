# HABITA | Propiedades, Limpieza y Mantención

**Tu propiedad, siempre lista.**

HABITA es una plataforma web Full Stack desarrollada para integrar servicios inmobiliarios, limpieza profesional y mantención de propiedades en un mismo espacio digital.

El proyecto busca ofrecer una experiencia sencilla y elegante para que los usuarios puedan explorar propiedades, conocer los servicios disponibles y solicitar cotizaciones directamente desde la plataforma.

## Características principales

- Landing page responsive y adaptable a dispositivos móviles.
- Catálogo dinámico de propiedades.
- Filtros por operación: venta y arriendo.
- Buscador de propiedades por nombre o ubicación.
- Catálogo de servicios de limpieza y mantención.
- Carrito de servicios con gestión de cantidades.
- Persistencia local del carrito.
- Envío de solicitudes de cotización.
- Almacenamiento de solicitudes en MongoDB.
- API REST para administrar propiedades y servicios.
- Protección básica de endpoints administrativos.
- Configuración de seguridad mediante Helmet, CORS y Rate Limiting.

## Tecnologías utilizadas

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript
- Lucide React

### Backend
- Node.js
- Express.js
- API REST
- Mongoose

### Base de datos
- MongoDB Atlas

### Infraestructura y despliegue
- Git y GitHub
- Vercel (Frontend)
- Railway (Backend)

## Arquitectura del proyecto

```text
habita-inmobiliaria-fullstack/
│
├── client/
│   ├── public/
│   └── src/
│       ├── services/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
│
├── server/
│   └── src/
│       ├── config/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── scripts/
│       ├── app.js
│       └── server.js
│
├── package.json
└── README.md
```

## Instalación y configuración

### Requisitos previos

- Node.js 20 o superior.
- npm.
- Cuenta en MongoDB Atlas.
- Git.

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU-USUARIO/habita-inmobiliaria-fullstack.git

cd habita-inmobiliaria-fullstack
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear el archivo `server/.env` utilizando como referencia `server/.env.example`.

```env
PORT=4000
NODE_ENV=development

MONGODB_URI=TU_URI_DE_MONGODB_ATLAS

CLIENT_URL=http://localhost:5173

ADMIN_API_KEY=TU_CLAVE_SECRETA
```

Crear también `client/.env`:

```env
VITE_API_URL=http://localhost:4000/api
```

**Importante:** Nunca subir archivos `.env`, contraseñas o claves privadas al repositorio.

### 4. Cargar datos iniciales

Con MongoDB configurado:

```bash
npm run seed
```

Este comando carga propiedades y servicios de demostración.

### 5. Ejecutar el proyecto

Desde la carpeta raíz:

```bash
npm run dev
```

Frontend:
http://localhost:5173

Backend:
http://localhost:4000

Verificación de API:
http://localhost:4000/api/health

## Endpoints principales

| Método | Endpoint | Función |
|---|---|---|
| GET | /api/health | Estado de API |
| GET | /api/properties | Listar propiedades |
| GET | /api/services | Listar servicios |
| POST | /api/orders | Crear solicitud |
| GET | /api/orders | Consultar solicitudes (admin) |

Los endpoints administrativos requieren autenticación mediante la clave configurada en el backend.

## Seguridad

El backend incorpora medidas iniciales de protección:

- Helmet para cabeceras HTTP.
- CORS para controlar los orígenes permitidos.
- Express Rate Limit para limitar solicitudes.
- Variables de entorno para proteger credenciales.
- Validaciones de datos en las solicitudes.
- Verificación de precios desde el servidor.

La autenticación administrativa completa y los roles de usuario quedan como mejoras futuras.

## Estado del proyecto

**En desarrollo.**

Actualmente se trabaja en la integración completa entre frontend, backend y base de datos.

Funcionalidades futuras:
- Panel administrativo visual.
- Gestión de clientes y usuarios.
- Autenticación y autorización por roles.
- Integración de pasarela de pago.
- Gestión avanzada de reservas y servicios.
- Notificaciones automáticas.

## Autor

Desarrollado por **Freddy Saldivia**.

Proyecto independiente de desarrollo web Full Stack.

## Licencia

Todos los derechos reservados. El uso, modificación o distribución de este proyecto requiere autorización de su propietario.
