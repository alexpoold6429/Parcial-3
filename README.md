# Administrador de notas (Angular + JSON)

Requisito: Node.js 18.13+ (recomendado 20).

## Pasos (desde esta carpeta, la que tiene package.json)
1. npm install
2. npm run dev      <- levanta la API (json-server) y Angular a la vez

Se abre http://localhost:4200. Las notas se guardan en db.json.

## Por separado (dos terminales)
- npm run api   -> http://localhost:3000/notas
- npm start     -> http://localhost:4200
