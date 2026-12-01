const REGIONES_OAXACA = [
  {
    id: "valles-centrales",
    numero: "01",
    nombre: "Valles Centrales",
    subtitulo: "Cuna de los Siete Moles y del maíz ancestral",
    descripcion:
      "Corazón geográfico y cultural del estado, los Valles Centrales destacan por el maíz ancestral, la diversidad de chiles secos y el mestizaje perfecto entre las tradiciones zapotecas y la cocina virreinal.",
    acento: "barro"
  },
  {
    id: "sierra-norte",
    numero: "02",
    nombre: "Sierra Juárez (Sierra Norte)",
    subtitulo: "Bosques de niebla, maíz de altura y cocción autóctona",
    descripcion:
      "Región de frondosos bosques e imponentes montañas habitadas por pueblos zapotecos y chinantecos, donde la cocina se articula en torno a la recolección, el maíz de alta montaña y técnicas de cocción autóctonas.",
    acento: "agave"
  },
  {
    id: "sierra-sur",
    numero: "03",
    nombre: "Sierra Sur",
    subtitulo: "Montañas cafeteras, hierbas silvestres y hornos de tierra",
    descripcion:
      "Zona geográficamente accidentada que transita de las cumbres montañosas a las estribaciones de la costa, famosa por sus bosques nebulosos, el cultivo de café aromático y guisos de caza o pastoreo.",
    acento: "cempasuchil"
  },
  {
    id: "mixteca",
    numero: "04",
    nombre: "Mixteca",
    subtitulo: "Tierra del sol, del guaje y de sabores intensos",
    descripcion:
      "Tierra del sol y de la lluvia, caracterizada por sus paisajes semiáridos donde prosperan agaves, cactáceas y el ganado caprino. Su cocina destaca por sabores intensos, el uso extensivo del guaje y la conservación de carnes.",
    acento: "bugambilia"
  },
  {
    id: "canada",
    numero: "05",
    nombre: "Cañada",
    subtitulo: "Valle fértil de caldos espesos y aromas de epazote",
    descripcion:
      "La Cañada es una región fértil y cálida que funciona como puente natural entre los valles centrales y la costa del Golfo, con abundante producción de frutas tropicales, cactáceas y caña de azúcar.",
    acento: "barro"
  },
  {
    id: "papaloapan",
    numero: "06",
    nombre: "Cuenca del Papaloapan",
    subtitulo: "Ríos caudalosos, acuyo y herencia afrocaribeña",
    descripcion:
      "De marcado carácter mestizo con influencias veracruzanas y caribeñas, la Cuenca es una tierra de ríos caudalosos, selvas y vasta producción agropecuaria. Su gastronomía es fresca, aromática y rica en productos fluviales.",
    acento: "agave"
  },
  {
    id: "costa",
    numero: "07",
    nombre: "Costa",
    subtitulo: "Brisa del Pacífico, brasas y chile costeño",
    descripcion:
      "Bañada por el Océano Pacífico, la región Costa combina los mariscos frescos con las tradiciones culinarias de los pueblos chatinos, mixtecos y afromexicanos de la Llanura Costera.",
    acento: "cempasuchil"
  },
  {
    id: "istmo",
    numero: "08",
    nombre: "Istmo de Tehuantepec",
    subtitulo: "Horno comiscal, velas festivas y sabores agridulces",
    descripcion:
      "Tierra zapoteca de matriarcados, velas festivas y un clima tropical seco. Su gastronomía se distingue por el uso intensivo del horno de barro vertical (comiscal), la combinación de sabores agridulces y el queso seco añejo.",
    acento: "bugambilia"
  }
];

