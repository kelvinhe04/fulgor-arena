// Vídeos publicados por los canales oficiales (Toei Animation, Crunchyroll y Bandai Namco). Aquí solo se guardan el identificador y una descripción propia.
// id | serie | tipos (T transformación, F fusión, A combate o momento, P tráiler, J personaje en 3D) | título | personajes | doblado al español
export const KINDS = { T: 'Transformaciones', F: 'Fusiones', A: 'Combates y momentos', J: 'En 3D', P: 'Tráilers' };
export const SHOWS = { DB: 'Dragon Ball', Z: 'Dragon Ball Z', GT: 'Dragon Ball GT', S: 'Dragon Ball Super', B: 'Dragon Ball Super: Beerus', D: 'Dragon Ball Daima', P: 'Películas y especiales', FZ: 'Dragon Ball FighterZ', SZ: 'Dragon Ball: Sparking! Zero' };
export const VIDEOS = `
ZaIAihDR_X0|Z|T|Goku se convierte en Súper Saiyajin por primera vez|Goku|es
frDT0w_9GX4|Z|T|Gohan se convierte en Ozaru|Gohan,Piccolo
nzcRAtc3QTk|P|T|Broly despierta como Súper Saiyajin Legendario|Broly (versión de Z)
Sqb7IRmtUDg|S|T|Goku domina el Ultra Instinto|Goku
qq1VzSNGGYo|B|T|Goku enseña el Súper Saiyajin 2|Goku
S4mEgJxDV1U|B|T|Goku se transforma en Súper Saiyajin 3|Goku
72tdF-jl8qo|B|T|Goku se convierte en Súper Saiyajin Dios|Goku
zJ3z6zTwUH0|B|T|Goku revela el Súper Saiyajin Azul|Goku,Kaio del Norte
v_GtI4C3_xM|B|T|Freezer se vuelve dorado|Freezer
ysJCo2n28Hc|P|F|Goku y Vegeta se fusionan: nace Gogeta|Gogeta,Goku,Vegeta
5RcPeXk9GM0|P|F|Gogeta entra en combate|Gogeta
4uwoWzl0zYU|DB|A|El Kamehameha de la serie original|Goku,Maestro Roshi
zXcFj3qWdDo|DB|A|Goku y Bulma, el primer episodio|Goku,Bulma
RCaRkDReQlc|DB|A|Goku contra Jackie Chun|Goku,Maestro Roshi
opNcTKEzSMA|DB|A|Piccolo Jr. sale del huevo|Piccolo
_XCKL280NzU|Z|A|¡Su poder es de más de 8000!|Vegeta,Nappa|es
irDdZZoqKgY|Z|A|Primera aparición de las Fuerzas Ginyu|Capitán Ginyu,Recoome,Burter,Jeice,Guldo
lCX4XRmh_vA|Z|A|Trunks del futuro contra Freezer|Trunks del futuro,Freezer
gT4TSetL0BI|Z|A|La espada de Trunks contra el dedo de Goku|Trunks del futuro,Goku
LzgRs5nRXH8|Z|A|Primera aparición de Número 17 y Número 18|Número 17,Número 18
RauBEeMU4cc|Z|A|Vegeta lanza el Final Flash|Vegeta,Cell
QCswMIsDj24|Z|A|Goku contra Cell|Goku,Cell
d5Y7_z9gCpo|Z|A|La batalla final: Gohan contra Cell|Gohan,Cell|es
OJeUyg1ejqw|Z|A|El Kamehameha de padre e hijo|Gohan,Goku,Cell
lxQQ7kblvyU|Z|A|El orgullo saiyajin de Vegeta|Vegeta
93n6Wup2c38|Z|A|La reencarnación de Buu|Uub
LppVB56XJlI|P|A|Bardock, el padre de Goku|Bardock
8k145fI4poo|P|A|Gohan, Piccolo y el pequeño Haiya Dragon|Gohan,Piccolo
MkrSvJDfkco|P|A|El regreso de Cooler|Cooler,Vegeta
yuYRCFdWZg8|P|A|Gohan contra Broly|Gohan,Broly (versión de Z)
IdSueRu3k2o|GT|A|Los más buscados de la galaxia|Goku,Pan,Trunks
wVfUs3fGErg|S|A|Vegeta planta cara a Jiren|Vegeta,Jiren
crVGrpeOilM|S|A|Ultra Instinto completo: Goku contra Jiren|Goku,Jiren
BO-jft5EVSE|S|A|Goku surfea sobre un ataque de Kefla|Goku,Kefla
FExuTdV8aWg|B|A|El primer encuentro de Goku y Beerus|Goku,Beerus|es
Qw6ICODuAmY|B|A|Vegeta contra el Dios de la Destrucción|Vegeta,Beerus
H5btLmnPcZ0|B|A|Goku invoca a Shenlong|Goku,Shenlong|es
jjApeBPlJyk|B|A|Kamehameha contra Beerus|Goku,Beerus|es
xf0G5EKXbdE|B|A|La batalla de los dioses|Goku,Beerus
GZRai58ueAI|B|A|Whis deja su autógrafo a Goku y Vegeta|Whis,Goku,Vegeta
nsfolYmXQIY|B|A|Goku contra Freezer resucitado|Goku,Freezer
Xr6biwpNOb0|D|A|Vegeta vence a un Tamagami|Vegeta,Tamagami
V5rZ8B7uDa8|D|A|Kamehameha en el Reino Demoníaco|Goku
HQ0j_Vhsfx0|P|A|Piccolo entrena a Pan|Piccolo,Pan
fAfLl6_0h7Y|P|A|Piccolo contra Gamma|Piccolo,Gamma 2
j8HmLnipbkA|SZ|J|Más de 200 personajes en un solo tráiler|
5r3RxHoZEyQ|SZ|J|Goku contra Vegeta|Goku,Vegeta
wNf7A4rHczc|SZ|J|Maestros y aprendices|
NDGeWO_am1c|SZ|J|Espadas contra puños|
orc40YRFfzs|SZ|J|Fuerza contra velocidad|
Ut2y8gAv3aY|SZ|J|Personajes de Daima, primera parte|Goku,Vegeta,Majin Kuu,Panzy
RsrbOrCaTBU|SZ|J|Personajes de Daima, segunda parte|Goku,Vegeta,Majin Duu,Gomah
Z73rbpxrVtY|FZ|J|Goku|Goku
WZh1e1A7c-Y|FZ|JT|Goku Súper Saiyajin Azul|Goku
gwZ7SD6B1HY|FZ|JT|Goku Ultra Instinto|Goku
fEcSDuQWiRA|FZ|JT|Goku de Dragon Ball GT|Goku
qTfxD54fMHs|FZ|JT|Goku Súper Saiyajin 4 de Daima|Goku
Lrl6ySE4cMo|FZ|J|Vegeta|Vegeta
aSB5baXVg2o|FZ|JT|Vegeta Súper Saiyajin Azul|Vegeta
sYt5G51JkvQ|FZ|J|Gohan adolescente|Gohan
kbaKndto15M|FZ|J|Gohan adulto|Gohan
xdJcJ_zjB5E|FZ|J|Trunks del futuro|Trunks del futuro
cI5C_Lpi3wU|FZ|J|Bardock|Bardock
r9Keyy3X5tY|FZ|J|Broly clásico|Broly (versión de Z)
x79gE7vF8PM|FZ|J|Broly de Super|Broly (versión de Super)
Gyw-tHeMBC4|FZ|JF|Vegetto Súper Saiyajin Azul|Vegetto
WxZQeLa33js|FZ|JF|Gogeta Súper Saiyajin Azul|Gogeta
XAXF-v00NMA|FZ|JF|Kefla|Kefla
BEBmllPCoDM|FZ|JF|Zamasu fusionado y Vegetto|Zamasu fusionado,Vegetto
DBrpOl2lt40|FZ|J|Yamcha|Yamcha
mWlpMU7z7-o|FZ|J|Ten Shin Han y Chaoz|Ten Shin Han,Chaoz
cNLK24zgD6U|FZ|J|Maestro Roshi|Maestro Roshi
Cy7PBL-iakY|FZ|J|Jiren contra Videl|Jiren,Videl
aBpSN5eUTcs|FZ|J|Freezer|Freezer
NXTBkpvuPoU|FZ|J|Cooler|Cooler
3oGbBeCy48o|FZ|J|Capitán Ginyu y sus fuerzas|Capitán Ginyu,Recoome,Burter,Jeice,Guldo
-D23j6iMMQc|FZ|J|Número 18|Número 18
8fJf6K4g9lQ|FZ|J|Número 17|Número 17
ID-yXfg1ULM|FZ|J|Número 21|Número 21
jl8W1Mz91OI|FZ|J|Cell|Cell
lQqIGyrl1Us|FZ|J|Majin Buu|Majin Buu
wSt2YFYLEqk|FZ|J|Kid Buu|Kid Buu
PAbX6YSa_jU|FZ|J|Beerus|Beerus
2b9WSwQaHUA|FZ|J|Hit|Hit
WOSJ9MGhZNQ|FZ|J|Goku Black|Goku Black
zDsGl2yMagU|FZ|J|Zamasu fusionado|Zamasu fusionado
YtI2p5AIs18|FZ|J|Janemba|Janemba
nUOx9-u1Kwk|FZ|J|Baby|Baby
-8WBJzC_qNE|B|P|Dragon Ball Super: Beerus|Goku,Beerus|es
Pu4xBOR4QKw|D|P|Dragon Ball Daima|Goku,Krilin
W1nPV57zHE4|P|P|Dragon Ball Super: Broly|Broly (versión de Super),Goku,Vegeta
zFQPp-jrS7A|P|P|Dragon Ball Super: Super Hero|Gohan,Piccolo|es`.trim().split('\n').map(l => { const [id, show, kinds, title, who, es] = l.split('|'); return { id, show, kinds, title, who: who ? who.split(',') : [], es: es === 'es' }; });
// Vídeo principal de un personaje cuando el orden automático no elige el más claro.
export const MAIN = { Gohan: 'd5Y7_z9gCpo', Piccolo: 'fAfLl6_0h7Y', Freezer: 'v_GtI4C3_xM', 'Trunks del futuro': 'lCX4XRmh_vA', Jiren: 'wVfUs3fGErg', 'Zamasu fusionado': 'zDsGl2yMagU' };
// Fotograma del vídeo donde aparece el personaje, si la portada enseña a otro. 0: no sale claro en ninguno, así que va sin imagen.
export const FRAME = { Pan: 3, Trunks: 1, Uub: 2, Jiren: 2, 'Gamma 2': 1, 'Capitán Ginyu': 2, 'Majin Kuu': 2, 'Majin Duu': 1, Gomah: 2, Panzy: 3, Krilin: 1, 'Kaio del Norte': 2, Nappa: 0, Tamagami: 0 };
