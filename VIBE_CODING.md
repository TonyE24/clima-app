# Proceso de Vibe Coding

## Objetivo

Construir Clima Claro con Next.js 16, App Router, TypeScript y Tailwind CSS,
utilizando un asistente de IA para generar y revisar cambios iterativos.

## Prompts y solicitudes principales

### Pantalla inicial

> En mi proyecto Next.js 16.5 con App Router, TypeScript y Tailwind, crea la
> pantalla inicial de una aplicación de clima llamada “Clima Claro”.
>
> Mantén `src/app/page.tsx` como Server Component. Crea
> `src/app/components/CitySearchForm.tsx` como Client Component, con
> `"use client"` al inicio. El formulario debe tener un campo con etiqueta
> accesible para ingresar una ciudad y un botón para buscar. No permitas enviar
> el campo vacío ni una entrada formada solo por espacios. Al enviar, recorta
> los espacios y navega a `/buscar?ciudad=...` usando `useRouter` de
> `next/navigation`, codificando correctamente el nombre de la ciudad.
>
> Diseña una interfaz limpia y responsive para móvil y escritorio. Incluye
> encabezado con enlaces a Inicio, Buscar, Favoritos y Acerca de, y un mensaje
> breve invitando a buscar una ciudad. Usa solo Tailwind y elementos HTML; no
> instales dependencias.
>
> No conectes ninguna API ni inventes datos del clima. No modifiques archivos
> fuera de los necesarios para esta pantalla.

### Ruta de búsqueda

> Crea `src/app/buscar/page.tsx` para la ruta `/buscar` de mi aplicación Clima
> Claro.
>
> Mantén esta página como Server Component; no agregues `"use client"`. En
> Next.js 16, recibe `searchParams` como una promesa tipada con
> `ciudad?: string | string[]` y resuélvela con `await`. Si `ciudad` es un texto,
> recórtale los espacios y muéstralo en la página. Si falta, está vacío o
> aparece repetido como arreglo, muestra un mensaje amable que invite a iniciar
> una búsqueda y un enlace de regreso a `/`.
>
> Usa Tailwind para mantener el estilo visual de la página inicial y `Link` de
> `next/link` para navegar. Por ahora no consultes APIs, no muestres datos
> meteorológicos inventados y no modifiques otros archivos ni instales
> dependencias.

### Decisiones y solicitudes posteriores

- Se eligió Open-Meteo, sin clave API, para geocodificar ciudades y consultar
  condiciones actuales mediante un Route Handler.
- Se solicitó completar las rutas Favoritos y Acerca de; las ciudades favoritas
  se guardan en el navegador.

## Iteraciones realizadas

- Se reemplazó la plantilla inicial por una interfaz responsive en español.
- El lint indicó que los enlaces internos debían usar `Link` de Next.js en vez
  de elementos `<a>`; se actualizaron los enlaces internos.
- Al añadir la ruta de búsqueda, el build señaló que `searchParams` debía
  resolverse dentro de un límite de `Suspense` debido a la configuración de
  Cache Components. Se añadió una pantalla de espera y se mantuvo el acceso a
  los datos dinámicos en un componente hijo.
- Se creó `/api/clima`, que consulta la Geocoding API y la Weather Forecast API
  de Open-Meteo desde el servidor y valida sus respuestas antes de mostrarlas.
- Se añadieron estados de carga y error y atribución visible a Open-Meteo,
  GeoNames y la licencia CC BY 4.0.
- El lint detectó actualizaciones de estado síncronas dentro de un efecto en la
  primera implementación de favoritos. Se cambió a `useSyncExternalStore` para
  sincronizar el almacenamiento local sin desactivar la regla.
- Se actualizaron los metadatos y el idioma del documento para que la
  aplicación esté en español.

## Decisiones técnicas

- Las páginas de Inicio, Buscar, Favoritos y Acerca de son Server Components por
  defecto. La búsqueda meteorológica y el formulario usan Client Components
  solo donde se necesita interactividad.
- Las llamadas a Open-Meteo pasan por un Route Handler para centralizar la
  validación, los errores y la forma de los datos.
- No se utiliza una clave API: Open-Meteo se eligió por ofrecer los endpoints
  requeridos sin credenciales para este proyecto educativo.
- Los favoritos se guardan en `localStorage`; por ello están disponibles en el
  mismo navegador y dispositivo, no se sincronizan entre dispositivos.
- No se añadieron dependencias.

## Validación

- `npm run lint`
- `npm run build`
- Pruebas HTTP del Route Handler con una ciudad válida, una ciudad inexistente y
  un parámetro vacío.
- Prueba en navegador del flujo de guardar, consultar y quitar un favorito.
- Revisión en navegador de la página Acerca de.

## Historial de commits

- `funcionalidad: crear pantalla inicial de Clima Claro`
- `funcionalidad: crear ruta de búsqueda de ciudad`
- `funcionalidad: consultar el clima con Open-Meteo`
- `funcionalidad: añadir favoritos y página informativa`
- `documentación: documentar instalación y proceso de Vibe Coding`
- `documentación: registrar enlaces de GitHub y despliegue`

## Repositorio y despliegue

- Repositorio público: <https://github.com/TonyE24/clima-app>
- Aplicación en producción: <https://clima-app-jet.vercel.app/>
