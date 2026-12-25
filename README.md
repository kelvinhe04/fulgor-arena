# Personajes de Dragon Ball y Arena Fulgor

Página de aficionados con los personajes de todas las series de Dragon Ball, más una arena de combate en 3D con peleadores originales.

**Página:** https://kelvinhe04.github.io/fulgor-arena/

## Dragon Ball

- **Vídeos oficiales:** transformaciones, fusiones, combates, tráilers y personajes en 3D de los videojuegos, ordenados por serie. Se reproducen desde YouTube, en los canales de Toei Animation, Crunchyroll y Bandai Namco.
- **214 personajes:** con buscador y filtro por serie. Cada uno abre su ficha con sus vídeos, transformaciones y técnicas, y 140 enlazan a sus imágenes en el sitio oficial.

Esta página no tiene relación con los dueños de Dragon Ball. El repositorio no contiene imágenes, vídeos ni audio de la serie: solo enlaces, identificadores de vídeo y textos escritos con palabras propias.

## Arena Fulgor

Trece peleadores originales en 3D, con nombres, técnicas y escenario propios. Tobar, el cantero, es el primero con cuerpo de guerrero: su piel se agrieta y se vuelve basalto al transformarse.

- **Transformaciones:** cada peleador tiene un estado base y tres formas con aura, pelo, adornos y relámpagos propios.
- **Fusiones:** cualquier pareja puede fusionarse (156 combinaciones según quién va primero).
- **Técnicas:** 52 ataques con nombre propio, más un choque de energías entre los dos peleadores.
- **Combate automático:** los dos peleadores se transforman y atacan solos.

### Controles de la arena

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

`node tools/embeds.mjs` avisa si algún vídeo ha dejado de poder verse (antes hay que abrir `node tools/browser.mjs`).

Cada `push` a `main` publica la página con GitHub Actions.

## Créditos

- **Modelos 3D:** muestras de VRoid Studio, de VRoid Project (pixiv), [publicadas en OpenGameArt como CC0](https://opengameart.org/content/vroid-studio-cc0-models). Se combinaron cuerpos y peinados y se repintaron las texturas.
- **Cuerpo de Tobar:** [Universal Base Characters](https://quaternius.com/packs/universalbasecharacters.html) de Quaternius, CC0. La ropa, la crin, la piedra y los gestos los genera `tools/make-warrior.mjs`.
- **Animaciones:** [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) y [Universal Animation Library 2](https://quaternius.com/packs/universalanimationlibrary2.html) de Quaternius, CC0.
- **Motor:** [three.js](https://threejs.org) y [three-vrm](https://github.com/pixiv/three-vrm), licencia MIT.
- **Tipografías:** Anybody y Barlow Semi Condensed, licencia OFL.
- **Sonido, efectos y poses de ataque:** generados por código en este proyecto.
