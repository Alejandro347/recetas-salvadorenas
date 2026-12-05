# Recetas salvadoreñas

Recetario de El Salvador hecho con Next.js 16 y Supabase. Permite buscar recetas por ingrediente o tiempo, ver la preparación paso a paso y dejar reseñas.

**Sitio:** https://recetas-salvadorenas.vercel.app

## Qué incluye

- **App Router** con Server Components, layouts anidados, estados de carga y manejo de errores.
- **Rutas dinámicas:** `/recetas/[slug]` y `/categorias/[slug]`, generadas con `generateStaticParams`.
- **Búsqueda** en `/recetas` con `searchParams`.
- **Supabase** con tres tablas y políticas RLS.
- **Reseñas** que cada visitante puede crear, editar y eliminar sin registrarse.

## Instalación local

Necesitas Node.js 20.9 o superior, pnpm y un proyecto de [Supabase](https://supabase.com).

1. Descarga el proyecto:

   ```bash
   git clone https://github.com/Alejandro347/recetas-salvadorenas.git
   cd recetas-salvadorenas
   pnpm install
   cp .env.example .env.local
   ```

2. En el **SQL Editor** de Supabase, ejecuta primero el archivo de `supabase/migrations/` y después `supabase/seed.sql`.

3. Completa las variables en `.env.local` e inicia el sitio:

   ```bash
   pnpm dev
   ```

4. Abre http://localhost:3000.

## Variables de entorno

| Variable | Dónde encontrarla |
|---|---|
| `SUPABASE_URL` | Supabase, en **Project Settings > Data API** |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase, en **Project Settings > API Keys** |

Solo se usan en el servidor; no llegan al navegador.

## Base de datos

| Tabla | Contenido | Acceso público (RLS) |
|---|---|---|
| `categorias` | 4 categorías | Solo lectura |
| `recetas` | 12 recetas | Solo lectura |
| `resenas` | Opiniones de los visitantes | Lectura; cada visitante cambia solo la suya |

Para reconocer a cada visitante, el sitio guarda un código secreto en una cookie. La base de datos conserva únicamente el hash de ese código y lo compara en cada cambio.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/app` | Páginas, layouts, estados de carga y errores |
| `src/components` | Componentes de la interfaz |
| `src/lib` | Consultas a Supabase y acciones del servidor |
| `supabase` | Tablas, políticas y datos de ejemplo |
