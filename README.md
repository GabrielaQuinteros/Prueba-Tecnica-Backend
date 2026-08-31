<div align="center">

# 📦 Boxful Backend

API REST para el registro de usuarios, creación de envíos, historial de órdenes y cálculo de liquidaciones.

![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?logo=mongodb&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?logo=docker&logoColor=white)

</div>

---

## 📖 Descripción

Este repositorio contiene la API del proyecto realizado para la prueba técnica de Boxful.

El backend permite registrar usuarios, iniciar sesión, crear órdenes de envío y consultar su historial. También incluye el punto extra relacionado con pago contra entrega, costos de envío por día, webhooks y cálculo de liquidaciones.

El frontend del proyecto se encuentra en:

🔗 [Prueba Técnica Boxful - Frontend](https://github.com/GabrielaQuinteros/Prueba-Tecnica-Frontend)

## ✨ Funcionalidades

### Funcionalidades principales

- Registro de usuarios.
- Inicio de sesión.
- Autenticación mediante JWT.
- Protección de rutas privadas.
- Contraseñas almacenadas utilizando hash.
- Creación de órdenes.
- Almacenamiento de órdenes en MongoDB.
- Consulta del historial del usuario autenticado.
- Ordenamiento descendente de las órdenes.
- Filtros por fecha aplicados directamente en MongoDB.
- Validación de los datos recibidos.

### Punto extra

- Órdenes con pago contra entrega, también llamado PCE o COD.
- Registro del monto esperado al crear la orden.
- Registro del monto real recolectado.
- Actualización del estado mediante webhook.
- Estados separados para órdenes pendientes, entregadas y pagadas.
- Costos de envío configurables según el día de la semana.
- Comisión COD del `0.01%`.
- Comisión máxima de `$25.00` por orden.
- Cálculo de la liquidación de cada orden.
- Cálculo del monto total a liquidar al comercio.
- Seeder para configurar los costos semanales.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| NestJS | Creación de la API y organización por módulos |
| TypeScript | Tipado del proyecto |
| MongoDB | Base de datos |
| Prisma ORM | Acceso y consultas a MongoDB |
| JWT | Autenticación de usuarios |
| bcryptjs | Protección de contraseñas |
| class-validator | Validación de los DTO |
| Jest | Pruebas unitarias y E2E |
| Docker | Ejecución local de MongoDB |

---

## 📁 Estructura principal

```text
backend/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── auth/
│   │   ├── dto/
│   │   ├── guards/
│   │   ├── auth.controller.ts
│   │   ├── auth.module.ts
│   │   └── auth.service.ts
│   ├── orders/
│   │   ├── dto/
│   │   ├── orders.controller.ts
│   │   ├── orders.module.ts
│   │   ├── orders.service.ts
│   │   ├── settlement.service.ts
│   │   ├── shipping-cost.service.ts
│   │   └── webhooks.controller.ts
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   ├── prisma.service.ts
│   │   └── seed.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
├── docker-compose.yml
├── package.json
└── README.md
```

---

## ✅ Requisitos

Antes de iniciar el proyecto se necesita:

- Node.js 20 o superior.
- npm.
- Docker Desktop.
- Git.

MongoDB Compass es opcional, pero puede utilizarse para revisar visualmente las colecciones y documentos almacenados.

---

## 🚀 Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/GabrielaQuinteros/Prueba-Tecnica-Backend.git
cd Prueba-Tecnica-Backend
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Crear las variables de entorno

Crea un archivo llamado `.env` en la raíz del backend.

```env
DATABASE_URL="mongodb://localhost:27017/boxful?replicaSet=rs0"
JWT_SECRET="coloca_aqui_una_clave_segura"
WEBHOOK_SECRET="coloca_aqui_el_secreto_del_webhook"
PORT=3000
```

> [!IMPORTANT]
> El archivo `.env` no debe subirse a GitHub porque contiene información privada. El repositorio incluirá un archivo `.env.example` como guía.

### 4. Levantar MongoDB

```bash
docker compose up -d
```

La primera vez que se crea el contenedor se debe iniciar el replica set:

```bash
docker exec boxful-mongodb mongosh --eval "rs.initiate()"
```

Este último comando solamente es necesario durante la primera configuración del contenedor.

### 5. Preparar Prisma

```bash
npx prisma generate
npx prisma db push
```

### 6. Configurar los costos de envío

```bash
npm run seed
```

El seeder crea o actualiza los siete costos semanales.

### 7. Iniciar el backend

```bash
npm run start:dev
```

La API estará disponible en:

```text
http://localhost:3000
```

Si aparece el siguiente mensaje, significa que inició correctamente:

```text
Nest application successfully started
```

---

## 🌱 Seeder de costos

Los costos iniciales utilizados para la prueba son:

| Día | Costo |
| --- | ---: |
| Lunes | $3.00 |
| Martes | $3.00 |
| Miércoles | $3.00 |
| Jueves | $3.00 |
| Viernes | $3.50 |
| Sábado | $4.00 |
| Domingo | $4.50 |

Estos datos se almacenan en la colección `ShippingCost`.

No se agregó una pantalla administrativa porque el documento de la prueba indica que la configuración puede realizarse directamente en la base de datos.

---

## 🗃️ Modelos de la base de datos

### User

Almacena los datos del usuario:

- Nombre y apellido.
- Sexo.
- Fecha de nacimiento.
- Correo electrónico.
- Número de WhatsApp.
- Hash de la contraseña.
- Fechas de creación y actualización.

### Order

Almacena la información completa del envío:

- Número de orden.
- Usuario propietario.
- Dirección de recolección.
- Fecha programada.
- Información del destinatario.
- Paquetes.
- Estado de la orden.
- Datos de pago contra entrega.
- Costo de envío.
- Comisión.
- Liquidación.

### ShippingCost

Almacena el costo correspondiente a cada día de la semana.

---

## 🔐 Autenticación

Las rutas de órdenes utilizan un token JWT.

Después de registrarse o iniciar sesión, la API devuelve:

```json
{
  "accessToken": "TOKEN_JWT",
  "user": {
    "id": "ID_DEL_USUARIO",
    "firstName": "Gabriela",
    "lastName": "Quinteros",
    "email": "usuario@example.com"
  }
}
```

Para acceder a una ruta protegida se debe enviar:

```text
Authorization: Bearer TOKEN_JWT
```

Las contraseñas nunca se almacenan directamente. Antes de guardar un usuario se genera un hash utilizando `bcryptjs`.

---

## 🔗 Endpoints

### Registro

```http
POST /auth/register
```

Ejemplo:

```json
{
  "firstName": "Gabriela",
  "lastName": "Quinteros",
  "gender": "female",
  "birthDate": "1998-06-15",
  "email": "gabriela@example.com",
  "whatsappCountryCode": "+503",
  "whatsappNumber": "70000000",
  "password": "Password123!",
  "repeatPassword": "Password123!"
}
```

### Inicio de sesión

```http
POST /auth/login
```

```json
{
  "email": "gabriela@example.com",
  "password": "Password123!"
}
```

### Crear una orden

```http
POST /orders
```

Esta ruta necesita autenticación.

```json
{
  "pickupAddress": "Colonia Las Magnolias, San Salvador",
  "scheduledDate": "2026-09-01T10:00:00.000Z",
  "cashOnDelivery": true,
  "expectedCollectionAmount": 75,
  "recipient": {
    "firstName": "Ana",
    "lastName": "Prueba",
    "email": "ana@example.com",
    "phoneCountryCode": "+503",
    "phoneNumber": "70000000",
    "address": "Calle Principal 123",
    "department": "San Salvador",
    "municipality": "San Salvador",
    "referencePoint": "Frente al parque",
    "instructions": "Llamar antes de entregar"
  },
  "packages": [
    {
      "lengthCm": 15,
      "heightCm": 12,
      "widthCm": 10,
      "weightLb": 3,
      "content": "Producto de prueba"
    }
  ]
}
```

Para crear una orden sin pago contra entrega:

```json
{
  "cashOnDelivery": false
}
```

En ese caso no es necesario enviar `expectedCollectionAmount`.

### Consultar el historial

```http
GET /orders
```

Devuelve únicamente las órdenes pertenecientes al usuario autenticado y las ordena desde la más reciente hasta la más antigua.

### Filtrar órdenes

```http
GET /orders?from=2026-08-01&to=2026-08-31
```

Los filtros se aplican directamente en la consulta realizada a MongoDB.

También es posible utilizar solamente una fecha:

```http
GET /orders?from=2026-08-01
```

```http
GET /orders?to=2026-08-31
```

### Consultar la liquidación

```http
GET /orders/settlement-summary
```

Respuesta:

```json
{
  "amountToSettle": 71.99
}
```

---

## 📬 Webhook

El webhook permite que un servicio externo actualice una orden cuando sea entregada o pagada.

```http
POST /webhooks/orders/:orderNumber/status
```

Debe incluir el encabezado:

```text
x-webhook-secret: SECRETO_CONFIGURADO
```

### Marcar una orden como entregada

```json
{
  "status": "DELIVERED"
}
```

### Marcar una orden como pagada

```json
{
  "status": "PAID",
  "actualCollectedAmount": 75
}
```

El monto real es opcional porque puede recibirse en una actualización diferente. Si se proporciona, puede ser distinto al monto esperado inicialmente.

Un secreto incorrecto recibe una respuesta `401 Unauthorized`.

---

## 💵 Cálculo de liquidación

### Orden COD/PCE

Cuando la orden es pagada:

```text
Liquidación = monto real recolectado - costo de envío - comisión COD
```

La comisión se calcula así:

```text
Comisión = monto real recolectado × 0.0001
```

Esto equivale al `0.01%`.

La comisión tiene un máximo de `$25.00` por orden.

Ejemplo:

```text
Monto recolectado: $80.00
Costo de envío:     $3.00
Comisión COD:       $0.008
Liquidación:        $76.992
```

### Orden sin COD/PCE

```text
Liquidación = - costo de envío
```

Por ejemplo, si el envío cuesta `$4.50`, la liquidación inicial será `-$4.50`.

Esto permite que el total del comercio represente tanto el dinero que debe recibir como los costos pendientes por envíos sin cobro.

---

## 📌 Estados de una orden

| Estado | Significado |
| --- | --- |
| `PENDING` | La orden fue creada y está pendiente |
| `DELIVERED` | La orden fue entregada |
| `PAID` | El pago fue confirmado |

El estado inicial de todas las órdenes es `PENDING`.

---

## 🧪 Pruebas

### Pruebas unitarias

```bash
npm test -- --runInBand
```

Las pruebas cubren:

- Creación de los servicios y controladores.
- Consulta de costos por día.
- Liquidación de órdenes COD y no COD.
- Comisión máxima de `$25`.
- Seguridad del webhook.
- Actualización del monto real.
- Resumen de liquidación.

### Pruebas E2E

```bash
npm run test:e2e -- --runInBand
```

### Compilación

```bash
npm run build
```

### Análisis estático

```bash
npm run lint
```

---

## 📜 Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run start:dev` | Ejecuta el servidor en modo desarrollo |
| `npm run build` | Compila el proyecto |
| `npm test -- --runInBand` | Ejecuta las pruebas unitarias |
| `npm run test:e2e -- --runInBand` | Ejecuta las pruebas E2E |
| `npm run lint` | Revisa el código |
| `npm run seed` | Configura los costos semanales |

---

## ⚠️ Errores comunes

### El puerto 3000 ya está ocupado

```text
EADDRINUSE: address already in use :::3000
```

Esto significa que ya existe otra instancia del backend funcionando. Se debe cerrar el proceso anterior antes de iniciar uno nuevo.

### Prisma muestra un error `EPERM`

En Windows puede ocurrir si el backend está utilizando el archivo del motor de Prisma.

Primero se debe detener el backend y después ejecutar:

```bash
npx prisma generate
```

### MongoDB solicita un replica set

Comprueba que el contenedor esté activo:

```bash
docker ps
```

Después ejecuta:

```bash
docker exec boxful-mongodb mongosh --eval "rs.initiate()"
```

Si el replica set ya estaba iniciado, MongoDB mostrará un mensaje indicándolo y no es necesario repetirlo.

---

## 📝 Anotaciones del desarrollo

- Las tecnologías indicadas en la prueba se presentaban como sugeridas. Para el backend se utilizaron NestJS, MongoDB y Prisma.
- Los filtros del historial se procesan en el backend para evitar descargar todas las órdenes y filtrarlas únicamente en el navegador.
- Cada usuario solamente puede consultar sus propias órdenes.
- Los costos semanales se guardan en MongoDB para que puedan cambiarse sin modificar el código.
- El monto esperado y el monto real se guardan por separado porque pueden ser diferentes.
- La liquidación COD se calcula utilizando el monto real recibido mediante webhook.
- No se implementó una liquidación manual o automática porque el documento indica que ese proceso no forma parte del alcance.
- La descarga CSV pertenece al frontend y es opcional según los requerimientos.
- Para esta prueba los montos se manejan como valores numéricos. En una aplicación financiera de producción sería recomendable utilizar centavos enteros o un tipo decimal para tener mayor control sobre la precisión.
- El webhook utiliza un secreto compartido. En un ambiente de producción también podría agregarse una firma HMAC, control de idempotencia y registro de eventos recibidos.

---

## 🔭 Posibles mejoras

Estas mejoras no forman parte de los requerimientos actuales, pero podrían agregarse en una siguiente versión:

- Documentación interactiva con Swagger.
- Renovación de tokens.
- Recuperación de contraseña.
- Pruebas E2E para el flujo completo de autenticación y órdenes.
- Registro de eventos recibidos por webhook.
- Idempotencia para evitar procesar dos veces la misma actualización.
- Panel para administrar los costos de envío.
- Despliegue de MongoDB y la API en la nube.

---

## 👩‍💻 Autora

Desarrollado por **Gabriela Quinteros** como parte de la prueba técnica Full Stack de Boxful.