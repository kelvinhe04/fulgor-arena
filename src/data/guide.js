// Guía de referencia escrita con palabras propias. Solo datos: sin imágenes, audio ni textos oficiales.
// nombre|raza|series|transformaciones o estados|técnicas|nota
export const SERIES = { DB: 'Dragon Ball', Z: 'Dragon Ball Z', GT: 'Dragon Ball GT', S: 'Dragon Ball Super', D: 'Dragon Ball Daima', P: 'Películas y especiales', M: 'Manga de Super', H: 'Heroes y videojuegos' };
const G = {
'Saiyajin y sus familias': `
Goku|Saiyajin|DB,Z,GT,S,D,P|Kaio-ken; Súper Saiyajin 1, 2 y 3; Súper Saiyajin 4; Súper Saiyajin Dios; Súper Saiyajin Azul; Ultra Instinto|Kamehameha; Genkidama; Teletransportación|Criado en la Tierra, busca siempre un rival más fuerte.
Vegeta|Saiyajin|Z,GT,S,D,P|Ozaru; Súper Saiyajin 1, 2 y 3; Majin Vegeta; Súper Saiyajin 4; Súper Saiyajin Dios; Súper Saiyajin Azul evolucionado; Ultra Ego|Galick Ho; Final Flash; Big Bang Attack|Príncipe de su raza; pasa de invasor a defensor de la Tierra.
Gohan|Mitad saiyajin|Z,GT,S,D,P|Súper Saiyajin 1 y 2; Estado definitivo; Gohan Bestia|Masenko; Kamehameha; Makankosappo|Hijo mayor de Goku, estudioso y con un potencial enorme.
Goten|Mitad saiyajin|Z,GT,S,D,P|Súper Saiyajin|Kamehameha; Danza de la fusión|Hijo menor de Goku y mejor amigo de Trunks.
Trunks|Mitad saiyajin|Z,GT,S,D,P|Súper Saiyajin|Danza de la fusión; Galick Ho|Hijo de Vegeta y Bulma, criado en tiempos de paz.
Trunks del futuro|Mitad saiyajin|Z,S,P,H|Súper Saiyajin; Súper Trunks; Ira Súper Saiyajin|Burning Attack; Espada de la esperanza|Viaja al pasado para evitar la ruina de su época.
Pan|Un cuarto saiyajin|Z,GT,S,P||Kamehameha|Hija de Gohan y Videl; en GT viaja por el espacio con su abuelo.
Bra|Mitad saiyajin|GT,S,D||Sin técnicas destacadas|Hija menor de Vegeta y Bulma.
Bardock|Saiyajin|Z,P,H|Ozaru; Súper Saiyajin en un especial|Riot Javelin|Padre de Goku; planta cara a Freezer.
Gine|Saiyajin|S,P||No combate|Madre de Goku y Raditz, de carácter amable.
Raditz|Saiyajin|Z|Ozaru|Double Sunday|Hermano mayor de Goku; revela su origen.
Nappa|Saiyajin|Z|Ozaru|Bomber DX; Cañón bucal|Compañero de Vegeta en el primer ataque a la Tierra.
Rey Vegeta|Saiyajin|Z,S,P|Ozaru|Execution Beam|Gobernante de los saiyajin y padre de Vegeta.
Tarble|Saiyajin|P||Sin técnicas destacadas|Hermano menor de Vegeta, enviado lejos por ser poco agresivo.
Broly (versión de Z)|Saiyajin|P|Súper Saiyajin; Súper Saiyajin Legendario|Eraser Cannon|Guerrero de las películas clásicas, con poder descontrolado.
Broly (versión de Super)|Saiyajin|S,P,M|Estado de ira; Súper Saiyajin; Súper Saiyajin de poder total|Gigantic Roar|Crece aislado en Vampa y es noble cuando no pelea.
Paragus|Saiyajin|P,S||Control por collar|Padre de Broly, movido por la venganza.
Turles|Saiyajin|P|Ozaru|Kill Driver|Usa el fruto de un árbol que consume planetas.
Goku Jr.|Descendiente saiyajin|GT,P|Súper Saiyajin|Kamehameha|Descendiente de Goku cien años después.
Vegeta Jr.|Descendiente saiyajin|GT|Súper Saiyajin|Sin nombre propio|Rival de Goku Jr. en el torneo del epílogo.
Cabba|Saiyajin|S|Súper Saiyajin 1 y 2|Galick Ho|Saiyajin educado del Universo 6; aprende de Vegeta.
Caulifla|Saiyajin|S|Súper Saiyajin 1 y 2|Crusher Cannon|Líder rebelde del Universo 6 con talento natural.
Kale|Saiyajin|S|Súper Saiyajin; Estado berserker|Blaster Meteor|Tímida, pero con un poder que la desborda.`,
'Fusiones': `
Gotenks|Fusión (danza)|Z,S,P|Súper Saiyajin 1 y 3|Ataque kamikaze de fantasmas; Dona galáctica|Unión de Goten y Trunks, tan fuerte como presumida.
Vegetto|Fusión (pendientes)|Z,S|Súper Saiyajin; Súper Saiyajin Azul|Final Kamehameha; Espada de energía|Unión de Goku y Vegeta con los pendientes Pothala.
Gogeta|Fusión (danza)|GT,S,P|Súper Saiyajin; Súper Saiyajin 4; Súper Saiyajin Azul|Stardust Breaker; Big Bang Kamehameha|Unión de Goku y Vegeta mediante la danza.
Kefla|Fusión (pendientes)|S|Súper Saiyajin 1 y 2|Ráfaga gigantesca|Unión de Caulifla y Kale en el Torneo del Poder.
Zamasu fusionado|Fusión (pendientes)|S|Forma deformada; Zamasu infinito|Cuchilla divina; Santa Justicia|Unión de Zamasu y Goku Black.
Kibito Shin|Fusión (pendientes)|Z,GT,S||Teletransportación|Unión de Shin y su asistente Kibito.`,
'Guerreros Z y amigos de la Tierra': `
Krilin|Humano|DB,Z,GT,S,D,P||Kienzan; Kamehameha; Taiyoken|Mejor amigo de Goku desde el entrenamiento con Roshi.
Yamcha|Humano|DB,Z,GT,S,P||Puño del colmillo del lobo; Sokidan|Bandido del desierto que se vuelve aliado.
Ten Shin Han|Humano (tres ojos)|DB,Z,GT,S,P|Multiforma; Cuatro brazos|Kikoho; Taiyoken; Dodonpa|Rival disciplinado que encuentra su propio camino.
Chaoz|Humano|DB,Z,GT,S||Telequinesis; Dodonpa|Compañero inseparable de Ten Shin Han.
Maestro Roshi|Humano|DB,Z,GT,S,D,P|Máximo poder|Kamehameha; Mafuba|Maestro de Goku y Krilin, creador del Kamehameha.
Yajirobe|Humano|DB,Z,S,P||Katana|Glotón y miedoso, pero le corta la cola a Vegeta.
Bulma|Humana|DB,Z,GT,S,D,P||Inventos; Radar del Dragón|Genio científica que inicia la búsqueda de las esferas.
Milk|Humana|DB,Z,GT,S,D,P||Artes marciales|Esposa de Goku y madre de Gohan y Goten.
Ox Satán|Humano|DB,Z,GT,S||Fuerza y hacha|Antiguo alumno de Roshi y padre de Milk.
Mr. Satan|Humano|Z,GT,S,D,P||Artes marciales; Carisma|Campeón mundial que se lleva el mérito ajeno.
Videl|Humana|Z,GT,S,D,P||Artes marciales; Vuelo|Hija de Mr. Satan y esposa de Gohan.
Launch|Humana|DB,Z,GT|Cambia al estornudar|Armas de fuego|Dos personalidades opuestas en una misma persona.
Oolong|Animal antropomorfo|DB,Z,GT,S,P|Cambio de forma por cinco minutos|Metamorfosis|Cerdito que pide el primer deseo de la serie.
Puar|Animal antropomorfo|DB,Z,GT,S,P|Cambio de forma|Metamorfosis|Compañero flotante de Yamcha.
Uub|Humano|Z,GT,S,M|Majuub (en GT)|Rayo de chocolate (en GT)|Reencarnación bondadosa de Kid Buu.
Marron|Humana|Z,GT,S||No combate|Hija de Krilin y Número 18.
Abuelo Gohan|Humano|DB||Kamehameha; Jan-ken|Cría a Goku y vuelve un día para probarlo.
Dr. Brief|Humano|DB,Z,GT,S||Inventos|Padre de Bulma y fundador de la Corporación Cápsula.
Panchy|Humana|DB,Z,S||No combate|Madre de Bulma, siempre de buen humor.
Upa|Humano|DB,Z||No combate|Niño de la Tierra Sagrada de Karin.
Bora|Humano|DB,Z||Lanza|Guardián de la Torre de Karin y padre de Upa.
Suno|Humana|DB||No combate|Rescata a Goku del frío cerca de la Torre Músculo.
Nam|Humano|DB||Golpe aéreo cruzado|Compite para llevar agua a su aldea.
Pilaf|Demonio|DB,GT,S,D,P|Fusión de robots|Máquinas Pilaf|Emperador diminuto que quiere dominar el mundo.
Shu|Animal antropomorfo|DB,GT,S,D,P||Espada; Robots|Perro ninja al servicio de Pilaf.
Mai|Humana|DB,GT,S,D,P||Armas de fuego|Asistente de Pilaf; en otra época lucha junto a Trunks.
Arale Norimaki|Androide|DB,S||Fuerza descomunal|Visita la serie desde otra obra del mismo autor.`,
'Maestros, dioses y guardianes': `
Maestro Karin|Gato|DB,Z,GT,S||Semillas del ermitaño; Entrenamiento|Vive en lo alto de su torre y entrena a los dignos.
Mr. Popo|Asistente divino|DB,Z,GT,S,D||Entrenamiento; Alfombra mágica|Cuida el Templo Sagrado desde hace siglos.
Kamisama|Namekiano|DB,Z||Creación de esferas|Guardián de la Tierra y mitad buena de Piccolo Daimaku.
Dende|Namekiano|Z,GT,S,D,P||Curación|Joven sanador que se convierte en guardián de la Tierra.
Uranai Baba|Humana (bruja)|DB,Z,S||Bola de cristal|Hermana de Roshi; puede traer a un muerto por un día.
Enma Daio|Ogro|Z,GT,S||Juicio de almas|Decide el destino de quienes mueren.
Kaio del Norte|Kaio|Z,GT,S,P||Kaio-ken; Genkidama; Telepatía|Enseña a Goku en un planeta minúsculo.
Bubbles|Mono|Z,S||No combate|Mascota de Kaio y primera prueba de velocidad.
Gregory|Grillo|Z||Velocidad|Segundo reto del entrenamiento de Kaio.
Shin|Supremo Kaiosama|Z,GT,S,D||Kai Kai; Telequinesis|Dios de la creación del Universo 7.
Kibito|Asistente divino|Z,S,D||Curación|Escolta leal de Shin.
Viejo Supremo Kaiosama|Supremo Kaiosama|Z,GT,S||Despertar del potencial|Pasó siglos encerrado en la Espada Z.
Beerus|Dios de la destrucción|S,D,P||Hakai; Ola de la destrucción|Deidad caprichosa y amante de la buena comida.
Whis|Ángel|S,D,P||Retroceso temporal; Entrenamiento|Asistente y maestro de Beerus.
Champa|Dios de la destrucción|S||Hakai|Hermano gemelo de Beerus en el Universo 6.
Vados|Ángel|S||Entrenamiento|Asistente de Champa y hermana de Whis.
Zeno|Rey de todo|S||Borrado de universos|Autoridad máxima, con la actitud de un niño.
Gran Sacerdote|Ángel|S||Poder angelical|Consejero de Zeno y padre de los ángeles.
Gowasu|Supremo Kaiosama|S||Anillos del tiempo|Maestro de Zamasu en el Universo 10.
Zamasu|Kaio|S||Cuchilla divina|Aprendiz que decide que los mortales son un error.
Goku Black|Kaio en cuerpo saiyajin|S,H|Súper Saiyajin Rosé|Kamehameha oscuro; Guadaña de energía|Zamasu tras robar el cuerpo de Goku.
Belmod|Dios de la destrucción|S||Hakai|Deidad del Universo 11 y antiguo miembro de las Tropas del Orgullo.
Quitela|Dios de la destrucción|S||Hakai|Deidad tramposa del Universo 4.`,
'Namekianos': `
Piccolo|Namekiano|DB,Z,GT,S,D,P|Gigante; Potencial despertado; Piccolo naranja|Makankosappo; Granada infernal; Regeneración|De enemigo de Goku a mentor de Gohan.
Piccolo Daimaku|Namekiano|DB|Rejuvenecido|Onda explosiva; Creación de demonios|Mitad malvada de Kamisama que aterroriza al mundo.
Tambourine|Demonio namekiano|DB||Vuelo; Ráfaga bucal|Hijo de Piccolo Daimaku; mata a Krilin.
Cymbal|Demonio namekiano|DB||Fuerza física|Hijo de Piccolo Daimaku; cae ante Yajirobe.
Piano|Demonio namekiano|DB||No combate|Consejero de Piccolo Daimaku.
Drum|Demonio namekiano|DB||Fuerza física|Hijo tardío de Piccolo Daimaku.
Nail|Namekiano|Z||Regeneración|Protector del Gran Patriarca; se une a Piccolo.
Gran Patriarca|Namekiano|Z||Despertar del potencial|Anciano creador de las esferas de Namek.
Moori|Namekiano|Z,S,M||Creación de esferas|Sucesor del Gran Patriarca.
Lord Slug|Namekiano|P|Rejuvenecido; Gigante|Estiramiento|Tirano que quiere congelar la Tierra.
Saonel|Namekiano|S||Lluvia de rayos|Representa al Universo 6 con hermanos absorbidos.
Pirina|Namekiano|S||Rayo bucal|Compañero de Saonel en el Torneo del Poder.`,
'Freezer y su ejército': `
Freezer|Raza de Freezer|Z,GT,S,D,P|Cuatro formas; Poder total; Golden Freezer; Black Freezer|Death Beam; Supernova; Death Saucer|Emperador espacial que destruye el planeta Vegeta.
King Cold|Raza de Freezer|Z,D,P||Ráfagas de energía|Padre de Freezer.
Cooler|Raza de Freezer|P,GT|Quinta forma; Meta-Cooler|Supernova|Hermano mayor de Freezer.
Zarbon|Alienígena|Z|Forma monstruosa|Elegant Blaster|Mano derecha de Freezer, obsesionado con la belleza.
Dodoria|Alienígena|Z||Cañón bucal|Subordinado brutal de Freezer.
Cui|Alienígena|Z||Ráfagas de energía|Rival de Vegeta dentro del ejército.
Capitán Ginyu|Alienígena|Z,GT,S||Cambio de cuerpo; Milky Cannon|Líder de las Fuerzas Especiales Ginyu.
Recoome|Alienígena|Z,GT||Recoome Eraser Gun|El más corpulento de las Fuerzas Ginyu.
Burter|Alienígena|Z||Velocidad; Purple Comet|Presume de ser el más veloz del universo.
Jeice|Alienígena|Z||Crusher Ball|Pareja de combate de Burter.
Guldo|Alienígena|Z||Detener el tiempo; Parálisis|Domina poderes mentales pese a su poca fuerza.
Saibaman|Planta de combate|Z||Autodestrucción; Ácido|Criaturas que brotan de semillas.
Sorbet|Alienígena|S,P||Anillo láser|Oficial que organiza el regreso de Freezer.
Tagoma|Alienígena|S,P||Resistencia|Soldado al que Ginyu roba el cuerpo.
Cheelai|Alienígena|S,P,M||Astucia|Soldado que se hace amiga de Broly.
Lemo|Alienígena|S,P,M||Reclutamiento|Veterano que protege a Broly y Cheelai.
Berryblue|Alienígena|S,P||No combate|Consejera de confianza de Freezer.
Frost|Raza de Freezer|S|Cuatro formas|Aguja venenosa|Falso héroe del Universo 6.`,
'Androides y la Patrulla Roja': `
Número 16|Androide|Z||Hell's Flash; Puño cohete|Gigante pacífico que ama la naturaleza.
Número 17|Androide (humano modificado)|Z,GT,S,P|Súper 17 (en GT)|Barrera; Power Blitz|Se vuelve guardabosques y brilla en el Torneo del Poder.
Número 18|Androide (humana modificada)|Z,GT,S,D,P||Destructo Disc; Power Blitz|Hermana gemela de 17 y esposa de Krilin.
Número 19|Androide|Z||Absorción de energía|Creado por Gero para robar energía con las manos.
Dr. Gero (Número 20)|Androide (humano modificado)|Z,GT,P||Absorción de energía|Científico que quiere vengar a la Patrulla Roja.
Número 13|Androide|P|Súper 13|S.S. Deadly Bomber|Se fusiona con las piezas de 14 y 15.
Número 14|Androide|P||Fuerza física|Compañero silencioso de 13.
Número 15|Androide|P||Fuerza física|Pequeño y agresivo.
Número 8|Androide|DB,Z||Fuerza física|Androide bondadoso que se niega a pelear.
Número 21|Androide|H|Majin 21|Absorción; Conversión en dulces|Científica creada para un videojuego.
Cell|Bioandroide|Z,GT,P|Imperfecto; Semiperfecto; Perfecto; Perfecto definitivo|Kamehameha; Regeneración; Absorción|Reúne células de los mejores guerreros.
Cell Max|Bioandroide|S,P|Gigante|Ondas de destrucción|Versión incompleta e incontrolable de Cell.
Gamma 1|Androide|S,P,M||Pistola de rayos|Héroe artificial con un fuerte sentido de la justicia.
Gamma 2|Androide|S,P,M||Pistola de rayos; Impacto final|Compañero más teatral de Gamma 1.
Dr. Hedo|Humano modificado|S,P,M||Inventos|Nieto de Gero y fan de los superhéroes.
Magenta|Humano|S,P||No combate|Heredero de la Patrulla Roja.
Comandante Red|Humano|DB||No combate|Jefe de la Patrulla Roja; su deseo es ridículo.
Oficial Black|Humano|DB|Robot de batalla|Armas|Asistente que traiciona a Red.
General Blue|Humano|DB||Telequinesis|Oficial vanidoso con poderes mentales.
General White|Humano|DB||Armas|Dirige la Torre Músculo.
Coronel Silver|Humano|DB||Boxeo|Primer oficial en cruzarse con Goku.
Coronel Violet|Humana|DB||Armas de fuego|Huye con el dinero al caer la base.
Sargento Murasaki|Humano|DB||Trucos ninja|Ninja tramposo con cuatro hermanos.
Tao Pai Pai|Humano|DB,Z|Cíborg|Dodonpa; Súper Dodonpa|Asesino a sueldo; viaja sobre una columna.
Maestro Shen|Humano|DB,Z||Kikoho; Dodonpa|Rival de Roshi y maestro de Ten Shin Han.`,
'Majin y magos': `
Majin Buu|Majin|Z,GT,S,D,P|Buu gordo|Rayo de caramelo; Curación|Criatura infantil que se hace amiga de Mr. Satan.
Súper Buu|Majin|Z,H|Absorbe a Gotenks, Piccolo y Gohan|Absorción; Extinción humana|Versión astuta nacida al separarse la maldad de Buu.
Kid Buu|Majin|Z,H||Planet Burst; Regeneración|Forma original, puro instinto destructivo.
Babidi|Mago|Z||Control mental; Barrera|Resucita a Buu y controla a los de corazón oscuro.
Bibidi|Mago|Z,D||Magia|Padre de Babidi, vinculado al origen de Buu.
Dabura|Demonio|Z,D|Marca Majin|Saliva petrificante; Espada|Rey del Reino Demoníaco dominado por Babidi.
Pui Pui|Alienígena|Z|Marca Majin|Ráfagas de energía|Primer guardián de la nave de Babidi.
Yakon|Alienígena|Z|Marca Majin|Devorar luz|Bestia que se alimenta de luz.
Spopovitch|Humano|Z|Marca Majin|Resistencia extrema|Luchador poseído que se enfrenta a Videl.
Yamu|Humano|Z|Marca Majin|Robo de energía|Compañero de Spopovitch.`,
'Torneo del Poder y otros universos': `
Jiren|Alienígena|S|Poder liberado|Impacto de poder; Mirada invisible|Guerrero más fuerte del Universo 11.
Toppo|Alienígena|S|Candidato a dios de la destrucción|Justice Flash; Hakai|Líder de las Tropas del Orgullo.
Dyspo|Alienígena|S|Modo superveloz|Justice Kick|El más veloz de las Tropas del Orgullo.
Kahseral|Alienígena|S||Espada de energía|General de las Tropas del Orgullo.
Hit|Alienígena|S|Tiempo mejorado|Salto en el tiempo|Asesino legendario del Universo 6.
Botamo|Alienígena|S||Cuerpo que desvía golpes|Oso robusto del Universo 6.
Magetta|Hombre de metal|S||Aliento de lava|Muy resistente, pero sensible a los insultos.
Ribrianne|Alienígena|S|Transformación mágica; Gigante|Ataques del amor|Heroína del Universo 2.
Rozie|Alienígena|S|Transformación mágica|Golpes veloces|Compañera de Ribrianne.
Kakunsa|Alienígena|S|Transformación mágica|Garras|Compañera salvaje de Ribrianne.
Aniraza|Fusión mecánica|S|Gigante|Portales; Rayos|Última carta del Universo 3.
Obuni|Alienígena|S||Imágenes de ki desfasadas|Guerrero del Universo 10 que pelea por su familia.
Bergamo|Lobo antropomorfo|S|Aumento de tamaño|Absorción de impactos|Mayor del Trío de Danger, del Universo 9.
Maji Kayo|Alienígena líquido|S||Cuerpo gelatinoso|Representa al Universo 3 con un cuerpo líquido.
Damon|Insecto|S||Golpes invisibles|Diminuto luchador del Universo 4.
Monaka|Alienígena|S||Ninguna|Repartidor al que todos creen invencible.`,
'Dragon Ball GT': `
Baby|Parásito tsufrujin|GT|Baby Vegeta; Ozaru dorado|Posesión; Revenge Death Ball|Busca vengar a su pueblo contra los saiyajin.
Súper 17|Androide|GT||Absorción de energía|Unión de dos versiones de Número 17.
Dr. Myuu|Máquina|GT||Creación de mutantes|Científico que en realidad fue creado por Baby.
General Rilldo|Máquina mutante|GT|Hiper Meta-Rilldo|Control del metal|Defiende el planeta M2.
Giru|Máquina|GT||Radar del Dragón integrado|Robot pequeño que se come el radar.
Ledgic|Alienígena|GT||Espadas|Guerrero contratado que se enfrenta a Goku.
Omega Shenron|Dragón maligno|GT|Syn Shenron; Omega|Bola de energía negativa|Dragón más poderoso, nacido del abuso de las esferas.
Nuova Shenron|Dragón maligno|GT||Fuego|Dragón con honor propio.
Eis Shenron|Dragón maligno|GT||Hielo|Hermano traicionero de Nuova.
Haze Shenron|Dragón maligno|GT||Contaminación|Debilita a sus rivales con veneno.
Rage Shenron|Dragón maligno|GT|Cuerpo eléctrico|Electricidad|Crece al absorber corriente.
Oceanus Shenron|Dragón maligno|GT|Forma verdadera|Viento|Se disfraza de princesa protectora.
Naturon Shenron|Dragón maligno|GT|Absorción|Terremotos|Topo que controla el subsuelo.`,
'Dragon Ball Daima': `
Glorio|Habitante del Reino Demoníaco|D||Magia eléctrica|Guía reservado del grupo en el Reino Demoníaco.
Panzy|Habitante del Reino Demoníaco|D||Mecánica|Princesa ingeniosa que se une al viaje.
Gomah|Demonio|D|Tercer ojo maligno; Gigante|Magia|Rey que convierte a los héroes en niños.
Degesu|Glind|D||Intriga|Consejero de Gomah y hermano de Shin.
Dra. Arinsu|Glind|D||Ciencia y magia|Investigadora ambiciosa y hermana mayor de Shin.
Neva|Namekiano|D||Magia ancestral|Anciano vinculado a los Tamagami.
Majin Kuu|Majin|D||Absorción de ideas de combate|Creado por Arinsu; mejora con ingenio.
Majin Duu|Majin|D||Fuerza física|Compañero más fuerte de Kuu.
Hybis|Habitante del Reino Demoníaco|D||No combate|Piloto y mecánico que ayuda al grupo.
Rey Kadan|Demonio|D||No combate|Gobernante del Tercer Mundo y padre de Panzy.
Tamagami|Guardianes mágicos|D||Armas propias; Pruebas de combate|Tres guardianes que protegen esferas del Reino Demoníaco.`,
'Películas y especiales': `
Garlic Jr.|Demonio|Z,P|Forma musculosa|Zona muerta|Consigue la inmortalidad.
Dr. Wheelo|Cerebro en máquina|P|Cuerpo robótico gigante|Planet Geyser|Científico que busca un cuerpo perfecto.
Bojack|Hera|P|Poder total|Galactic Buster|Pirata espacial liberado de su sello.
Zangya|Hera|P||Hilos psíquicos|Única mujer de la banda de Bojack.
Janemba|Demonio|P|Forma gigante; Súper Janemba|Distorsión del espacio; Espada dimensional|Nace de la maldad acumulada en el más allá.
Pikkon|Alienígena|Z,P||Thunder Flash|Mejor luchador de la Galaxia del Oeste en el más allá.
Tapion|Konatsiano|P||Ocarina mágica; Espada|Héroe que encierra media bestia en su cuerpo.
Minotia|Konatsiano|P||Ocarina mágica|Hermano menor de Tapion.
Hirudegarn|Monstruo|P|Forma alada|Llamas; Intangibilidad|Bestia sellada por los hermanos konatsianos.
Hoi|Mago|P||Engaño|Quiere liberar a Hirudegarn.
Bio-Broly|Clon|P|Forma de lodo|Ácido|Copia fallida de Broly.
Abo|Alienígena|P|Fusión: Aka|Ráfagas de energía|Antiguo soldado que llega a la Tierra con Kado.
Kado|Alienígena|P|Fusión: Aka|Ráfagas de energía|Hermano gemelo de Abo.`,
'Manga de Super y Heroes': `
Merus|Ángel|M||Armas; Conocimiento angelical|Patrullero que guía a Goku hacia el Ultra Instinto.
Moro|Mago|M|Rejuvenecido; Fusión con la Tierra|Drenaje de energía planetaria|Hechicero que devora planetas enteros.
Granola|Cerealiano|M|Poder mejorado por deseo|Disparo de precisión; Clones|Último de su pueblo, con un ojo excepcional.
Gas|Heeter|M|Instinto liberado|Creación de armas|El más fuerte de la familia Heeter.
Elec|Heeter|M||Engaño; Pistola|Cerebro de los Heeter.
Macki|Heeter|M||Negociación|Miembro calculadora de los Heeter.
Oil|Heeter|M||Fuerza física|Miembro robusto de los Heeter.
Monaito|Namekiano|M||Curación|Anciano que cría a Granola.
Jaco|Alienígena|S,P,M||Pistola; Patada de élite|Patrullero galáctico presumido.
Fu|Demonio artificial|H|Forma potenciada|Experimentos temporales|Científico curioso que altera la historia.
Towa|Demonio|H||Magia oscura|Manipula el tiempo para fortalecer su reino.
Mira|Androide|H|Fusión con Towa|Absorción de energía|Creación de Towa hecha para combatir.
Cumber|Saiyajin|H|Ozaru dorado; Súper Saiyajin 1 y 3|Ki maligno|Saiyajin ancestral encerrado en una prisión.
Hearts|Neohumano|H|Asesino de dioses|Control de la gravedad|Quiere librar a los mortales de los dioses.`,
'Dragones': `
Shenlong|Dragón sagrado|DB,Z,GT,S,D,P||Concede deseos|Aparece al reunir las siete esferas de la Tierra.
Porunga|Dragón sagrado|Z,S,D||Concede tres deseos|Dragón de Namek; se le habla en namekiano.
Súper Shenlong|Dragón sagrado|S||Concede cualquier deseo|Su cuerpo supera el tamaño de una galaxia.`
};
export const GUIDE = Object.entries(G).flatMap(([group, txt]) => txt.trim().split('\n').map(l => { const [name, race, s, forms, techs, note] = l.split('|'); return { group, name, race, series: s.split(','), forms: forms ? forms.split('; ') : [], techs: techs ? techs.split('; ') : [], note }; }));
