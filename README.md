# Clima Claro

Aplicación web responsive para consultar el clima actual de una ciudad, guardar
ciudades favoritas en el navegador y conocer las fuentes de datos utilizadas.

## Funcionalidades

- Búsqueda de ciudades desde la página de inicio.
- Consulta de condiciones actuales mediante Open-Meteo.
- Estados de carga y mensajes de error para búsquedas inválidas o fallidas.
- Guardado y eliminación de ciudades favoritas en el almacenamiento local del
  navegador.
- Páginas de Inicio, Buscar, Favoritos y Acerca de.

## Tecnologías

- Next.js 16 con App Router
- React y TypeScript
- Tailwind CSS
- Open-Meteo Geocoding API y Weather Forecast API

## Requisitos

- Node.js 20.9.0 o posterior
- npm

## Instalación y uso

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Rutas

| Ruta | Descripción |
| --- | --- |
| `/` | Página inicial y búsqueda de ciudades |
| `/buscar?ciudad=Madrid` | Resultado de la búsqueda meteorológica |
| `/favoritos` | Ciudades favoritas guardadas en este navegador |
| `/acerca-de` | Información sobre la aplicación y sus fuentes |
| `/api/clima?ciudad=Madrid` | Route Handler que consulta ubicación y clima |

## API y variables de entorno

La aplicación consulta Open-Meteo desde el Route Handler `/api/clima`. El
servicio público seleccionado no requiere una clave API, por lo que actualmente
no se necesitan variables de entorno ni un archivo `.env.local`.

El archivo [`.env.example`](./.env.example) documenta esta decisión. Si en el
futuro se añade una API que requiera credenciales, define sus variables en
`.env.local`, documenta sus nombres en `.env.example` y no publiques los valores
secretos.

Open-Meteo y GeoNames se atribuyen en los resultados meteorológicos. Los datos
se ofrecen bajo la licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
El uso gratuito de Open-Meteo está destinado a proyectos no comerciales y sujeto
a sus [condiciones de uso](https://open-meteo.com/en/terms).

## Comandos

```bash
npm run dev    # Servidor de desarrollo
npm run lint   # Revisión de código
npm run build  # Compilación de producción
npm run start  # Ejecutar la compilación de producción
```

## Despliegue

La aplicación todavía no está desplegada. Después de publicarla en Vercel u
otra plataforma, añade aquí la URL pública.

## Proceso de Vibe Coding

Consulta [VIBE_CODING.md](./VIBE_CODING.md) para ver los prompts principales,
las decisiones técnicas, las iteraciones y los problemas resueltos.

## Repositorio

Los cambios están registrados en Git local. El repositorio público de GitHub
todavía está pendiente de crear y enlazar.
