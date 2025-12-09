Frontend ↔ Backend integration notes

- Backend base URL: `http://localhost:8080` (default Spring Boot port)
- API base path: `/api` as used by backend controllers (e.g. `/api/productos`)

What I added in `src/app`:
- `api.config.ts` — central `API_BASE` (default `http://localhost:8080/api`).
- `models/` — TypeScript interfaces mirroring backend DTOs: `Producto`, `Categoria`, `Movimiento`.
- `services/` — Angular services using `HttpClient`:
  - `ProductoService` -> `/api/productos` (CRUD)
  - `CategoriaService` -> `/api/categorias` (CRUD)
  - `MovimientoService` -> `/api/movimientos` (create + `GET /producto/{id}`)

How to run frontend for development

1. Install dependencies (from `frontend/`):

```powershell
cd frontend
npm install
```

2. Run dev server:

```powershell
npm start
```

Notes on CORS and backend
- Backend `WebConfig` already allows CORS from `http://localhost:4200`, so you can call the API directly.
- If you prefer a proxy, create `proxy.conf.json` in `frontend/` and pass `--proxy-config` to `ng serve`.

Next possible steps (tell me if you want me to do these):
- Add a small example component that lists `productos` using `ProductoService`.
- Add unit tests for the services (Jasmine/Karma already configured).
- Add an Angular `proxy.conf.json` and update `package.json` scripts to use it.
