# LTech Solutions — Home (React + Vite + Tailwind)

Recreación de la home actual de ltech-solutions.pt (textos PT/EN/ES extraídos
del bundle en vivo), conectada con las páginas estáticas de servicios, zonas
y recursos del sitio.

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

El build genera `dist/assets/main.js` y `dist/assets/main.css`, con los mismos
nombres que el bundle actual, para integrarse en el repo del sitio sin tocar
las páginas estáticas. En el repo vive en `home-src/` y el build compilado
ocupa `assets/main.js` / `assets/main.css` en la rama de trabajo.

## Notas

- Idioma guardado en `localStorage` (`ltech-lang`), como la home actual.
- Flujo de servicio igual al actual: tarjeta/selector selecciona y baja al
  detalle; «Quero este serviço» preselecciona el servicio en el formulario,
  muestra aviso y baja al formulario con resaltado.
- Formulario Formspree existente con reCAPTCHA (misma clave pública).
- Mapa Leaflet con OpenStreetMap, sin API key.
