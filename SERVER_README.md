# Bun.js Server

## Descripción

Servidor HTTP simple creado con Bun.js que expone un endpoint para listar posts.

## Requisitos

- [Bun](https://bun.sh/) instalado en tu sistema

Para instalar Bun en Windows:
```bash
powershell -c "irm bun.sh/install.ps1 | iex"
```

## Endpoint Disponible

### GET /posts

Lista todos los posts disponibles.

**URL:** `http://localhost:3001/posts`

**Método:** `GET`

**Respuesta exitosa:**
```json
[
  {
    "id": 1,
    "title": "Getting Started with Next.js",
    "summary": "Learn the basics of Next.js and how to build modern web applications.",
    "thumbnail": "/placeholder-1.jpg"
  },
  {
    "id": 2,
    "title": "TypeScript Best Practices",
    "summary": "Discover the best practices for writing clean and maintainable TypeScript code.",
    "thumbnail": "/placeholder-2.jpg"
  }
  // ... más posts
]
```

## Cómo ejecutar el servidor

1. Asegúrate de tener Bun instalado
2. Ejecuta el servidor:

```bash
bun run server.ts
```

3. El servidor estará disponible en `http://localhost:3001`

## Probar el endpoint

### Usando curl:
```bash
curl http://localhost:3001/posts
```

### Usando el navegador:
Abre `http://localhost:3001/posts` en tu navegador

### Usando fetch en JavaScript:
```javascript
fetch('http://localhost:3001/posts')
  .then(res => res.json())
  .then(data => console.log(data));
```

## Estructura del Post

Cada post tiene la siguiente estructura:

```typescript
interface Post {
  id: number;
  title: string;
  summary: string;
  thumbnail: string;
}
```

## Datos Mock

El servidor contiene 6 posts de ejemplo que se sirven desde un array en memoria. No se requiere base de datos ni dependencias externas.