const RECETAS_OAXACA = [
  /* ===================== 1. VALLES CENTRALES ===================== */
  {
    id: "mole-negro",
    nombre: "Mole Negro",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/mole_negro.jpg",
    descripcion:
      "Elaborado con chiles mulato, pasilla y chilhuacle tatemados hasta carbonizar sus semillas, chocolate amargo, plátano macho, almendras y especias. Complejo, ligeramente dulce y ahumado.",
    tiempo: "2 h 30 min",
    porciones: "8 porciones",
    dificultad: "Elaborada",
    ingredientes: [
      "1.5 kg de pollo o guajolote en piezas cocido (reservar el caldo)",
      "6 chiles chilhuacle negro, 6 chiles mulatos y 4 chiles pasilla desvenados (reservar semillas)",
      "4 jitomates y 6 tomates verdes asados",
      "1 plátano macho maduro en rebanadas",
      "1/2 taza de almendras, 1/2 taza de cacahuates y 1/3 taza de ajonjolí",
      "1/2 taza de pasas y 1 bolillo duro rebanado",
      "1 tablilla de chocolate de mesa oaxaqueño (90 g)",
      "1 cebolla, 4 dientes de ajo, 2 hojas de aguacate asadas",
      "1 raja de canela, 4 clavos de olor, 6 pimientas gordas, 1 pizca de comino y tomillo",
      "3 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Tuesta ligeramente los chiles en un comal sin quemar la pulpa y remójalos en agua caliente durante 15 minutos.",
      "En el comal, tuesta las semillas de los chiles hasta que queden bien oscuras y aromáticas; enjuágalas brevemente en agua fría para suavizar el amargor.",
      "Fríe por separado en manteca el plátano macho, el pan, las almendras, los cacahuates, las pasas y el ajonjolí.",
      "Asa los jitomates, tomates verdes, cebolla, ajos y hojas de aguacate en el comal.",
      "Licúa primero los chiles hidratados con las semillas tostadas y un poco de caldo; cuela y reserva. Luego licúa los ingredientes fritos, asados y especias con más caldo hasta obtener una pasta tersa.",
      "En una cazuela de barro con manteca caliente, fríe la pasta de chiles por 10 minutos moviendo sin cesar; incorpora la segunda molienda y cocina a fuego bajo 25 minutos más.",
      "Añade el chocolate troceado, ajusta de caldo y sal, y deja hervir suavemente hasta que la grasa suba a la superficie. Sirve sobre las piezas de pollo calientes."
    ]
  },
  {
    id: "mole-coloradito",
    nombre: "Mole Coloradito",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/coloradito.jpg",
    descripcion:
      "De tono ladrillo brillante, preparado con chile ancho, guajillo y jitomate, servido tradicionalmente con carne de cerdo o pollo y rebanadas de plátano macho frito.",
    tiempo: "1 h 45 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo o costilla de cerdo cocida (con su caldo)",
      "6 chiles anchos y 6 chiles guajillos desvenados",
      "4 jitomates maduros asados",
      "1 plátano macho maduro (mitad para moler y mitad para servir)",
      "1/3 taza de ajonjolí tostado y 1/3 taza de almendras",
      "1/2 bolillo frito, 1/2 cebolla y 3 dientes de ajo asados",
      "1/2 tablilla de chocolate oaxaqueño",
      "1/2 cucharadita de canela, 3 clavos, 1 pizca de orégano y tomillo",
      "2 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Asa brevemente los chiles anchos y guajillos en comal, remójalos en agua caliente 15 minutos y escúrrelos.",
      "Fríe en un poco de manteca las almendras, el pan y las rebanadas de plátano macho; reserva la mitad del plátano para decorar.",
      "Licúa los chiles con los jitomates asados, cebolla, ajo, ajonjolí, almendras, pan, especias y la mitad del plátano frito, agregando caldo de cocción.",
      "Cuela la salsa y sofríela en una cazuela con manteca caliente durante 15 minutos a fuego medio-bajo, moviendo constantemente.",
      "Agrega el chocolate troceado y caldo suficiente para obtener una consistencia aterciopelada. Rectifica de sal.",
      "Incorpora la carne cocida y deja hervir 10 minutos más. Sirve acompañado de arroz blanco y el plátano macho frito."
    ]
  },
  {
    id: "mole-amarillo",
    nombre: "Mole Amarillo",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/amarillo.jpg",
    descripcion:
      "Aromatizado con hoja santa (acuyo) y espesado con masa de maíz nixtamalizado; combina chile chilhuacle amarillo o guajillo con chayote, ejotes y papas.",
    tiempo: "1 h 20 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo o carne de res en trozos",
      "6 chiles chilhuacle amarillo o guajillo desvenados",
      "4 tomates verdes y 2 jitomates asados",
      "1/2 cebolla y 3 dientes de ajo asados",
      "2 hojas de hoja santa (acuyo) fresca",
      "120 g de masa de maíz nixtamalizado",
      "2 chayotes en cubos, 2 papas en trozos y 1 taza de ejotes",
      "1/2 cucharadita de comino, 3 clavos de olor y 4 pimientas",
      "Sal al gusto"
    ],
    pasos: [
      "Cuece la carne en agua con cebolla, ajo y sal hasta que esté suave. Reserva el caldo.",
      "Cuece en el mismo caldo los chayotes, las papas y los ejotes hasta que queden tiernos.",
      "Asa ligeramente los chiles y remójalos en agua caliente 10 minutos. Licúalos con los tomates, jitomates, cebolla, ajos y especias; cuela la salsa.",
      "Sofríe la salsa colada en una olla durante 8 minutos y añade el caldo de carne.",
      "Disuelve la masa de maíz en 1 taza de caldo tibio, cuélala y viértela poco a poco en la olla moviendo con cuchara de madera para espesar sin grumos.",
      "Incorpora la carne, las verduras cocidas y las hojas de hoja santa troceadas. Hierve a fuego lento 12 minutos más y sirve bien caliente."
    ]
  },
  {
    id: "mole-verde",
    nombre: "Mole Verde",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/verde.jpg",
    descripcion:
      "Dominado por la frescura de la hierba santa, epazote y perejil, combinado con tomate verde, chile serrano, pepita y masa fresca.",
    tiempo: "1 h 15 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de carne de cerdo o pollo cocida (con su caldo)",
      "500 g de tomate verde (miltomate)",
      "3 a 4 chiles serranos verdes",
      "2 hojas de hierba santa, 1 manojo de perejil, 1 manojo de cilantro y 1 rama de epazote",
      "1/2 taza de pepita de calabaza tostada",
      "1/2 cebolla y 3 dientes de ajo",
      "100 g de masa de maíz disuelta en 1 taza de caldo",
      "2 cucharadas de manteca o aceite, 1 taza de ejotes y chayote cocidos, sal al gusto"
    ],
    pasos: [
      "Cuece ligeramente los tomates verdes y chiles serranos en agua hirviendo por 5 minutos para mantener su color verde vivo.",
      "Licúa los tomates, chiles, cebolla, ajos, pepitas tostadas y todas las hierbas frescas con caldo frío para evitar que se oscurezcan.",
      "Calienta la manteca en una cazuela y vierte la salsa verde; cocina a fuego medio durante 10 minutos moviendo con suavidad.",
      "Agrega la masa disuelta y colada poco a poco para darle cuerpo, ajustando con más caldo si es necesario.",
      "Incorpora la carne y las verduras cocidas, rectifica la sal y cocina 10 minutos más sin tapar para conservar el verde brillante."
    ]
  },
  {
    id: "mole-chichilo",
    nombre: "Mole Chichilo",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/chichilo.jpg",
    descripcion:
      "Mole oscuro e intenso de sabor picante y ahumado, elaborado con chiles chilhuacle negro, pasilla y tortilla quemada, servido con carne de res, ejotes y papas.",
    tiempo: "2 h",
    porciones: "6 porciones",
    dificultad: "Elaborada",
    ingredientes: [
      "1 kg de chambarete o falda de res cocida (con su caldo)",
      "6 chiles chilhuacle negro, 4 chiles mulatos y 2 chiles pasilla",
      "2 tortillas de maíz quemadas al comal",
      "4 jitomates y 4 tomates verdes asados",
      "1/2 cebolla, 4 dientes de ajo y 2 hojas de aguacate asadas",
      "100 g de masa de maíz (para espesar o hacer chochoyotes)",
      "2 papas y 1 taza de ejotes cocidos",
      "4 pimientas gordas, 3 clavos, 1 pizca de comino y orégano",
      "2 cucharadas de manteca y sal al gusto"
    ],
    pasos: [
      "Desvena los chiles, tuéstalos ligeramente y remójalos en agua caliente. Tuesta sus semillas en el comal junto con las 2 tortillas hasta carbonizarlas ligeramente.",
      "Licúa los chiles, las semillas, las tortillas quemadas, jitomates, tomates, cebolla, ajo, hojas de aguacate y especias con caldo de res.",
      "Cuela la salsa y fríela en manteca caliente por 15 minutos a fuego medio-bajo.",
      "Agrega el caldo de res y espesa con la masa disuelta (o añade pequeños chochoyotes de masa).",
      "Incorpora la carne de res, las papas y los ejotes. Cocina a fuego suave 15 minutos hasta integrar el sabor ahumado."
    ]
  },
  {
    id: "mole-estofado",
    nombre: "Mole Estofado",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/estofado.jpg",
    descripcion:
      "Sazonado con aceitunas, alcaparras, pasas, jitomate y almendras, reflejo directo del mestizaje culinario oaxaqueño de notas delicadas y festivas.",
    tiempo: "1 h 30 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo en piezas cocido (reservar el caldo)",
      "6 jitomates maduros y 4 tomates verdes asados",
      "1/2 taza de almendras peladas y 1/3 taza de ajonjolí",
      "1/2 taza de pasitas, 1/2 taza de aceitunas verdes y 2 cucharadas de alcaparras",
      "1/2 cebolla, 3 dientes de ajo y 2 cucharadas de vinagre de manzana",
      "1 raja de canela, 3 clavos, 1 pizca de orégano y tomillo",
      "1 bolillo duro en rebanadas, 2 cucharadas de aceite y sal al gusto"
    ],
    pasos: [
      "Fríe las almendras, el ajonjolí y las rebanadas de pan en un poco de aceite hasta dorar ligeramente.",
      "Licúa los jitomates, tomates, cebolla, ajos, ingredientes fritos y especias con un poco de caldo y el vinagre.",
      "Cuela y sofríe la salsa en una cazuela durante 15 minutos a fuego medio moviendo constantemente.",
      "Añade más caldo para dar consistencia de mole ligero e incorpora las aceitunas, alcaparras, pasitas y el pollo.",
      "Cocina a fuego lento 15 minutos más hasta que la salsa tome brillo y sirve acompañado de arroz blanco."
    ]
  },
  {
    id: "manchamanteles",
    nombre: "Manchamanteles",
    regionId: "valles-centrales",
    categoria: "Los Siete Moles",
    imagen: "assets/img/manchamanteles.jpg",
    descripcion:
      "Mole dulce y especiado a base de chile ancho, enriquecido con frutas de temporada como piña, manzana, plátano macho y camote.",
    tiempo: "1 h 40 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de lomo o costilla de cerdo (o pollo) cocido con su caldo",
      "6 chiles anchos y 2 chiles guajillos desvenados",
      "4 jitomates asados, 1/2 cebolla y 3 dientes de ajo",
      "1/2 taza de almendras y 1/3 taza de ajonjolí tostado",
      "1 plátano macho en rodajas, 1 taza de piña en cubos, 1 manzana y 1 camote en trozos",
      "1 raja de canela, 3 clavos, 5 pimientas gordas y 1 cucharada de azúcar o piloncillo",
      "2 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Asa brevemente los chiles en comal y remójalos en agua caliente por 15 minutos.",
      "Fríe en manteca el plátano macho y el camote hasta dorar suavemente; retira y reserva.",
      "Licúa los chiles hidratados con los jitomates, cebolla, ajos, almendras, ajonjolí y especias usando caldo de la cocción.",
      "Cuela y fríe la salsa en la cazuela durante 12 minutos. Agrega caldo para aligerar y sazona con sal y un toque de piloncillo.",
      "Incorpora la carne, la piña, la manzana, el camote y el plátano frito; cocina 15 minutos a fuego bajo hasta que la fruta suelte su dulzor."
    ]
  },
  {
    id: "tlayudas",
    nombre: "Tlayudas",
    regionId: "valles-centrales",
    categoria: "Platillos y Antojitos",
    imagen: "assets/img/tlayuda.jpg",
    descripcion:
      "Tortilla de maíz de gran tamaño (30-40 cm) ligeramente tostada al comal o a las brasas. Se unta con asiento, puré de frijoles negros con hoja de aguacate, quesillo desflecado, col picada y tasajo, cecina o chorizo.",
    tiempo: "35 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "4 tortillas tlayudas grandes",
      "4 cucharadas de asiento de cerdo (o manteca sazonada)",
      "2 tazas de frijoles negros refritos molidos con hoja de aguacate",
      "350 g de quesillo (queso Oaxaca) deshebrado",
      "2 tazas de col o lechuga finamente picada",
      "400 g de tasajo, cecina enchilada o chorizo oaxaqueño asado",
      "2 jitomates en rodajas, 1 aguacate y salsa de chile de agua al gusto"
    ],
    pasos: [
      "Asa el tasajo, la cecina o el chorizo a la plancha o al carbón y córtalo en trozos.",
      "Coloca cada tlayuda sobre un comal o parrilla a fuego bajo para que tome firmeza y quede crujiente.",
      "Unta una capa ligera de asiento por toda la superficie, seguida de una capa generosa de pasta de frijol negro.",
      "Distribuye la col picada y el quesillo deshebrado; agrega la carne asada y rodajas de jitomate y aguacate.",
      "Puedes servirla abierta o doblada a la mitad y dorada ligeramente en las brasas hasta fundir el quesillo. Acompaña con rábanos y salsa."
    ]
  },
  {
    id: "memelas",
    nombre: "Memelas",
    regionId: "valles-centrales",
    categoria: "Platillos y Antojitos",
    imagen: "assets/img/memelas.jpg",
    descripcion:
      "Gruesas tortillas de maíz cocidas en comal con bordes pellizcados a mano, untadas con asiento de cerdo, pasta de frijol negro, queso fresco desmoronado y salsa de molcajete.",
    tiempo: "30 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "500 g de masa de maíz nixtamalizado",
      "3 cucharadas de asiento de cerdo",
      "1 taza de frijoles negros molidos",
      "200 g de queso fresco o quesillo deshebrado",
      "Salsa roja o verde de molcajete al gusto",
      "Una pizca de sal y agua tibia para la masa"
    ],
    pasos: [
      "Amasa la masa de maíz con un poco de agua tibia y una pizca de sal hasta que esté suave y no se agriete.",
      "Forma bolitas y aplástalas dejando tortillas gruesas de unos 10 a 12 cm de diámetro.",
      "Cuece las tortillas en comal caliente por ambos lados hasta que inflen ligeramente.",
      "Retíralas brevemente y pellizca con cuidado toda la orilla (y unos cuantos pellizcos en el centro) para formar un borde.",
      "Regresa al comal a fuego medio, unta asiento, pasta de frijol, salsa de molcajete y corona con abundante queso fresco."
    ]
  },
  {
    id: "empanadas-oaxaquenas",
    nombre: "Empanadas de Amarillo y Flor de Calabaza",
    regionId: "valles-centrales",
    categoria: "Platillos y Antojitos",
    imagen: "assets/img/empanadas.jpg",
    descripcion:
      "Grandes empanadas de masa de maíz cocidas en comal; destacan la de mole amarillo con pollo deshebrado y la de flor de calabaza con quesillo y epazote.",
    tiempo: "45 min",
    porciones: "6 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "600 g de masa de maíz nixtamalizado",
      "2 tazas de pollo deshebrado en mole amarillo espeso",
      "2 tazas de flor de calabaza limpia y picada",
      "250 g de quesillo deshebrado",
      "1 rama de epazote fresco y 1/4 de cebolla picada",
      "Sal al gusto"
    ],
    pasos: [
      "Prepara la masa con agua tibia y sal hasta lograr una textura manejable.",
      "Para el relleno de flor de calabaza, saltea ligeramente la cebolla con las flores y hojas de epazote por 2 minutos.",
      "Extiende una porción generosa de masa entre dos plásticos formando una tortilla delgada y grande.",
      "Coloca en una mitad el relleno de pollo con mole amarillo (o flor de calabaza con quesillo), dobla la masa y sella muy bien los bordes.",
      "Cuece en comal caliente a fuego medio por ambos lados durante 5 a 6 minutos hasta que la masa esté cocida y doradita."
    ]
  },
  {
    id: "tamales-oaxaquenos",
    nombre: "Tamales Oaxaqueños",
    regionId: "valles-centrales",
    categoria: "Platillos y Antojitos",
    imagen: "assets/img/tamales.jpg",
    descripcion:
      "Elaborados con masa fina de maíz batida con manteca, rellenos de pollo en mole negro y envueltos tradicionalmente en hoja de plátano suavizada al fuego.",
    tiempo: "2 h",
    porciones: "12 tamales",
    dificultad: "Media",
    ingredientes: [
      "1 kg de masa de maíz fina para tamal",
      "250 g de manteca de cerdo",
      "1.5 tazas de caldo de pollo tibio",
      "1 cucharadita de polvo para hornear y sal al gusto",
      "500 g de pollo cocido deshebrado o en piezas pequeñas",
      "2.5 tazas de mole negro oaxaqueño",
      "12 cuadros grandes de hoja de plátano limpias y asadas al comal"
    ],
    pasos: [
      "Bate la manteca de cerdo hasta que esponje y aclare. Incorpora poco a poco la masa, la sal, el polvo para hornear y el caldo tibio hasta obtener una masa suave y untable.",
      "Pasa las hojas de plátano brevemente sobre la flama o el comal para hacerlas flexibles y evitar que se rompan.",
      "Extiende una capa delgada de masa en el centro de cada hoja de plátano.",
      "Coloca en medio una porción de pollo y una cucharada generosa de mole negro.",
      "Dobla los costados y los extremos formando un paquete rectangular compacto.",
      "Acomoda los tamales en una vaporera con agua hirviendo, cubre con hojas sobrantes y cuece al vapor durante 1 hora 15 minutos hasta que la masa se desprenda fácilmente de la hoja."
    ]
  },

  /* ===================== 2. SIERRA NORTE ===================== */
  {
    id: "caldo-de-piedra-sierra",
    nombre: "Caldo de Piedra",
    regionId: "sierra-norte",
    categoria: "Cocina Prehispánica",
    imagen: "assets/img/caldo-de-piedra.jpg",
    descripcion:
      "Preparación prehispánica chinanteca. Se colocan pescado de agua dulce, camarón de río, jitomate, chile verde, cebolla y epazote crudos en una jícara, y se vierten piedras de río al rojo vivo para cocerlos al instante.",
    tiempo: "40 min",
    porciones: "4 porciones",
    dificultad: "Media",
    ingredientes: [
      "600 g de pescado fresco de agua dulce (mojarra o robalo) en trozos",
      "300 g de camarón fresco limpio",
      "3 jitomates picados en cubos",
      "1/2 cebolla blanca picada y 2 chiles verdes picados",
      "1 rama de epazote fresco y cilantro al gusto",
      "1.5 litros de agua purificada y sal al gusto",
      "Piedras de río lisas (sin poros) calentadas al rojo vivo en leña o carbón, y jícaras grandes"
    ],
    pasos: [
      "Calienta las piedras de río directamente entre las brasas de leña durante al menos 45 minutos hasta que alcancen temperatura incandescente.",
      "En cada jícara coloca porciones crudas de pescado, camarón, jitomate, cebolla, chile verde, epazote, sal y agua a temperatura ambiente.",
      "Con unas pinzas metálicas resistentes, toma una o dos piedras al rojo vivo, sacude las cenizas y sumérgelas con cuidado dentro de la jícara.",
      "El caldo hervirá de manera instantánea, cociendo el pescado y los camarones en 3 a 4 minutos mientras impregna un aroma mineral único.",
      "Retira las piedras si lo prefieres o sírvelo de inmediato acompañado de tortillas recién hechas."
    ]
  },
  {
    id: "amarillo-con-chochoyotes",
    nombre: "Amarillo con Chochoyotes",
    regionId: "sierra-norte",
    categoria: "Caldos y Guisos",
    imagen: "assets/img/amarillo-con-chochoyotes.jpg",
    descripcion:
      "Caldo de carne de pollo o res espesado con masa y sazonado con chile guajillo y asiento, al que se añaden chochoyotes (bolitas de masa con ombligo) para que se cuezan dentro del guiso.",
    tiempo: "1 h 15 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo en piezas o carne de res",
      "5 chiles guajillos desvenados y 3 jitomates asados",
      "3 dientes de ajo, 1/2 cebolla, 1 pizca de comino y 2 clavos",
      "300 g de masa de maíz (200 g para chochoyotes y 100 g para espesar)",
      "2 cucharadas de asiento o manteca de cerdo",
      "2 hojas de hoja santa (acuyo), 1 chayote y 1 taza de ejotes",
      "Sal al gusto"
    ],
    pasos: [
      "Cuece la carne con cebolla, ajo y sal; agrega el chayote y los ejotes a media cocción.",
      "Hidrata los chiles guajillos y licúalos con los jitomates, ajo, cebolla y especias. Cuela y vierte en el caldo hirviendo.",
      "Amasa 200 g de masa con el asiento y una pizca de sal; forma bolitas pequeñas y presiona el centro con el pulgar para formar el ombligo de los chochoyotes.",
      "Disuelve el resto de la masa en un poco de caldo frío y agrégala al guiso para darle consistencia ligera.",
      "Incorpora con cuidado los chochoyotes y la hoja santa; cocina a fuego medio 15 minutos hasta que los chochoyotes floten y estén bien cocidos."
    ]
  },
  {
    id: "tamales-serranos",
    nombre: "Tamales Serranos",
    regionId: "sierra-norte",
    categoria: "Tamales",
    imagen: "assets/img/tamales-cerranos.jpg",
    descripcion:
      "Tamales tradicionales de masa delgada doblados en varias capas con pasta de frijol negro, chile pasilla o amarillo y hoja de aguacate molida.",
    tiempo: "2 h",
    porciones: "14 tamales",
    dificultad: "Media",
    ingredientes: [
      "1 kg de masa de maíz nixtamalizado",
      "200 g de manteca de cerdo y sal al gusto",
      "2 tazas de frijoles negros cocidos y escurridos",
      "4 hojas de aguacate tostadas ligeramente",
      "2 chiles pasilla o de árbol secos (opcional, para picor)",
      "Hojas de milpa o de plátano limpias y suavizadas"
    ],
    pasos: [
      "Muele los frijoles negros con las hojas de aguacate tostadas, los chiles y un poco de sal hasta formar una pasta firme.",
      "Amasa la masa con la manteca, sal y un poco de agua tibia hasta que quede suave y moldeable.",
      "Extiende una capa muy delgada de masa sobre un plástico formando un rectángulo, unta una capa fina de pasta de frijol y enrolla o dobla en capas.",
      "Corta porciones del tamaño deseado y envuelve cada tamal en hoja de milpa o plátano.",
      "Cuece al vapor en vaporera durante 1 hora 15 minutos hasta que la masa esté cocida y firme."
    ]
  },
  {
    id: "caldo-de-guajolote",
    nombre: "Caldo de Guajolote",
    regionId: "sierra-norte",
    categoria: "Caldos y Guisos",
    imagen: "assets/img/caldo-de-guajolote.jpg",
    descripcion:
      "Cocción lenta de guajolote criollo en olla de barro con yerbas de olor, ajo, cebolla y chile canario, servido en fiestas patronales acompañado de pan serrano artesanal.",
    tiempo: "2 h 15 min",
    porciones: "8 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "2 kg de guajolote criollo en piezas",
      "1 cebolla blanca partida en cuartos y 1 cabeza de ajo",
      "2 chiles canarios (manzano) enteros o en rajas",
      "1 manojo de hierbas de olor (orégano, tomillo, mejorana y hierbabuena)",
      "3 jitomates partidos a la mitad",
      "3 litros de agua, sal gruesa y limón para servir"
    ],
    pasos: [
      "Coloca las piezas de guajolote limpias en una olla amplia (idealmente de barro) con el agua fría y lleva a hervor.",
      "Retira la espuma de la superficie y agrega la cebolla, la cabeza de ajo, los jitomates y las hierbas de olor.",
      "Cocina a fuego medio-bajo tapado durante 1 hora 30 minutos a 2 horas, hasta que la carne esté muy suave.",
      "Añade sal al gusto y los chiles canarios en los últimos 15 minutos para perfumar el caldo sin deshacerlos.",
      "Sirve muy caliente con cebolla picada, cilantro, limón y tortillas o pan serrano."
    ]
  },

  /* ===================== 3. SIERRA SUR ===================== */
  {
    id: "mole-de-caderas-sierra-sur",
    nombre: "Mole de Caderas o Espinazo",
    regionId: "sierra-sur",
    categoria: "Caldos y Guisos",
    imagen: "assets/img/mole-de-caderas.jpg",
    descripcion:
      "Preparado en temporada vernácula con espinazo y caderas de ganado caprino, sazonado con chiles secos, guaje tostado y cilantro silvestre.",
    tiempo: "2 h 30 min",
    porciones: "8 porciones",
    dificultad: "Media",
    ingredientes: [
      "1.5 kg de espinazo y caderas de chivo en trozos",
      "6 chiles costeños y 4 chiles guajillos desvenados",
      "500 g de jitomate y 300 g de tomate verde",
      "1.5 tazas de semillas de guaje rojo fresco",
      "1/2 cebolla, 4 dientes de ajo y 2 hojas de aguacate",
      "1 manojo de cilantro criollo, ejotes tiernos (opcional) y sal al gusto"
    ],
    pasos: [
      "Cuece el espinazo y las caderas de chivo en abundante agua con cebolla, ajo y sal durante 1 hora 45 minutos hasta que la carne ablande.",
      "Asa los chiles, jitomates y tomates verdes; licúalos con ajo, cebolla y un poco de caldo, y cuela la salsa.",
      "Vierte la salsa en la olla del caldo y deja hervir 15 minutos para concentrar el sabor.",
      "Tuesta ligeramente los guajes en el comal, muélelos con un poco de caldo y agrégalos al guiso junto con las hojas de aguacate.",
      "Cocina 15 minutos más a fuego lento, añade el cilantro picado al final y sirve bien caliente con limón y cebolla."
    ]
  },
  {
    id: "estofado-pollo-puerco",
    nombre: "Estofado de Pollo o Puerco",
    regionId: "sierra-sur",
    categoria: "Cocina Festiva",
    imagen: "assets/img/estofado-de-pollo-o-puerco.jpg",
    descripcion:
      "Guisado festivo de la Sierra Sur con una salsa agridulce balanceada a base de jitomate, aceitunas, alcaparras, pasitas, almendras y un toque de vinagre de piña.",
    tiempo: "1 h 30 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1.2 kg de pollo en piezas o maciza de cerdo",
      "6 jitomates maduros asados y 2 chiles anchos suaves",
      "1/2 taza de almendras peladas y 1/2 taza de pasitas",
      "1/2 taza de aceitunas verdes y 2 cucharadas de alcaparras",
      "3 cucharadas de vinagre de piña o manzana",
      "1/2 cebolla, 3 dientes de ajo, 1 raja de canela, 3 clavos y 1 pizca de orégano",
      "2 cucharadas de aceite y sal al gusto"
    ],
    pasos: [
      "Sella las piezas de carne en una cazuela con aceite hasta dorar ligeramente; retira y reserva.",
      "Licúa los jitomates, los chiles remojados, almendras, cebolla, ajos, especias y el vinagre de piña.",
      "Cuela la salsa y sofríela en la misma cazuela durante 12 minutos.",
      "Regresa la carne a la cazuela, añade un poco de agua o caldo, las aceitunas, alcaparras y pasitas.",
      "Tapa y cocina a fuego lento durante 35 a 40 minutos hasta que la carne esté tierna y la salsa espese."
    ]
  },
  {
    id: "tamales-mole-amarillo-chepil",
    nombre: "Tamales de Mole Amarillo y Chepil",
    regionId: "sierra-sur",
    categoria: "Tamales",
    imagen: "assets/img/tamales-de-mole-amarillo.jpg",
    descripcion:
      "Tamales aromáticos elaborados con la planta silvestre del chepil incorporada directamente a la masa, o rellenos de mole amarillo y acompañados de salsa picante de mesa.",
    tiempo: "1 h 45 min",
    porciones: "12 tamales",
    dificultad: "Media",
    ingredientes: [
      "1 kg de masa de maíz nixtamalizado",
      "220 g de manteca de cerdo y 1 taza de caldo tibio",
      "2 tazas de hojas frescas de chepil (chipilín) limpias",
      "2 tazas de pollo en mole amarillo espeso (o queso fresco en tiras)",
      "1 cucharadita de sal y 1/2 cucharadita de polvo para hornear",
      "Hojas de maíz (totomoxtle) remojadas en agua caliente"
    ],
    pasos: [
      "Bate la manteca hasta esponjar; incorpora la masa, sal, polvo para hornear y caldo tibio hasta obtener una masa ligera.",
      "Integra las hojas frescas de chepil a la masa mezclando de forma envolvente.",
      "Unta masa sobre las hojas de maíz escurridas y coloca en el centro el relleno de mole amarillo con pollo (o queso).",
      "Dobla las hojas formando los tamales y acomódalos parados en una vaporera.",
      "Cuece al vapor durante 1 hora a 1 hora 15 minutos hasta que se desprendan fácilmente de la hoja."
    ]
  },
  {
    id: "barbacoa-chivo-borrego",
    nombre: "Barbacoa de Chivo o Borrego",
    regionId: "sierra-sur",
    categoria: "Cocina Festiva",
    imagen: "assets/img/barbacoa-de-chivo.jpg",
    descripcion:
      "Carne marinada con adobo de chiles y especias, envuelta en pencas de maguey y cocida al vapor lentamente hasta quedar jugosa y aromática.",
    tiempo: "3 h 30 min",
    porciones: "10 porciones",
    dificultad: "Elaborada",
    ingredientes: [
      "2.5 kg de carne de chivo o borrego en trozos grandes",
      "8 chiles guajillos, 4 chiles anchos y 3 chiles costeños",
      "6 dientes de ajo, 1/2 cebolla, 1 cucharada de orégano y 1/2 cucharadita de comino",
      "4 clavos de olor, 6 pimientas gordas y 1/4 taza de vinagre",
      "4 hojas de aguacate y pencas de maguey asadas (o papel aluminio grueso para versión casera)",
      "1 taza de garbanzos remojados y 1/2 taza de arroz para el consomé, sal al gusto"
    ],
    pasos: [
      "Tuesta y remoja los chiles secos. Licúalos con ajos, cebolla, especias, vinagre y sal hasta obtener un adobo espeso.",
      "Unta la carne con el adobo y deja marinar en refrigeración al menos 4 horas (idealmente toda la noche).",
      "En el fondo de una vaporera amplia coloca agua, garbanzos, arroz, un trozo de cebolla y sal para recoger el consomé.",
      "Forra la rejilla superior con pencas de maguey asadas, acomoda la carne con hojas de aguacate encima y cierra bien con más pencas.",
      "Cocina a fuego medio-bajo bien tapado durante 3 horas hasta que la carne se desprenda del hueso. Sirve con consomé, cebolla, cilantro y salsa."
    ]
  },

  /* ===================== 4. MIXTECA ===================== */
  {
    id: "mole-de-caderas-mixteca",
    nombre: "Mole de Caderas (Huaxmole)",
    regionId: "mixteca",
    categoria: "Especialidades Mixtecas",
    imagen: "assets/img/mole-de-caderas.jpg",
    descripcion:
      "Platillo de gran arraigo ritual e histórico en Huajuapan de León. El caldo de caderas y espinazo de chivo se prepara con chiles costeños, guajillo, tomate, hoja de aguacate y abundante guaje molido.",
    tiempo: "2 h 30 min",
    porciones: "8 porciones",
    dificultad: "Media",
    ingredientes: [
      "1.5 kg de caderas y espinazo de chivo",
      "8 chiles costeños rojos y 4 chiles guajillos",
      "500 g de tomate verde y 4 jitomates maduros",
      "2 tazas de semillas de guaje rojo peladas",
      "3 hojas de aguacate frescas y 1 manojo de cilantro",
      "1 cebolla, 4 dientes de ajo y sal de grano"
    ],
    pasos: [
      "Cuece los huesos y carne de chivo en agua con cebolla, ajo y sal hasta que la carne quede muy suave.",
      "Asa los chiles costeños, guajillos, tomates y jitomates; licúa con un poco de caldo y cuela sobre la olla.",
      "Deja hervir 15 minutos para que el caldo adquiera su color rojo profundo.",
      "Muele las semillas de guaje ligeramente tostadas con un poco de caldo e incorpóralas junto con las hojas de aguacate.",
      "Cocina 15 minutos a fuego lento y agrega el cilantro al final. Acompaña con tortillas hechas a mano."
    ]
  },
  {
    id: "chileajo",
    nombre: "Chileajo",
    regionId: "mixteca",
    categoria: "Especialidades Mixtecas",
    imagen: "assets/img/chileajo.jpg",
    descripcion:
      "Guiso rústico y caldoso de carne de cerdo o pollo cuya base es un adobo espeso de chiles costeño y guajillo, abundante ajo tatemado, comino y orégano.",
    tiempo: "1 h 15 min",
    porciones: "6 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "1 kg de costilla o maciza de cerdo en trozos",
      "8 chiles guajillos y 4 chiles costeños desvenados",
      "1 cabeza entera de ajo tatemada al comal",
      "1 cucharadita de comino, 1 cucharada de orégano seco y 4 clavos de olor",
      "2 cucharadas de vinagre blanco",
      "3 papas en cubos medianos, 2 cucharadas de manteca y sal al gusto"
    ],
    pasos: [
      "Dora la carne de cerdo en una cazuela con un poco de manteca y sal hasta sellar bien por todos lados.",
      "Tuesta brevemente los chiles en el comal y remójalos en agua caliente por 10 minutos.",
      "Licúa los chiles con todos los dientes de ajo tatemados, el comino, orégano, clavos, vinagre y 1 taza de agua.",
      "Cuela la salsa directamente sobre la carne dorada y agrega las papas en cubos.",
      "Tapa y cocina a fuego bajo durante 35 minutos hasta que la carne y las papas estén suaves y el adobo espese."
    ]
  },
  {
    id: "pozole-mixteco",
    nombre: "Pozole Mixteco",
    regionId: "mixteca",
    categoria: "Especialidades Mixtecas",
    imagen: "assets/img/pozole-mixteco.jpg",
    descripcion:
      "Variación regional elaborada con maíz cacahuazintle cocido con carne de cerdo, aromatizado con hoja santa y servido teñido con un espeso mole rojo o amarillo de chiles locales.",
    tiempo: "2 h",
    porciones: "8 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de maíz cacahuazintle precocido",
      "1.2 kg de carne de cerdo (espinazo, maciza y cabeza o codillo)",
      "1 cebolla, 1 cabeza de ajo y 2 hojas de hierba santa",
      "5 chiles guajillos y 2 chiles costeños para el adobo",
      "1/2 cucharadita de comino y 2 dientes de ajo extra",
      "Para servir: col o lechuga picada, rábanos, cebolla, orégano y limón"
    ],
    pasos: [
      "Cuece el maíz cacahuazintle en abundante agua hasta que los granos abran (floreen).",
      "Agrega la carne de cerdo, la cebolla, la cabeza de ajo y sal; cocina a fuego medio hasta que la carne esté suave.",
      "Deshebra o trocea la carne y añade las hojas de hierba santa al caldo para aromatizar.",
      "Prepara el mole ligero licuando los chiles remojados con ajo, comino y un poco de caldo; sofríelo 8 minutos.",
      "Sirve el pozole blanco bien caliente y báñalo con una cucharada generosa del mole rojo al momento de llevar a la mesa."
    ]
  },
  {
    id: "barbacoa-de-hoyo",
    nombre: "Barbacoa de Hoyo",
    regionId: "mixteca",
    categoria: "Especialidades Mixtecas",
    imagen: "assets/img/barbacoa-de-hoyo.jpg",
    descripcion:
      "Carne de chivo o borrego sazonada con chile costeño y cocida lentamente bajo tierra sobre piedras volcánicas incandescentes, tapada con hojas de aguacate o pencas de maguey.",
    tiempo: "4 h",
    porciones: "12 porciones",
    dificultad: "Elaborada",
    ingredientes: [
      "3 kg de carne de chivo o borrego en piezas",
      "10 chiles costeños y 4 chiles guajillos",
      "6 dientes de ajo, 1 cebolla, 1 cucharada de orégano y 6 pimientas gordas",
      "6 hojas de aguacate frescas y pencas de maguey asadas",
      "Sal de grano y 1/3 taza de vinagre",
      "Para el consomé: 1 taza de garbanzos y 1/2 taza de arroz"
    ],
    pasos: [
      "Prepara un adobo licuando los chiles hidratados con ajo, cebolla, orégano, pimienta, vinagre y sal.",
      "Baña la carne con el adobo y deja reposar varias horas para que absorba el sabor del chile costeño.",
      "Tradicionalmente se prepara un horno subterráneo con piedras volcánicas al rojo vivo; en casa puede replicarse en una vaporera hermética forrada con pencas de maguey.",
      "Coloca el recipiente del consomé debajo, envuelve la carne con las hojas de aguacate y las pencas, y cuece a fuego lento de 3 a 4 horas.",
      "Sirve en tacos con tortillas recién hechas, consomé, salsa borracha y limones."
    ]
  },

  /* ===================== 5. CAÑADA ===================== */
  {
    id: "tesmole",
    nombre: "Tesmole",
    regionId: "canada",
    categoria: "Caldos y Guisos",
    imagen: "assets/img/tesmole.jpg",
    descripcion:
      "Caldo de consistencia espesa logrado con masa de maíz disuelta y chochoyotes. Se cocina con carne de pollo, res o cerdo, chiles secos tatemados, jitomate y epazote.",
    tiempo: "1 h 15 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo en piezas (o carne de cerdo)",
      "4 jitomates maduros, 4 chiles guajillos y 2 chiles anchos",
      "1/2 cebolla, 3 dientes de ajo y 1 rama grande de epazote fresco",
      "2 chayotes en trozos, 2 elotes en rodajas y 1 taza de ejotes",
      "250 g de masa de maíz nixtamalizado",
      "2 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Cuece el pollo en agua con cebolla, ajo y sal durante 20 minutos; añade el elote, el chayote y los ejotes.",
      "Asa y remoja los chiles secos; licúalos con los jitomates, ajo y cebolla, y vierte la salsa colada al caldo.",
      "Amasa 180 g de masa con la manteca, sal y epazote picado para formar chochoyotes con un hoyito al centro.",
      "Disuelve el resto de la masa en un poco de caldo frío y agrégala al tesmole para espesar suavemente.",
      "Añade los chochoyotes y la rama de epazote al caldo hirviendo; cocina 15 a 20 minutos hasta que las verduras y la masa estén tiernas."
    ]
  },
  {
    id: "chileatole",
    nombre: "Chileatole",
    regionId: "canada",
    categoria: "Antojitos y Caldos",
    imagen: "assets/img/chileatole.jpg",
    descripcion:
      "Atole salado y picante elaborado con granos de elote tierno, espesado con masa fresca, aromatizado con abundante epazote y chile verde molido, servido con limón.",
    tiempo: "45 min",
    porciones: "6 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "6 elotes tiernos (4 desgranados y 2 en rodajas)",
      "150 g de masa de maíz fresca",
      "3 a 4 chiles serranos o jalapeños verdes",
      "1 manojo de epazote fresco",
      "1.8 litros de agua y sal al gusto",
      "Para servir: jugo de limón, mayonesa o queso fresco (opcional) y chile piquín"
    ],
    pasos: [
      "Cuece los granos y rodajas de elote en el agua con sal durante 20 minutos hasta que estén suaves.",
      "Licúa los chiles verdes con la mitad del epazote y 1 taza de agua; cuela e incorpora a la olla.",
      "Disuelve la masa de maíz en 1 taza de agua fría y viértela poco a poco al caldo moviendo constantemente con cuchara de madera.",
      "Añade el resto del epazote picado y cocina a fuego bajo 12 minutos más hasta lograr consistencia de atole ligero.",
      "Sirve bien caliente en tazones acompañado de abundante jugo de limón."
    ]
  },

  /* ===================== 6. CUENCA DEL PAPALOAPAN ===================== */
  {
    id: "caldo-de-piedra-papaloapan",
    nombre: "Caldo de Piedra Chinanteco",
    regionId: "papaloapan",
    categoria: "Cocina Fluvial",
    imagen: "assets/img/caldo-de-piedra.jpg",
    descripcion:
      "Tradición milenaria compartida por las comunidades chinantecas de San Felipe Usila y Valle Nacional, cocinado comunitariamente a las orillas de los ríos con piedras incandescentes.",
    tiempo: "40 min",
    porciones: "4 porciones",
    dificultad: "Media",
    ingredientes: [
      "600 g de mojarra o pescado de río en trozos",
      "300 g de acamayas o camarón de río limpio",
      "3 jitomates picados, 1/2 cebolla y 2 chiles verdes",
      "1 rama de epazote y 1 hoja de acuyo troceada",
      "1.5 litros de agua y sal de grano",
      "Piedras de río calentadas al rojo vivo y jícaras"
    ],
    pasos: [
      "Calienta las piedras de río en una fogata de leña hasta que brillen al rojo vivo.",
      "Coloca en cada jícara el pescado crudo, los camarones de río, jitomate, cebolla, chile, epazote, acuyo, sal y agua fresca.",
      "Introduce las piedras incandescentes en la jícara con pinzas resistentes; el agua hervirá instantáneamente.",
      "Espera de 3 a 4 minutos a que el pescado y los camarones cambien de color y estén cocidos.",
      "Disfruta directamente de la jícara acompañado de tortillas calientes y chile verde."
    ]
  },
  {
    id: "cochinita-a-la-cubana",
    nombre: "Cochinita a la Cubana",
    regionId: "papaloapan",
    categoria: "Herencia Afrocaribeña",
    imagen: "assets/img/cochinita-a-la-cubana.jpg",
    descripcion:
      "Carne de cerdo marinada en jugo de naranja agria, ajo, achiote y especias, horneada lentamente hasta quedar tierna y jugosa, reflejo del carácter mestizo de la Cuenca.",
    tiempo: "2 h 30 min",
    porciones: "8 porciones",
    dificultad: "Media",
    ingredientes: [
      "2 kg de pierna o espaldilla de cerdo en trozos",
      "1 taza de jugo de naranja agria (o mezcla de naranja y limón)",
      "60 g de pasta de achiote",
      "6 dientes de ajo, 1 cucharadita de comino y 1 cucharada de orégano",
      "1 cebolla morada en plumas y 2 hojas de plátano asadas",
      "1/2 cucharadita de pimienta negra y sal al gusto"
    ],
    pasos: [
      "Licúa el jugo de naranja agria con el achiote, los ajos, comino, orégano, pimienta y sal.",
      "Marina la carne de cerdo con este recado durante al menos 3 horas en refrigeración.",
      "Forra una fuente profunda con hojas de plátano, acomoda la carne con todo su marinado y cubre bien con hoja de plátano y papel aluminio.",
      "Hornea a 180 °C durante 2 horas hasta que la carne se deshebre fácilmente con un tenedor.",
      "Sirve acompañada de cebolla morada encurtida, arroz blanco, plátano macho frito o tamales de yuca."
    ]
  },
  {
    id: "mariscos-peces-rio",
    nombre: "Mariscos y Peces de Río al Mojo de Ajo",
    regionId: "papaloapan",
    categoria: "Cocina Fluvial",
    imagen: "assets/img/mariscos-y-peces-del-rio.jpg",
    descripcion:
      "Mojarra frita dorada con ajo y acamayas (langostinos gigantes de agua dulce) salteados al mojo de ajo con mantequilla, chile de árbol y hierbas aromáticas de la región.",
    tiempo: "45 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "2 mojarras frescas limpias con cortes diagonales",
      "600 g de acamayas o langostinos de río limpios",
      "8 dientes de ajo finamente picados",
      "3 chiles de árbol secos en aros",
      "60 g de mantequilla y 3 cucharadas de aceite vegetal",
      "Jugo de 3 limones, 1 rama de epazote y sal al gusto"
    ],
    pasos: [
      "Sazona las mojarras con sal, pimienta y un poco de jugo de limón; fríelas en aceite bien caliente hasta que queden doradas y crujientes.",
      "En una sartén amplia derrite la mantequilla con una cucharada de aceite a fuego medio.",
      "Agrega el ajo picado y los chiles de árbol; sofríe 1 minuto sin dejar que el ajo se queme.",
      "Añade las acamayas o langostinos, el jugo de limón, sal y hojas de epazote; cocina 5 minutos hasta que tomen color rojo brillante.",
      "Sirve las mojarras junto con los langostinos bañados en el mojo de ajo, arroz y ensalada fresca."
    ]
  },
  {
    id: "pilte",
    nombre: "Pilte",
    regionId: "papaloapan",
    categoria: "Cocina Ancestral",
    imagen: "assets/img/Pilte.jpg",
    descripcion:
      "Técnica ancestral de envuelto sin masa: piezas de pollo o pescado marinadas en adobo de chiles y achiote, envueltas herméticamente en hojas de acuyo (hierba santa) y hoja de plátano, cocidas al vapor o a las brasas.",
    tiempo: "1 h 45 min",
    porciones: "6 porciones",
    dificultad: "Media",
    ingredientes: [
      "1 kg de pollo en piezas (o pescado entero limpio)",
      "4 chiles guajillos y 2 chiles anchos desvenados",
      "4 jitomates maduros, 1/2 cebolla y 3 dientes de ajo",
      "1 cucharada de pasta de achiote (opcional), 1 pizca de comino y 2 clavos",
      "6 hojas grandes de hierba santa (acuyo)",
      "6 cuadros grandes de hoja de plátano suavizadas al fuego",
      "2 cucharadas de manteca o aceite y sal al gusto"
    ],
    pasos: [
      "Cuece los jitomates, la cebolla y los ajos; apaga el fuego y sumerge los chiles secos 10 minutos para hidratarlos.",
      "Licúa los chiles, jitomates, cebolla, ajos, achiote y especias con muy poca agua hasta obtener una pasta espesa.",
      "Sofríe el adobo en un poco de manteca por 6 minutos, sazona con sal y deja enfriar ligeramente.",
      "Baña las piezas de pollo o pescado con el adobo. Coloca cada porción sobre una hoja de plátano con una hoja de acuyo encima y envuelve firmemente tipo tamal.",
      "Cocina en vaporera (o sobre cenizas calientes) durante 1 hora 15 minutos a 1 hora 30 minutos para pollo (35 minutos si es pescado) hasta que esté jugoso y perfumado."
    ]
  },

  /* ===================== 7. COSTA ===================== */
  {
    id: "pescado-a-la-talla",
    nombre: "Pescado a la Talla",
    regionId: "costa",
    categoria: "Cocina del Mar",
    imagen: "assets/img/pescado-a-la-talla.jpg",
    descripcion:
      "Pescado entero abierto en mariposa, untado con un adobo concentrado de chiles costeños, ajo, especias y vinagre, cocinado lentamente a las brasas de carbón o leña.",
    tiempo: "55 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "1 huachinango o robalo entero (1.2 kg) abierto en mariposa sin escamas",
      "6 chiles costeños y 4 chiles guajillos desvenados",
      "4 dientes de ajo, 1/4 de cebolla y 3 cucharadas de vinagre blanco",
      "1 cucharadita de orégano seco, 1 pizca de comino y 4 pimientas",
      "3 cucharadas de mayonesa o mantequilla derretida",
      "Sal, limones, cebolla morada y tortillas calientes para servir"
    ],
    pasos: [
      "Asa ligeramente los chiles y remójalos en agua caliente 10 minutos.",
      "Licúa los chiles con los ajos, cebolla, vinagre, orégano, comino, pimienta y sal hasta formar una pasta espesa; mezcla con la mayonesa.",
      "Coloca el pescado abierto con la piel hacia abajo, haz unos cortes suaves en la carne y úntalo generosamente con el adobo.",
      "Asa a las brasas (o en parrilla bien engrasada) 12 a 15 minutos por el lado de la piel y 4 minutos por el lado del adobo para caramelizar.",
      "Sirve acompañado de ensalada de col, cebolla morada curtida, limón y tortillas recién hechas."
    ]
  },
  {
    id: "ceviche-costeno",
    nombre: "Ceviche Costeño y Tiritas de Pescado",
    regionId: "costa",
    categoria: "Cocina del Mar",
    imagen: "assets/img/ceviche-costeno.jpg",
    descripcion:
      "Pescado fresco de la pesca del día marinado en jugo de limón colima, cortado en cubos o tiras finas, mezclado con cebolla morada, chile verde, jitomate y orégano seco.",
    tiempo: "30 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "600 g de filete de pescado blanco muy fresco (dorado, sierra o robalo)",
      "3/4 taza de jugo de limón recién exprimido",
      "1/2 cebolla morada fileteada muy fina",
      "2 chiles serranos o habaneros picados al gusto",
      "2 jitomates sin semillas en cubos y 1/2 taza de cilantro picado",
      "1 cucharadita de orégano seco, sal, pimienta y 1 aguacate en cubos",
      "Tostadas de maíz para acompañar"
    ],
    pasos: [
      "Corta el pescado bien frío en tiras delgadas o cubos pequeños y colócalo en un recipiente de vidrio.",
      "Agrega sal y el jugo de limón cubriendo todo el pescado; refrigera de 15 a 20 minutos hasta que la carne se torne blanca y opaca.",
      "Escurre ligeramente el exceso de jugo si lo prefieres menos ácido e incorpora la cebolla morada, el chile, el jitomate y el cilantro.",
      "Espolvorea el orégano seco molido entre las manos y mezcla suavemente.",
      "Sirve muy frío coronado con cubos de aguacate y tostadas crujientes."
    ]
  },
  {
    id: "caldo-de-chacales",
    nombre: "Caldo de Chacales",
    regionId: "costa",
    categoria: "Cocina del Mar",
    imagen: "assets/img/caldo-de-chacales.jpg",
    descripcion:
      "Sopa concentrada de camarones de río (chacales) fritos primero en manteca y luego cocidos en un caldo aromático de tomate, chile costeño y hojitas de epazote.",
    tiempo: "50 min",
    porciones: "4 porciones",
    dificultad: "Fácil",
    ingredientes: [
      "700 g de camarones de río o camarón fresco con cabeza y cáscara",
      "5 jitomates maduros asados",
      "5 chiles costeños desvenados",
      "1/2 cebolla y 3 dientes de ajo",
      "1 rama de epazote fresco",
      "2 cucharadas de manteca de cerdo o aceite, 1.5 litros de agua y sal al gusto"
    ],
    pasos: [
      "Lava bien los camarones y escúrrelos. Calienta la manteca en una olla y fríelos durante 3 minutos hasta que tomen color rojo intenso; retira y reserva.",
      "Asa ligeramente los chiles costeños y remójalos 10 minutos; licúalos con los jitomates, cebolla y ajos.",
      "Vierte la salsa colada en la misma olla donde se frieron los camarones y sofríe 8 minutos.",
      "Agrega el agua y la rama de epazote, lleva a hervor y sazona con sal.",
      "Regresa los camarones al caldo hirviendo y cocina 6 a 8 minutos más. Sirve muy caliente con limón y cebolla picada."
    ]
  },

  /* ===================== 8. ISTMO DE TEHUANTEPEC ===================== */
  {
    id: "estofado-istmeno",
    nombre: "Estofado Istmeño",
    regionId: "istmo",
    categoria: "Cocina de Velas y Fiestas",
    imagen: "assets/img/estofado-istmeno.jpg",
    descripcion:
      "Guisado ceremonial de fiesta a base de carne de res cocida a fuego lento con tomate, plátano macho, piña, pasas, aceitunas, almendras, alcaparras y un complejo atado de especias.",
    tiempo: "2 h",
    porciones: "8 porciones",
    dificultad: "Media",
    ingredientes: [
      "1.5 kg de carne de res (falda o chamorro) cocida con su caldo",
      "6 jitomates maduros y 4 chiles guajillos suaves",
      "1/2 taza de almendras peladas y 1/3 taza de ajonjolí tostado",
      "1 taza de pasitas, 1/2 taza de aceitunas y 2 cucharadas de alcaparras",
      "1 plátano macho maduro y 1 taza de piña en cubos",
      "3 dientes de ajo, 1/2 cebolla, 2 cucharadas de vinagre de manzana",
      "1 raja de canela, 3 clavos, 5 pimientas gordas, 1 pizca de comino y tomillo",
      "2 cucharadas de manteca o aceite y sal al gusto"
    ],
    pasos: [
      "Cuece la carne de res con ajo, cebolla y sal hasta que esté suave; trocea y reserva el caldo.",
      "Fríe las rodajas de plátano macho y resérvalas para acompañar.",
      "Licúa los jitomates, chiles hidratados, almendras, ajonjolí, ajo, cebolla, especias y vinagre con un poco de caldo.",
      "Cuela y sofríe la pasta en una cazuela con manteca caliente durante 12 minutos.",
      "Agrega la carne, las pasas, aceitunas, alcaparras, la piña y caldo suficiente; cocina a fuego lento 25 minutos hasta espesar. Sirve con el plátano macho frito y arroz."
    ]
  },
  {
    id: "totopos-istmenos",
    nombre: "Totopos Istmeños",
    regionId: "istmo",
    categoria: "Horno Comiscal",
    imagen: "assets/img/totopos-istmenos.jpg",
    descripcion:
      "Tortillas de maíz blanco o azul con perforaciones características, horneadas tradicionalmente en las paredes internas de un comiscal hasta quedar sumamente crocantes.",
    tiempo: "50 min",
    porciones: "12 totopos",
    dificultad: "Fácil",
    ingredientes: [
      "600 g de masa de maíz nixtamalizado (blanco o azul)",
      "2 cucharadas de manteca de cerdo (opcional)",
      "1 cucharadita de sal",
      "Agua tibia necesaria"
    ],
    pasos: [
      "Amasa la masa de maíz con la sal, la manteca y agua tibia hasta que quede suave y uniforme.",
      "Forma tortillas delgadas de unos 15 a 18 cm de diámetro.",
      "Con un palito limpio o la punta del dedo, realiza pequeñas perforaciones distribuidas por toda la superficie para que no se inflen y se doren parejo.",
      "Cuece en comal primero 1 minuto por lado y luego hornea a 190 °C durante 12 a 15 minutos (simulando el calor envolvente del comiscal) hasta que estén completamente tostados y crujientes.",
      "Deja enfriar sobre una rejilla y sirve con queso seco, frijoles, guacamole o cualquier guiso istmeño."
    ]
  },
  {
    id: "mole-negro-istmeno",
    nombre: "Mole Negro Istmeño",
    regionId: "istmo",
    categoria: "Cocina de Velas y Fiestas",
    imagen: "assets/img/mole-negro-itsmeno.jpg",
    descripcion:
      "Variante regional del mole negro, ligeramente más dulce y aterciopelada, preparada con chiles mulato y ancho, plátano macho, chocolate, galleta dulce y especias festivas.",
    tiempo: "2 h 15 min",
    porciones: "8 porciones",
    dificultad: "Elaborada",
    ingredientes: [
      "1.5 kg de pollo o guajolote cocido (con su caldo)",
      "6 chiles mulatos, 4 chiles anchos y 3 chiles pasilla desvenados",
      "4 jitomates asados, 1/2 cebolla y 4 dientes de ajo",
      "1 plátano macho frito, 1/2 taza de pasitas y 1/2 taza de almendras",
      "1/3 taza de ajonjolí y 6 galletas dulces (tipo animalitos o marías)",
      "1 tablilla de chocolate oaxaqueño y 2 cucharadas de azúcar o piloncillo",
      "1 raja de canela, 4 clavos, 6 pimientas gordas y 1 pizca de anís",
      "3 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Asa ligeramente los chiles y remójalos en agua caliente 15 minutos.",
      "Fríe en manteca las almendras, pasitas, ajonjolí, galletas y el plátano macho.",
      "Licúa todos los ingredientes fritos y asados junto con los chiles y especias usando caldo caliente hasta lograr una pasta fina.",
      "Cuela y sofríe la pasta en manteca caliente por 20 minutos a fuego bajo, moviendo constantemente.",
      "Agrega el chocolate, el toque dulce de azúcar o piloncillo, sal y caldo hasta obtener una salsa brillante. Sirve sobre el pollo con arroz rojo."
    ]
  },
  {
    id: "relleno-de-puerco",
    nombre: "Relleno de Puerco",
    regionId: "istmo",
    categoria: "Horno Comiscal",
    imagen: "assets/img/relleno-de-puerco.jpg",
    descripcion:
      "Cerdo horneado lentamente en comiscal, marinado en un adobo concentrado de ajo, vinagre, chiles y especias, acompañado de frutas dulces y verduras horneadas en su propio jugo.",
    tiempo: "3 h",
    porciones: "10 porciones",
    dificultad: "Media",
    ingredientes: [
      "2 kg de pierna o lomo de cerdo en trozo grande",
      "4 chiles anchos y 4 chiles guajillos desvenados",
      "1 cucharada de pasta de achiote y 1/4 taza de vinagre",
      "1/2 taza de jugo de naranja agria o almíbar de piña",
      "6 dientes de ajo, 1 cucharada de mostaza, clavos, pimienta, tomillo y laurel",
      "2 papas y 2 zanahorias en cubos, 1 taza de piña, 1/2 taza de ciruelas pasas y almendras",
      "2 cucharadas de manteca de cerdo y sal al gusto"
    ],
    pasos: [
      "Licúa los chiles remojados con el achiote, vinagre, jugo de naranja, ajos, mostaza, especias y sal.",
      "Unta la carne de cerdo con este adobo y deja marinar en refrigeración toda la noche.",
      "En una charola profunda coloca la manteca y una cama con las papas, zanahorias, piña, ciruelas pasas y almendras.",
      "Acomoda encima la carne marinada con el resto del adobo y cubre herméticamente con papel aluminio.",
      "Hornea a 180 °C durante 2 horas a 2 horas 30 minutos hasta que la carne esté sumamente suave. Sirve rebanado con las frutas y su jugo."
    ]
  }
];
