# AMAMA

AMAMA es un proyecto de branding experiencial creado para el TFG de diseño gráfico. Presenta cenas privadas acompañadas de piezas gráficas propias: manteles, menús, servilletas y otros soportes.

Esta web es una base estática y funcional. La reserva es únicamente un prototipo visual: no envía datos ni realiza pagos.

## Requisitos

- Node.js 22.23.4 o superior
- npm
- Git

## Arrancar en local

```sh
npm install
npm run dev
```

Astro mostrará la dirección local, normalmente `http://localhost:4321`.

Para comprobar el proyecto de producción:

```sh
npm run build
npm run preview
```

## Añadir una cena

1. Crea un archivo Markdown en `src/content/cenas/`, por ejemplo `cena-03.md`.
2. Completa el bloque de metadatos con `numero`, `fecha`, `titulo`, `menu`, `localizacion`, `portada` y `piezas`.
3. Usa un nombre de archivo estable: se convertirá en el identificador de la ruta `/archivo/<nombre>`.
4. Ejecuta `npm run dev` y revisa `/archivo` y la página dinámica.

Los archivos incluidos con los nombres `cena-01.md` y `cena-02.md` contienen datos de prueba claramente identificados.

### Ejemplo

```md
---
numero: 3
fecha: 2026-06-12
titulo: "Nombre de la cena"
menu:
  - "Primer plato"
  - "Segundo plato"
localizacion: "Valencia, barrio o ciudad"
portada: "amama/cenas/cena-03-portada"
piezas:
  - id: "c3-menu"
    tipo: "menu"
    titulo: "Menú de la cena"
    imagen: "amama/cenas/cena-03-menu"
    soporte: "Papel"
    tecnica: "Serigrafía"
---

Descripción opcional de la cena.
```

## Cloudinary

Las imágenes no contienen URL externas escritas en las componentes. Se gestionan mediante `src/lib/cloudinary.ts`.

1. Copia `.env.example` como `.env`.
2. Sustituye `tu-cloud-name` por el cloud name público de Cloudinary:

```env
PUBLIC_CLOUDINARY_CLOUD_NAME=tu-cloud-name
```

3. Añade en los datos de cada cena el identificador público de cada imagen de Cloudinary, sin escribir el dominio completo.

Si `PUBLIC_CLOUDINARY_CLOUD_NAME` no está definido, las imágenes usarán automáticamente `public/placeholder.svg`.

## Despliegue en Vercel

1. Crea un repositorio en GitHub y sube el proyecto.
2. Importa el repositorio desde Vercel.
3. Usa el framework `Astro`; Vercel puede detectar los comandos automáticamente.
4. Configura `PUBLIC_CLOUDINARY_CLOUD_NAME` en las variables de entorno de Vercel si usarás imágenes reales.
5. Conecta el repositorio para que:
   - cada push a `main` genere una publicación;
   - las demás ramas generen previsualizaciones.

## Estructura principal

```text
src/
├── content/cenas/
├── components/
├── layouts/Base.astro
├── lib/cloudinary.ts
├── pages/
├── styles/
public/
```
