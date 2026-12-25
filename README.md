# Fulgor

Arena de combate anime en 3D para el navegador, con doce peleadores originales.

**Página:** https://kelvinhe04.github.io/fulgor-arena/

- **Transformaciones:** cada peleador tiene un estado base y tres formas con aura, pelo, adornos y relámpagos propios.
- **Fusiones:** cualquier pareja puede fusionarse (132 combinaciones según quién va primero).
- **Técnicas:** 48 ataques con nombre propio, más un choque de energías entre los dos peleadores.
- **Combate automático:** los dos peleadores se transforman y atacan solos.
- **Guía de Dragon Ball:** 214 personajes en texto, con buscador y filtro por serie.

Los peleadores, nombres, técnicas y escenario son creaciones originales. La guía es una referencia de aficionados escrita con palabras propias, sin imágenes, audio ni relación con los dueños de Dragon Ball.

## Controles

| Acción | Control |
| --- | --- |
| Girar la cámara | Arrastrar |
| Acercar | Rueda del ratón |
| Técnicas | Teclas 1 a 4 |
| Cambiar de forma | T |
| Fusionar | F |

## Desarrollo

```
npm install
npm run dev
npm run build
```

Cada `push` a `main` publica la página con GitHub Actions.

## Créditos

- **Modelos 3D:** muestras de VRoid Studio, de VRoid Project (pixiv), [publicadas en OpenGameArt como CC0](https://opengameart.org/content/vroid-studio-cc0-models). Se combinaron cuerpos y peinados y se repintaron las texturas.
- **Animaciones:** [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) y [Universal Animation Library 2](https://quaternius.com/packs/universalanimationlibrary2.html) de Quaternius, CC0.
- **Motor:** [three.js](https://threejs.org) y [three-vrm](https://github.com/pixiv/three-vrm), licencia MIT.
- **Tipografías:** Anybody y Barlow Semi Condensed, licencia OFL.
- **Sonido, efectos y poses de ataque:** generados por código en este proyecto.
