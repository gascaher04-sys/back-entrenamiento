# Entrenamiento Elite Backend

API REST sencilla para sincronizar entrenamientos de la app mobile.

## Requisitos

- Node.js 18+
- MongoDB Atlas

## Variables de entorno

Usa `.env.example` como referencia:

```env
PORT=3000
MONGODB_URI=tu_cadena_de_conexion
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar en local

```bash
npm run dev
```

## Desplegar en Render

- Crea un Web Service.
- Configura el comando de arranque como `npm start`.
- Agrega `MONGODB_URI` en las variables de entorno.
- Render inyectará `PORT` automáticamente.

## Endpoints

### `POST /workouts`

Recibe o actualiza un entrenamiento por `id`.

```json
{
  "id": "string-uuid",
  "type": "Running",
  "value": 10.5,
  "unit": "km",
  "durationMinutes": 45,
  "date": "15/05",
  "timestamp": 1715784000000
}
```

### `GET /workouts`

Devuelve todos los entrenamientos ordenados por `timestamp` descendente.
