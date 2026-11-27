# API REST de Productos

API desarrollada con Node.js y Express para gestionar productos almacenados en Firebase Firestore. También incluye autenticación mediante JSON Web Tokens para las operaciones de creación y eliminación.

## Tecnologías utilizadas

- Node.js
- Express 5
- Firebase
- Firestore
- JSON Web Token
- dotenv
- CORS

## Requisitos previos

- Node.js
- npm
- Un proyecto de Firebase con Firestore habilitado

## Instalación

```bash
npm install
```

Crear un archivo `.env` a partir de `.env.example` y configurar las variables:

```env
PORT=3000

FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=

JWT_SECRET=
DEMO_EMAIL=
DEMO_PASSWORD=
```

## Ejecución

Modo normal:

```bash
npm start
```

Modo desarrollo con observación de cambios:

```bash
npm run dev
```

El servidor utiliza el puerto indicado por `PORT`. Si no está configurado, usa el puerto `3000`.

Al iniciarse, la API estará disponible en:

```text
http://localhost:3000
```

## Organización del proyecto

```text
.
├── index.js
├── package.json
├── .env.example
└── src
    ├── config
    │   └── firebase.js
    ├── controllers
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── middlewares
    │   └── auth.middleware.js
    ├── models
    │   ├── products.model.js
    │   └── user.model.js
    ├── routes
    │   ├── auth.router.js
    │   └── products.router.js
    └── services
        ├── auth.service.js
        └── products.service.js
```

## Arquitectura

El flujo implementado para los productos es:

```text
Ruta → Controlador → Servicio → Modelo → Firestore
```

- Las rutas registran los métodos HTTP y aplican el middleware de autenticación cuando corresponde.
- Los controladores validan las solicitudes y gestionan las respuestas HTTP.
- Los servicios conectan las operaciones de los controladores con los modelos.
- El modelo `products.model.js` realiza las operaciones sobre la colección `productos` de Firestore.
- La configuración de Firebase se encuentra en `src/config/firebase.js`.

## Base de datos

Los productos se almacenan en la colección `productos` de Firestore.

Un producto tiene la siguiente estructura:

```json
{
  "nombre": "Producto de ejemplo",
  "precio": 100
}
```

Cuando se obtiene un producto desde Firestore, la API agrega el identificador del documento:

```json
{
  "id": "documento123",
  "nombre": "Producto de ejemplo",
  "precio": 100
}
```

## Endpoints

### Ruta de prueba

#### `GET /prueba`

Comprueba que el servidor está funcionando.

Respuesta:

```json
"La ruta de prueba funciona correctamente"
```

---

### Inicio de sesión

#### `POST /api/auth/login`

Valida las credenciales definidas en las variables de entorno `DEMO_EMAIL` y `DEMO_PASSWORD`.

Body:

```json
{
  "email": "administrador@ejemplo.com",
  "password": "tu-contrasena"
}
```

Respuesta exitosa:

```json
{
  "token": "jwt-generado"
}
```

- `422`: faltan el email o la contraseña.
- `401`: las credenciales no coinciden.
- `200`: credenciales válidas y token generado.

El token generado tiene una duración de una hora.

---

### Obtener todos los productos

#### `GET /api/products`

No requiere autenticación.

Respuesta exitosa:

```json
[
  {
    "id": "documento123",
    "nombre": "Producto de ejemplo",
    "precio": 100
  }
]
```

- `200`: productos obtenidos correctamente.
- `500`: error al consultar Firestore.

---

### Obtener un producto por ID

#### `GET /api/products/:id`

No requiere autenticación.

Ejemplo:

```text
GET /api/products/documento123
```

Respuesta exitosa:

```json
{
  "id": "documento123",
  "nombre": "Producto de ejemplo",
  "precio": 100
}
```

- `200`: producto encontrado.
- `404`: el producto no existe.
- `500`: error al consultar Firestore.

---

### Crear un producto

#### `POST /api/products/create`

Requiere autenticación.

Headers:

```http
Authorization: Bearer <token>
Content-Type: application/json
```

Body:

```json
{
  "nombre": "Producto nuevo",
  "precio": 150
}
```

Validaciones:

- `nombre` debe ser una cadena de texto no vacía.
- `precio` debe ser un número mayor que cero.

Respuesta:

```json
{
  "mensaje": "Producto creado correctamente",
  "producto": {
    "id": "nuevo-id",
    "nombre": "Producto nuevo",
    "precio": 150
  }
}
```

- `201`: producto creado.
- `400`: los datos no cumplen las validaciones.
- `401`: no se proporcionó token o el formato no corresponde.
- `403`: el token es inválido o venció.
- `500`: error al guardar en Firestore.

---

### Eliminar un producto

#### `DELETE /api/products/:id`

Requiere autenticación.

Headers:

```http
Authorization: Bearer <token>
```

Ejemplo:

```text
DELETE /api/products/documento123
```

Respuesta:

```json
{
  "mensaje": "Producto eliminado correctamente"
}
```

- `200`: producto eliminado.
- `401`: no se proporcionó token o el formato no corresponde.
- `403`: el token es inválido o venció.
- `404`: el producto no existe.
- `500`: error al eliminar el producto.

## Autenticación

La autenticación actual no utiliza Firebase Authentication ni una colección de usuarios. Compara las credenciales recibidas contra:

- `DEMO_EMAIL`
- `DEMO_PASSWORD`

Si coinciden, genera un JWT firmado con `JWT_SECRET` y una duración de una hora.

Las rutas protegidas reciben el token mediante el encabezado:

```http
Authorization: Bearer <token>
```

El middleware:

1. Comprueba que exista el encabezado `Authorization`.
2. Extrae el segundo segmento del encabezado.
3. Verifica el JWT con `JWT_SECRET`.
4. Guarda los datos verificados en `req.usuario`.
5. Permite continuar hacia el controlador.

## Respuesta para rutas inexistentes

Cualquier método o ruta no registrada devuelve:

```json
{
  "mensaje": "Ruta no encontrada"
}
```

Código HTTP: `404`.

## Archivos no integrados al flujo actual

El proyecto contiene los siguientes archivos que actualmente no son utilizados por las rutas registradas:

- `src/services/auth.service.js`
- `src/models/user.model.js`

El login activo se implementa directamente en `src/controllers/auth.controller.js`. El servicio de autenticación presente en el proyecto utiliza variables `ADMIN_USER` y `ADMIN_PASSWORD`, distintas de las variables usadas por el controlador activo.

El modelo de usuarios tiene una implementación incompleta respecto a la configuración exportada por `src/config/firebase.js` y no se importa desde ningún controlador o servicio activo.

## Configuración de CORS

El servidor utiliza `cors()` sin restricciones específicas, por lo que permite solicitudes desde distintos orígenes durante su ejecución.