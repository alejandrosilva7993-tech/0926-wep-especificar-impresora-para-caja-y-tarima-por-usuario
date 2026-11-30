# 0926-WEP — Especificar impresora para caja y tarima por usuario

Prototipo HTML de la pantalla **Etiqueta de impresión** con la sección **Impresoras por usuario**.

Los estilos, layout y componentes reutilizan el shell WEP y los tokens del prototipo
`0826-WEP-Modificaciones pantalla impresión etiquetas productos` (top bar, sidebar, campos de
40 px, tipografías Inter/Roboto, colores `#596c7b`, `#2196f3`, `#d6d6d6`, `#00263a`).

## Cómo ejecutarlo

```bash
cd "0926-wep-especificar impresora para caja y tarima por usuario"
python3 -m http.server 8140
```

Abrir <http://localhost:8140/> (redirige a `configuracion-etiqueta-impresion.html`).

## Archivos

Todos los recursos están en un solo nivel, sin carpetas hijas.

| Archivo | Rol |
| --- | --- |
| `index.html` | Redirección al prototipo |
| `configuracion-etiqueta-impresion.html` | Pantalla del prototipo |
| `wep-label-config.css` | Componentes de esta pantalla |
| `wep-label-config.js` | Precarga y listado de impresoras del microservicio |
| `wep-asn-print.css` | Tokens y componentes base del formulario WEP |
| `wep-topbar.css`, `wep-sidebar.css` | Shell WEP |
| `icon-*.svg`, `logo-wep-icon.svg`, `badge-*.svg`, `hamburger-color.svg` | Iconografía |

## Cobertura de la historia de usuario

- Nombre de la configuración de etiqueta de impresión como título de la pantalla.
- **Usuario** y **Almacén** (strings) precargados y de solo lectura.
- Después de **Almacén**:
  - **Impresora de etiquetas** con las impresoras configuradas en el microservicio de impresión.
  - Se permite seleccionar una impresora del listado.
- **Guardar** se habilita cuando hay una impresora seleccionada.

## Datos de prueba

Impresoras del microservicio: `ZEBRA-CEDIS-01` a `ZEBRA-CEDIS-04`, `HONEYWELL-PM45-01` y
`HONEYWELL-PM45-02`.
