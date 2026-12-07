# Lomas Gas · Landing

Landing de Gas LP a domicilio en CDMX con botones de llamada y WhatsApp, pensada para campañas de Google Ads.

- React 19 + Vite 8
- Responsiva, con barra fija de Llamar/WhatsApp en móvil
- Tema claro, oscuro o automático (según el sistema)

## Uso

```bash
npm install
npm run dev      # http://localhost:5173 (también visible en tu red local)
npm run build    # genera dist/
```

## Dónde cambiar cosas

- `src/config.js`: teléfono, WhatsApp, mensaje prellenado, Facebook.
- `src/tracking.js` e `index.html`: ID y etiquetas de conversión de Google Ads.
