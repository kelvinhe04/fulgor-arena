// Peleadores originales de FULGOR. body/hair: modelo base del cuerpo y del peinado.
// forms[0] es el estado base. aura = [núcleo, medio, borde].
const f = (name, hair, eye, aura, extra = {}) => ({ name, hair, eye, aura, lift: 0, adorn: null, bolts: 0, ...extra });
const t = (name, type, extra = {}) => ({ name, type, ...extra });
export const FIGHTERS = [
  { id: 'tobar', name: 'Tobar', title: 'Cantero de la cordillera', body: 'm4', hair: 'm4', own: 1, rock: 1, element: 'Roca', style: 'pesada', build: 1.06,
    bio: 'Abrió túneles a puñetazos durante veinte años. Un día la montaña le respondió.',
    forms: [f('Tobar', '#3b2a2b', '#d08a3a', ['#fff6e2', '#ffb868', '#8a4a2a']), f('Veta abierta', '#a24a24', '#ffb04a', ['#fff2d0', '#ff9a3c', '#8f3216'], { lift: .22, scale: 1.04, reach: .62 }), f('Piel de basalto', '#d9662a', '#ffd9a0', ['#fff4d8', '#ff8a3a', '#3a5a58'], { lift: .36, scale: 1.09, reach: 1.05, stone: .62, adorn: 'lajas', bolts: .2 }), f('Corazón de cordillera', '#bff5e2', '#ffffff', ['#f4fff8', '#6af0c8', '#b5482a'], { lift: .5, scale: 1.16, reach: 1.62, stone: 1.12, adorn: 'lajas', bolts: .6 })],
    techs: [t('Pico y mazo', 'combo'), t('Dientes de sierra', 'cristales'), t('Filón fundido', 'rayo'), t('Derrumbe', 'derrumbe', { ult: 1 })] },
  { id: 'kael', name: 'Kael', title: 'Forjador de brasas', body: 'm2', hair: 'm2', element: 'Brasa', style: 'llama',
    bio: 'Herrero que aprendió a pelear templando acero con las manos.', cloth: { Tops: ['#5b1a1f', '#c8432f', '#ffb35c'], Bottoms: ['#26202b', '#8c7f8f', '#ffb35c'], Shoes: ['#3a1d1c', '#d8b8a0', '#ff7a3c'] },
    forms: [f('Kael', '#3b2226', '#c9672f', ['#fff1d6', '#ff8a3d', '#d8341c']), f('Rescoldo', '#a8321f', '#ff8a3d', ['#fff1d6', '#ff8a3d', '#d8341c'], { lift: .5 }), f('Fragua viva', '#ff4a1f', '#ffd0a0', ['#fff4e0', '#ff6a2a', '#a8121c'], { lift: .9, adorn: 'cintas', bolts: .3 }), f('Corazón de volcán', '#ff2e2e', '#ffffff', ['#fff', '#ff4a3a', '#5a0a1e'], { lift: 1.3, adorn: 'cuernos', bolts: .7 })],
    techs: [t('Cadena de yunques', 'combo'), t('Lluvia de chispas', 'rafaga'), t('Colada ardiente', 'rayo'), t('Caldera del mundo', 'nova', { ult: 1 })] },
  { id: 'nerea', name: 'Nerea', title: 'Centinela del hielo', body: 'f5', hair: 'f5', element: 'Escarcha', style: 'astilla',
    bio: 'Vigila sola el último glaciar y no ha perdido un paso de terreno.', hue: { hue: 0 },
    forms: [f('Nerea', '#dfeefa', '#4fc3e8', ['#fff', '#9fe6ff', '#2f7fd6']), f('Escarcha', '#9fdcf5', '#8ff0ff', ['#fff', '#9fe6ff', '#2f7fd6'], { lift: .4 }), f('Glaciar', '#5fb8f0', '#e0fbff', ['#fff', '#74d4ff', '#1d4fc0'], { lift: .8, adorn: 'cristales' }), f('Cero eterno', '#3f7cff', '#ffffff', ['#fff', '#62a8ff', '#1a1f8f'], { lift: 1.2, adorn: 'alas', bolts: .4 })],
    techs: [t('Paso de ventisca', 'combo'), t('Medias lunas de hielo', 'cuchillas'), t('Avance del glaciar', 'cristales'), t('Aurora fracturada', 'rayo', { ult: 1 })] },
  { id: 'bruno', name: 'Bruno', title: 'Muro de basalto', body: 'm3', hair: 'm3', element: 'Roca', style: 'pesada', build: 1.16, skin: '#e2b08c', hide: ['Accessory_Tie'],
    bio: 'Carga piedra desde niño. Dice que la montaña pega más suave que él.', cloth: { Tops: ['#4a3a2a', '#d9b98a', '#c9702f'], Bottoms: ['#2f2b28', '#8a7c6c', '#c9702f'], Shoes: ['#2a2320', '#b59c80', '#c9702f'], Accessory: ['#6b3a1c', '#d9b98a', '#c9702f'] },
    forms: [f('Bruno', '#2f2622', '#9a6b3c', ['#fff3da', '#d9a860', '#7a4a22']), f('Veta', '#6b4a2c', '#ffb866', ['#fff3da', '#d9a860', '#7a4a22'], { lift: .2, scale: 1.04 }), f('Monolito', '#b0763c', '#ffd9a0', ['#fff3da', '#e0954a', '#5a2f1a'], { lift: .3, adorn: 'anillos', scale: 1.09 }), f('Continente', '#7fc26a', '#f4ffd8', ['#fbffe6', '#9bd06a', '#3a5a24'], { lift: .4, adorn: 'cuernos', bolts: .3, scale: 1.15 })],
    techs: [t('Puño de cantera', 'combo'), t('Costillas de la tierra', 'cristales'), t('Derrumbe', 'domo'), t('Montaña al revés', 'nova', { ult: 1 })] },
  { id: 'morwen', name: 'Morwen', title: 'Heredera del vacío', body: 'f6', hair: 'f6', element: 'Vacío', style: 'tinta',
    bio: 'Guarda un cielo sin estrellas dentro del abrigo.', cloth: { Tops: ['#2a1730', '#c9a6c4', '#d42f5a'], Shoes: ['#1c1022', '#c9a6c4', '#d42f5a'] },
    forms: [f('Morwen', '#d9c8dc', '#d42f5a', ['#ffd6ea', '#c23b8a', '#2a0f3a']), f('Penumbra', '#a86aa8', '#ff5a8a', ['#ffd6ea', '#c23b8a', '#2a0f3a'], { lift: .5 }), f('Eclipse', '#6a2a8a', '#ff8ab0', ['#ffe0f4', '#a02fb0', '#1a0a2e'], { lift: .9, adorn: 'halo' }), f('Sin estrellas', '#1f1430', '#ffffff', ['#ffd0f0', '#7a1fb8', '#0c0418'], { lift: 1.3, adorn: 'alas', bolts: .5 })],
    techs: [t('Roce ausente', 'combo'), t('Agujas de sombra', 'rafaga'), t('Hoz menguante', 'cuchillas'), t('Boca del vacío', 'vortice', { ult: 1 })] },
  { id: 'ilan', name: 'Ilán', title: 'Corredor de tormentas', body: 'm1', hair: 'm1', element: 'Trueno', style: 'nerviosa',
    bio: 'Llega antes que su propio sonido y siempre pide revancha.', cloth: { Tops: ['#2b2660', '#e6e4f7', '#8f6bff'], Bottoms: ['#1f1d3a', '#8a88b0', '#8f6bff'], Shoes: ['#2b2660', '#e6e4f7', '#c0a8ff'], Accessory: ['#8f6bff', '#e6e4f7', '#8f6bff'] },
    forms: [f('Ilán', '#e3b6c2', '#8f6bff', ['#fff', '#b79bff', '#5b2fe0']), f('Estática', '#c79bff', '#c9b0ff', ['#fff', '#b79bff', '#5b2fe0'], { lift: .6, bolts: .5 }), f('Tormenta', '#8f5bff', '#f0e6ff', ['#fff', '#a47bff', '#3a16b8'], { lift: 1, adorn: 'anillos', bolts: 1 }), f('Ojo del trueno', '#e9deff', '#ffffff', ['#fff', '#8fa0ff', '#4a10c8'], { lift: 1.5, adorn: 'halo', bolts: 1.6 })],
    techs: [t('Nueve pasos', 'combo'), t('Descarga en racimo', 'rafaga'), t('Jabalina de relámpago', 'lanza'), t('Cielo partido', 'tormenta', { ult: 1 })] },
  { id: 'suri', name: 'Suri', title: 'Danzante del viento', body: 'f5', hair: 'f2', element: 'Viento', style: 'espiral',
    bio: 'Pelea bailando y convierte cada giro en un filo.', hue: { hue: -.07, sat: .9, val: 1.05 }, skin: '#eec4a4',
    forms: [f('Suri', '#24403a', '#3fc98f', ['#f4fff8', '#8ff0c0', '#1f9a78']), f('Brisa', '#3f9a7a', '#8fffd0', ['#f4fff8', '#8ff0c0', '#1f9a78'], { lift: .7 }), f('Ciclón', '#62e0a8', '#e0fff0', ['#f4fff8', '#6af0b4', '#0f7a78'], { lift: 1.1, adorn: 'cintas' }), f('Cielo abierto', '#d8fff0', '#ffffff', ['#fff', '#9affe0', '#1a8fb0'], { lift: 1.5, adorn: 'alas' })],
    techs: [t('Vals de talones', 'combo'), t('Abanico cortante', 'cuchillas'), t('Aguja de aire', 'lanza'), t('Jardín de huracanes', 'vortice', { ult: 1 })] },
  { id: 'ishara', name: 'Ishara', title: 'Astrónoma lunar', body: 'f6', hair: 'f1', element: 'Luna', style: 'llama',
    bio: 'Calcula cada golpe con la órbita de dos lunas.', cloth: { Tops: ['#5a6a92', '#f4f6ff', '#8fb0ff'], Shoes: ['#3f4c70', '#f4f6ff', '#8fb0ff'] }, skin: '#ffe9e0',
    forms: [f('Ishara', '#8f9cc0', '#6f8fe0', ['#fff', '#c8d6ff', '#6a7fd0']), f('Creciente', '#b8c6f0', '#a8c0ff', ['#fff', '#c8d6ff', '#6a7fd0'], { lift: .5 }), f('Plenilunio', '#e4eaff', '#dfe8ff', ['#fff', '#b4c6ff', '#4a5cc0'], { lift: .8, adorn: 'halo' }), f('Marea de dos lunas', '#ffd6e6', '#ffffff', ['#fff', '#ffc0dc', '#5a5ad0'], { lift: 1.2, adorn: 'anillos', bolts: .3 })],
    techs: [t('Órbita cerrada', 'combo'), t('Perseidas', 'rafaga'), t('Pilar de plata', 'tormenta'), t('Luna caída', 'nova', { ult: 1 })] },
  { id: 'tamsin', name: 'Tamsin', title: 'Cazadora del pantano', body: 'f6', hair: 'f7', element: 'Ponzoña', style: 'pesada',
    bio: 'Sigue rastros que nadie más ve y nunca vuelve sin su presa.', cloth: { Tops: ['#2c3a24', '#c8c9a0', '#b4e04a'], Shoes: ['#1f281a', '#c8c9a0', '#b4e04a'] }, skin: '#f0d2b4',
    forms: [f('Tamsin', '#2c3326', '#a8d040', ['#fbffe0', '#b8e84a', '#4a7a1a']), f('Acecho', '#5a7a2c', '#c8f060', ['#fbffe0', '#b8e84a', '#4a7a1a'], { lift: .4 }), f('Colmillo', '#8fc43a', '#f0ffb0', ['#fbffe0', '#a8f03a', '#2f5a1a'], { lift: .8, adorn: 'cuernos' }), f('Reina del cieno', '#c8ff5a', '#ffffff', ['#fff', '#c8ff4a', '#3a1f5a'], { lift: 1.2, adorn: 'cintas', bolts: .5 })],
    techs: [t('Zarpa y pantano', 'combo'), t('Dardos de rana', 'rafaga'), t('Trampa de raíces', 'cristales'), t('Aliento del fango', 'rayo', { ult: 1 })] },
  { id: 'dario', name: 'Darío', title: 'Buzo de las mareas', body: 'm2', hair: 'm1', element: 'Marea', style: 'espiral',
    bio: 'Entrena donde la luz no llega y sube solo para competir.', cloth: { Tops: ['#123a52', '#2f8fae', '#7fe0e0'], Bottoms: ['#14222f', '#5a7a8a', '#7fe0e0'], Shoes: ['#123a52', '#cfe8ee', '#7fe0e0'] }, skin: '#d6a07c',
    forms: [f('Darío', '#1f3a48', '#2fb0c0', ['#f0ffff', '#5ad8e0', '#1560a0']), f('Resaca', '#2a7a98', '#7ff0f0', ['#f0ffff', '#5ad8e0', '#1560a0'], { lift: .5 }), f('Marejada', '#3fc0d0', '#d8ffff', ['#f0ffff', '#3ad0e0', '#0f3f8f'], { lift: .9, adorn: 'cintas' }), f('Fosa abisal', '#123a8f', '#ffffff', ['#e0ffff', '#2a8fd8', '#08184a'], { lift: 1.2, adorn: 'cristales', bolts: .4 })],
    techs: [t('Oleaje corto', 'combo'), t('Remolino', 'cuchillas'), t('Chorro abisal', 'rayo'), t('Presión total', 'domo', { ult: 1 })] },
  { id: 'aurel', name: 'Aurel', title: 'Duelista del alba', body: 'm1', hair: 'm2', element: 'Plasma', style: 'llama',
    bio: 'Solo acepta duelos al amanecer, con el sol de testigo.', cloth: { Tops: ['#7a2f4a', '#fff0ec', '#ff7f6a'], Bottoms: ['#4a2438', '#c0a0ac', '#ff7f6a'], Shoes: ['#f0dcd8', '#fff0ec', '#ff7f6a'], Accessory: ['#ff7f6a', '#fff0ec', '#ff7f6a'] },
    forms: [f('Aurel', '#f0e4e0', '#ff7f6a', ['#fff', '#ffa08a', '#e0406a']), f('Alba', '#ffb8a8', '#ffa08a', ['#fff', '#ffa08a', '#e0406a'], { lift: .6 }), f('Mediodía', '#ff7f7a', '#ffe0d8', ['#fff', '#ff8a7a', '#c02a7a'], { lift: 1, adorn: 'halo' }), f('Supernova', '#ff5aa0', '#ffffff', ['#fff', '#ff7ab8', '#6a1fb0'], { lift: 1.4, adorn: 'alas', bolts: .6 })],
    techs: [t('Primera estocada', 'combo'), t('Rayo de testigo', 'lanza'), t('Mil amaneceres', 'rafaga'), t('Corona solar', 'domo', { ult: 1 })] },
  { id: 'vesper', name: 'Vesper', title: 'Piloto de cometas', body: 'f5', hair: 'f3', element: 'Cometa', style: 'espiral',
    bio: 'Perdió su nave y decidió que ella misma sería el cometa.', hue: { hue: .28, sat: .85, val: 1.08 },
    forms: [f('Vesper', '#f2d3e6', '#c060d8', ['#fff', '#f0a0ff', '#9a3fd8']), f('Ignición', '#f59ae0', '#ffb0f0', ['#fff', '#f0a0ff', '#9a3fd8'], { lift: .7 }), f('Perihelio', '#d85af0', '#ffe0ff', ['#fff', '#ea7aff', '#5a2fd0'], { lift: 1, adorn: 'cristales' }), f('Cola de mil años', '#8fe8ff', '#ffffff', ['#fff', '#9af0ff', '#b02fd8'], { lift: 1.5, adorn: 'cintas', bolts: .5 })],
    techs: [t('Reentrada', 'combo'), t('Estela afilada', 'lanza'), t('Enjambre de cometas', 'rafaga'), t('Última trayectoria', 'rayo', { ult: 1 })] },
  { id: 'kort', name: 'Kort-9', title: 'Autómata sin amo', body: 'm3', hair: 'm3', element: 'Reactor', style: 'nerviosa', build: 1.06, skin: '#a9c4d4', hide: ['Accessory_Tie'],
    bio: 'Lo construyeron para obedecer. Eligió pelear por gusto.', cloth: { Tops: ['#2a3a40', '#cfdadd', '#2fe0b8'], Bottoms: ['#1c262b', '#7a8c92', '#2fe0b8'], Shoes: ['#1c262b', '#cfdadd', '#2fe0b8'], Accessory: ['#2fe0b8', '#cfdadd', '#2fe0b8'] },
    forms: [f('Kort-9', '#3a5a60', '#2fe0b8', ['#f0fffa', '#4af0c8', '#0f8f8a']), f('Sobrecarga', '#2fb0a0', '#8fffe8', ['#f0fffa', '#4af0c8', '#0f8f8a'], { lift: .1, bolts: .4 }), f('Núcleo abierto', '#5affd8', '#e8fffa', ['#fff', '#3affd0', '#0a5f8f'], { lift: .1, adorn: 'anillos', bolts: .8 }), f('Reactor libre', '#ffffff', '#ff6a8a', ['#fff', '#ff8aa0', '#0a8f9a'], { lift: .1, adorn: 'cristales', bolts: 1.2 })],
    techs: [t('Rutina de demolición', 'combo'), t('Haz de servicio', 'rayo'), t('Red de alta tensión', 'tormenta'), t('Fallo crítico', 'domo', { ult: 1 })] }
];
export const byId = Object.fromEntries(FIGHTERS.map(x => [x.id, x]));
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.length === 4 ? h[(i + 1) / 2] + h[(i + 1) / 2] : h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const isMale = b => b[0] === 'm';
// Fusión de dos peleadores cualesquiera: cuerpo de A, peinado de B, poderes de ambos.
export function fuse(a, b) {
  const cut = s => s.replace(/[^\p{L}]/gu, ''), A = cut(a.name), B = cut(b.name), i = Math.ceil(A.length / 2), j = Math.floor(B.length / 2);
  const name = A.slice(0, i) + B.slice(j).toLowerCase();
  const mk = (k, lift, extra) => { const fa = a.forms[k], fb = b.forms[k]; return f('', mix(fa.hair, fb.hair, .5), fb.eye, ['#ffffff', fa.aura[1], fb.aura[1]], { lift, aura2: fb.aura, reach: fa.reach, stone: fa.stone, scale: fa.scale, ...extra }); };
  const hairOk = a.own || b.own ? a.hair : isMale(a.body) === isMale(b.hair) ? b.hair : isMale(a.body) ? 'm1' : b.hair;
  const forms = [mk(1, .8, { adorn: null, bolts: .3 }), mk(2, 1.1, { adorn: a.forms[2].adorn || 'halo', bolts: .6 }), mk(3, 1.5, { adorn: b.forms[3].adorn, bolts: 1.2 })];
  forms[0].name = name; forms[1].name = `${a.element} y ${b.element.toLowerCase()}`; forms[2].name = 'Fulgor doble';
  return { id: `${a.id}+${b.id}`, fusion: [a.id, b.id], name, title: `Fusión de ${a.name} y ${b.name}`, body: a.body, hair: hairOk, element: `${a.element} y ${b.element.toLowerCase()}`, style: b.style, build: Math.max(a.build || 1, b.build || 1), skin: a.skin, rock: a.rock, hide: a.hide, hue: a.hue, cloth: a.cloth && Object.fromEntries(Object.entries(a.cloth).map(([k, c]) => [k, [c[0], c[1], b.forms[1].aura[1]]])),
    bio: `Une ${a.element.toLowerCase()} y ${b.element.toLowerCase()} en un solo cuerpo.`, forms, techs: [t(b.techs[0].name, 'combo'), { ...a.techs[1] }, { ...b.techs[2] }, { ...a.techs[3] }] };
}
