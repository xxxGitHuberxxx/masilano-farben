// v7.8 Spanish path step texts: vangogh life path.
// Faithful translation of the existing DE/EN. No new facts.
// Letter quotes are translations of the German self-translations
// (except letter 569 / blvdclichy: from Vincent’s own English).
// Citations keep letter numbers, recipients, places and dates.
(function () {
  var P = window.ES = window.ES || {};
  var pt = P.pathTexts = P.pathTexts || {};
  var add = {
  "minersnow": {
    "text": [
      "En el invierno de 1880 Vincent dibuja a los mineros de Cuesmes que, al amanecer, cruzan la nieve hacia la mina. Conoce de cerca la vida en el Borinage: casas estrechas, ropa mojada, turnos duros bajo tierra.",
      "La familia no entiende por qué se queda allí. Al padre le habría gustado una vida ordenada cerca de Etten. Vincent se aparta – y en estas hojas busca ya lo que más tarde lo definirá como pintor: personas en el trabajo, sin embellecerlas."
    ],
    "fact": "La hoja nace en un tiempo en el que Vincent apenas cuenta todavía como pintor. Muchos trabajos tempranos del Borinage son dibujos, a menudo en lápices oscuros sobre papel sencillo.",
    "quote": {
      "text": "Lo que la muda es para los pájaros, el tiempo en que cambian el plumaje, eso es para nosotros, los seres humanos, la desgracia, el tiempo duro. Uno puede quedarse atascado en esa muda, pero también puede salir de ella como renovado.",
      "cite": "Carta 155, Cuesmes, hacia el 22.–24 de junio de 1880, a Theo"
    }
  },
  "burden": {
    "text": [
      "Las portadoras de la carga – mujeres que arrastran sacos pesados – pertenecen a las primeras grandes hojas de figuras de Vincent. En el Borinage ha visto cómo las mujeres, junto al trabajo de la mina, sostenían la vida de los poblados.",
      "En septiembre de 1880 toma la decisión que marcará el resto de su vida: quiere dibujar, en serio y cada día. Theo debe sostenerlo en ello. Del predicador fracasado nace un principiante que se enseña el oficio a sí mismo."
    ],
    "fact": "El motivo de las portadoras encorvadas permanece largo tiempo fiel a Vincent. Años después lo retoma en Francia, entonces en color.",
    "quote": {
      "text": "Como sea: me levantaré de nuevo, volveré a tomar el lápiz que dejé en mi gran desánimo, y volveré a dibujar – y a partir de entonces, me parece, todo ha cambiado para mí, y ahora estoy en camino.",
      "cite": "Carta 158, Cuesmes, 24 de septiembre de 1880, a Theo"
    }
  },
  "marsh": {
    "text": [
      "Justo después de llegar a Etten, Vincent dibuja el paisaje que tiene a la puerta: zanjas, praderas, un pantano con nenúfares. La hoja es todavía modestísima – pero muestra con qué seriedad toma la observación.",
      "Theo sigue enviando dinero y consejos. En las cartas, los hermanos ya hablan como de un proyecto común: Vincent debe hacerse pintor, Theo le cubre la espalda."
    ],
    "fact": "La acuarela pertenece hoy a la National Gallery of Canada en Ottawa. Es una de las pocas hojas en color del año 1881."
  },
  "sickle": {
    "text": [
      "En los campos alrededor de Etten, Vincent dibuja campesinos en el trabajo. Este muchacho con la hoz se arrodilla en la hierba – una escena sencilla, observada con precisión, todavía sin el resplandor que más tarde será tan conocido.",
      "Estudia los cuerpos, la postura, los zapatos pesados. La vida campesina se convierte en su primer gran tema, mucho antes de que nazcan Los comedores de patatas."
    ],
    "fact": "La hoja se conserva en el Kröller-Müller Museum de Otterlo, que guarda una de las colecciones de Van Gogh más ricas del mundo."
  },
  "sower81": {
    "text": [
      "Vincent toma el sembrador de Jean-François Millet, a quien admira. Millet había pintado el trabajo del campo con dignidad y seriedad. Vincent dibuja el sembrador a partir de él – como ejercicio y como profesión de fe: quiere ser un pintor de la gente sencilla.",
      "El sembrador sigue siendo un motivo conductor. Años después, en Arles, lo pinta de nuevo, entonces en oro y violeta. Aquí en Etten es todavía un hombre en zuecos que lanza la semilla."
    ],
    "fact": "Vincent no conoció nunca a Millet en persona, pero estudia una y otra vez sus estampas y reproducciones. Más tarde retoma el sembrador docenas de veces."
  },
  "ettenchurch": {
    "text": [
      "La casa parroquial y la iglesia de Etten: el pueblo donde viven los padres, y el oficio del padre, al que Vincent aspiró él mismo un día. Ya había dibujado la casa parroquial en abril de 1876, durante una visita, con calma y objetividad, años antes de la disputa con su padre.",
      "En la casa misma el ánimo se hace más pesado. Kee vive a ratos con la familia, y los sentimientos de Vincent chocan contra un muro."
    ],
    "fact": "El dibujo pertenece al Van Gogh Museum de Ámsterdam. Se ve la casa parroquial a la izquierda y el campanario a la derecha – la casa paterna de Vincent desde 1875."
  },
  "schevwoman": {
    "text": [
      "Ya en Etten, Vincent dibuja a una mujer con el traje de Scheveningen, el pueblo de pescadores cerca de La Haya. Quizá la vio en una excursión, quizá la dibujó a partir de un modelo.",
      "En el verano de 1881 se enamora de Kee y se lo confiesa: es como si ella fuera su prójimo y él el suyo. En noviembre se lo cuenta a Theo. Resume la negativa de Kee en tres palabras neerlandesas: «nooit neen nimmer» – nunca, no, jamás."
    ],
    "fact": "Kee Vos-Stricker era hija de un tío de Vincent, pastor en Ámsterdam, y ya viuda. No quiso la pretensión, y la familia se puso de su parte.",
    "quote": {
      "text": "Pero cuando se lo dije, me respondió que su pasado y su futuro seguían siendo uno para ella y que, por tanto, nunca podría corresponder a mis sentimientos.",
      "cite": "Carta 179, Etten, 3 de noviembre de 1881, a Theo"
    }
  },
  "beermug": {
    "text": [
      "El bodegón con jarra de cerveza y frutas pertenece a los primeros óleos de Vincent. Anton Mauve, un pintor respetado de la Escuela de La Haya y emparentado con la familia, lo ha animado a pintar con color.",
      "Vincent envía dibujos a Mauve, espera instrucción – y al mismo tiempo se hunde cada vez más en la disputa con el padre. En Navidad de 1881 se produce la ruptura. Pocos días después Vincent está en La Haya."
    ],
    "fact": "Anton Mauve estaba casado con Jet Carbentus, prima de la madre de Vincent. A través de este parentesco, Vincent encuentra el camino hacia la escena artística de La Haya.",
    "quote": {
      "text": "Quiero de verdad a Pa y a Moe, pero es una clase de afecto muy distinta de la que siento por ti o por Mauve. Pa no puede vivir y sentir conmigo, y yo no puedo encajar en el sistema de Pa y Moe.",
      "cite": "Carta 193, Etten, hacia el 23 de diciembre de 1881, a Theo"
    }
  },
  "carpyard": {
    "text": [
      "Desde la ventana de su estudio en la Schenkweg, Vincent mira a un patio interior: madera, cuerdas de la ropa, tejados pequeños, la vida cotidiana de los vecinos. Dibuja esta vista en la primavera de 1882, con precisión y mucha paciencia.",
      "El estudio es para él más que una habitación. Es la prueba de que ahora vive de verdad como pintor – aunque el dinero escasee y Mauve se retire."
    ],
    "fact": "El estudio estaba en la Schenkweg, entonces en el borde de La Haya. Hoy la zona está edificada; la vista desde la ventana solo se ve ya en las hojas de Vincent.",
    "quote": {
      "text": "A finales de enero, creo que unos catorce días después de mi llegada aquí, Mauve cambió de pronto por completo en su humor hacia mí – tan poco amistoso como antes había sido amistoso.",
      "cite": "Carta 219, Den Haag, hacia el 21 de abril de 1882, a Theo"
    }
  },
  "nursery": {
    "text": [
      "Justo al lado está la vivería de Pierre van de Putte: cuadros de cultivo, caminos, árboles desnudos, en invierno a menudo con nieve. Vincent la dibuja varias veces. Entre las casas grises de La Haya encuentra aquí ya un poco de color y de orden.",
      "El dibujo está hoy en el Rijksmuseum. Muestra con qué cuidado practica este año el oficio: la perspectiva, las superficies, el tiempo sobre la ciudad."
    ],
    "fact": "La vivería estaba justo en la Schenkweg, o sea ante la puerta de Vincent. No tenía que ir lejos para encontrar un motivo."
  },
  "factory": {
    "text": [
      "La Haya no es solo una elegante pequeña ciudad de residencia. Vincent dibuja también la industria: cobertizos, calderas, humo, árboles desnudos. La fábrica le parece tan digna de ser pintada como una iglesia o un camino de dunas.",
      "Busca, como escribe a Theo, aprehender la vida «en profundidad» – no solo lo bello que se espera en los salones."
    ],
    "fact": "El dibujo pertenece a la Staatliche Kunsthalle Karlsruhe. Muestra que ya en La Haya Vincent no rehuye lo moderno y lo incómodo."
  },
  "stormbeach": {
    "text": [
      "En agosto de 1882 Vincent planta el caballete en el viento de Scheveningen. El mar está alto, el cielo es pesado, pequeñas figuras se inclinan contra la tormenta. En la pintura húmeda entra arena verdadera de la playa – sigue todavía hoy en el cuadro.",
      "Es uno de sus primeros cuadros verdaderos al aire libre. Después de los dibujos oscuros del comienzo, se ve ya aquí al pintor que quiere llevar el tiempo mismo al color."
    ],
    "fact": "En el Van Gogh Museum se puede reconocer todavía la arena en la pintura. Vincent pintó el cuadro de verdad en la playa, no solo en el estudio a partir de apuntes."
  },
  "calmbeach": {
    "text": [
      "La misma playa la pinta también en calma: dos barcas, agua quieta, una amplia superficie pardo-gris. Para él, en este verano, Scheveningen es un estudio al aire libre.",
      "Entre los viajes a la costa sigue trabajando en la ciudad – y su vida privada cambia en profundidad precisamente en estos meses, como verás en la próxima estación."
    ],
    "fact": "«En calma» y «En tormenta» van juntas: Vincent practica captar el mismo motivo bajo distintos tiempos."
  },
  "bleach": {
    "text": [
      "En los prados detrás de las dunas se blanquea la ropa: largas tiras de tela, mujeres en el trabajo, el horizonte llano de Scheveningen. Vincent pinta la escena en tonos apagados, terrosos.",
      "La Escuela de La Haya amaba esos paisajes grises y callados. Vincent aprende de ella – y más tarde, en Francia, va mucho más allá."
    ],
    "fact": "El blanqueo de la ropa en prados abiertos era una vista cotidiana en la costa neerlandesa. Vincent no pinta un idilio, sino un paisaje de trabajo."
  },
  "nets": {
    "text": [
      "En las dunas se sientan mujeres a remendar redes. Es el mundo de las familias de pescadores de Scheveningen, con el traje y el trabajo rudo junto al mar.",
      "Vincent pasa en este año muchas horas entre esta gente. Quiere entender su postura, sus manos, su paisaje – igual que en el Borinage entendió a los mineros."
    ],
    "fact": "Las remendadoras de redes son un motivo típico de la Escuela de La Haya. Con este cuadro, Vincent se sitúa en una tradición neerlandesa que pronto abandonará."
  },
  "willow": {
    "text": [
      "Un sauce cabecero torcido por el viento se alza junto a un camino, el cielo es amplio, la tierra llana. Vincent pinta el árbol como una figura – encorvado, tenaz, plantado contra el tiempo.",
      "Los árboles se convierten a menudo, en él, en seres. Más tarde, en Saint-Rémy, pinta olivos y cipreses con la misma intensidad."
    ],
    "fact": "La acuarela pertenece al Van Gogh Museum. Los sauces cabeceros marcan hasta hoy el paisaje neerlandés de ríos y zanjas."
  },
  "dunes": {
    "text": [
      "Las dunas detrás de Scheveningen: hierba, arena, un cielo amplio. Vincent sale cuando el tiempo lo permite, y trae apuntes de vuelta al estudio.",
      "En estos paisajes se nota cómo se aleja del puro dibujar. El color se hace más valiente, las pinceladas más sueltas."
    ],
    "fact": "Scheveningen quedaba entonces claramente ante las puertas de la ciudad. Hoy el lugar ha crecido unido a La Haya."
  },
  "girlwood": {
    "text": [
      "En el bosque cerca de La Haya, Vincent pinta a una muchacha de ropa clara entre troncos y un suelo otoñal. De pronto hay mucho color: rojo óxido, oro, verde profundo.",
      "Después de las playas grises, este cuadro se siente como un respiro. Vincent descubre que no solo puede pintar miseria y trabajo, sino también luz en el sotobosque."
    ],
    "fact": "El cuadro nació en 1882. Pertenece a los trabajos más coloridos de la época de La Haya y por eso es especialmente bello de colorear."
  },
  "forestedge": {
    "text": [
      "Un camino lleva al bosque, los troncos se alzan como columnas, el cielo destella entre las copas. Vincent pinta el borde del bosque con calma, casi solemnemente.",
      "En La Haya, en estos meses, aprende a componer los paisajes como un todo – no solo a colocar figuras sueltas sobre una hoja."
    ],
    "fact": "El cuadro se conserva en el Kröller-Müller Museum de Otterlo. El borde del bosque es un motivo que Vincent retoma más tarde en Nuenen y en Francia."
  },
  "sorrow": {
    "text": [
      "«Sorrow» – Pena – es la hoja más famosa de estos meses. Sien está sentada desnuda, encogida sobre sí misma, la cabeza apoyada en los brazos. Abajo, Vincent ha escrito una frase de Michelet: ¿Cómo es que puede haber en la tierra una mujer sola?",
      "Ha empleado a Sien como modelo durante todo el invierno, ha ayudado a pagar su alquiler, la ha protegido a ella y al niño del hambre y del frío, en la medida en que pudo. La hoja no es una acusación en grandes palabras. Es una mirada precisa y dura."
    ],
    "fact": "Vincent dibujó «Sorrow» y la multiplicó como litografía. La palabra del título está en inglés – él mismo la escribió así bajo la figura.",
    "quote": {
      "text": "Este invierno he encontrado a una mujer embarazada, abandonada por el hombre cuyo hijo llevaba en el vientre. Una mujer embarazada que en invierno erraba por la calle – y tenía que ganarse el pan, ya sabes cómo. He tomado a esta mujer como modelo y he trabajado con ella todo el invierno.",
      "cite": "Carta 224, Den Haag, hacia el 7 de mayo de 1882, a Theo"
    }
  },
  "churchpew": {
    "text": [
      "En un banco de iglesia los fieles se sientan apretados, rostros viejos, pañuelos a la cabeza, un niño. Vincent dibuja a la gente que encuentra en los barrios pobres y en las salas de espera de La Haya.",
      "Se siente, como escribe a Theo, en el «corazón del pueblo». Los salones finos de la ciudad no son su mundo."
    ],
    "fact": "La hoja se conserva en el Kröller-Müller Museum. En La Haya, Vincent visitaba a menudo lugares públicos – cocinas de sopa, salas de espera, iglesias – para encontrar modelos."
  },
  "lottery": {
    "text": [
      "Delante de la oficina de la lotería del Estado se agolpa gente que espera un billete. Vincent pinta la escena como imagen de la pobreza y del anhelo de una salida.",
      "Él mismo vive de los giros de Theo. El saberse dependiente lo acompaña a lo largo de todos estos años – y lo hace sensible a las personas que esperan un golpe de suerte."
    ],
    "fact": "La oficina de la lotería del Estado era un motivo conocido de la pintura social. Vincent representa a los que esperan como grupo, no como «tipos» sueltos para reírse de ellos."
  },
  "bulbfields": {
    "text": [
      "De pronto Holanda resplandece: cuadros de tulipanes y jacintos en bandas rectas, rosa, amarillo, azul, blanco, ante casas bajas bajo un cielo amplio. Vincent pinta los campos de los cultivadores de flores – uno de los cuadros más coloridos de sus años neerlandeses.",
      "El cuadro nace en 1883, hacia el final de la época de La Haya. Se ve ya al pintor que más tarde, en Provenza, liberará el color. Aquí sigue atado a los cuadros de cultivo, pero está ahí."
    ],
    "fact": "El cuadro cuelga en la National Gallery of Art de Washington. Pertenece a los pocos cuadros tempranos de Vincent que tienen ya una coloración tan clara y alegre."
  },
  "cows": {
    "text": [
      "Vacas en un prado, un amplio cielo de atardecer, el verde profundo de los pastos neerlandeses. Vincent pinta con calma y de forma terrosa, todavía muy cerca de la Escuela de La Haya.",
      "La convivencia con Sien se hace más difícil. Falta de dinero, enfermedad, el rechazo de la familia: la esperanza de una vida común estable se desvanece."
    ],
    "fact": "El cuadro nació en 1883, en el último año de La Haya. El paisaje parece pacífico – la vida cotidiana de Vincent a menudo no lo era entonces."
  },
  "wheelbarrow": {
    "text": [
      "Una carretilla está en una tierra húmeda y verde, bajo un cielo claro. Un motivo sencillo, pintado con cuidado – típico de la mirada de Vincent en esta época: no necesita un palacio, necesita una herramienta en la hierba.",
      "La acuarela está hoy en Cleveland. Muestra cuán segura se ha vuelto ya su mano en los paisajes."
    ],
    "fact": "El Cleveland Museum of Art conserva esta hoja. En La Haya Vincent pintó muchísimas acuarelas, a menudo de prisa y ante el motivo."
  },
  "farmhouses": {
    "text": [
      "Casas de labranza bajo árboles amarillentos, una zanja, agua quieta: una imagen del borde de la ciudad, ya casi de camino al campo. En 1883 crece en Vincent el deseo de dejar La Haya.",
      "En septiembre se separa de Sien y viaja a Drenthe, al norte. La separación le resulta dura, pero ya no ve otro camino que seguir trabajando solo."
    ],
    "fact": "El cuadro nació en el verano de 1883, poco antes de que Vincent deje La Haya. Los árboles dorados parecen ya una despedida del oeste de los Países Bajos."
  },
  "peatfarm": {
    "text": [
      "Un corral bajo, delante los típicos montones de turba cortada. Vincent pinta lo que mantiene viva la comarca: la turba que se corta y se seca como combustible.",
      "Ha llegado a Hoogeveen el 11 de septiembre y pronto viaja más adentro del país, en barcaza por los canales de la turba."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Los montones de turba ante las granjas eran en el Drenthe una vista cotidiana y característica.",
    "quote": {
      "text": "Aquí es por completo lo que encuentro bello. Es decir: aquí hay paz.",
      "cite": "Carta 393, Nieuw-Amsterdam, hacia el 7 de octubre de 1883, a Theo"
    }
  },
  "moorwomen": {
    "text": [
      "Dos mujeres trabajan en el páramo, encorvadas, bajo un cielo pesado. En el Drenthe, Vincent encuentra de nuevo el tema que lo acompaña desde el Borinage: personas que cavan la tierra.",
      "Los colores siguen siendo oscuros, la actitud honesta. No quiere pintar un bonito recuerdo del brezal."
    ],
    "fact": "También este cuadro está en el Van Gogh Museum. Las espaldas encorvadas de las mujeres recuerdan a las portadoras de la carga de 1881."
  },
  "cottages83": {
    "text": [
      "Cabañas bajas bajo un cielo de atardecer, el techo de junco casi tan oscuro como la tierra. Vincent pinta las chozas en las que viven los trabajadores de la turba.",
      "La soledad roe. Se pregunta si Sien podría seguirlo, y suelta de nuevo el pensamiento. La vida en pareja, tal como era en La Haya, ya no le parece posible aquí."
    ],
    "fact": "«Cabañas» nació en 1883 en el Drenthe y pertenece al Van Gogh Museum. La línea baja del horizonte deja que el cielo ocupe casi la mitad del cuadro."
  },
  "drawbridge": {
    "text": [
      "El puente levadizo de Nieuw-Amsterdam, en noviembre, con nieve y árboles desnudos. Un hombre camina por el sendero, el cielo es claro, el mundo está en calma.",
      "Poco después Vincent deja el Drenthe. El próximo hogar es la casa parroquial de Nuenen – y la fase de trabajo más intensa de sus años neerlandeses."
    ],
    "fact": "La acuarela pertenece al Groninger Museum. Nieuw-Amsterdam era un lugar joven en las colonias de la turba, con canales y puentes levadizos en lugar de viejas callejuelas de ciudad."
  },
  "parsonage": {
    "text": [
      "En la primavera de 1884 Vincent pinta el jardín de la casa parroquial: caminos, cuadros de cultivo, una mujer, al fondo la torre. Es el terreno en el que ahora vive y trabaja.",
      "El jardín se convierte en estos dos años en un motivo recurrente – en primavera, en la nieve, con y sin figuras. Es a la vez el recinto de los padres y el propio campo de observación de Vincent."
    ],
    "fact": "El cuadro pertenece al Groninger Museum. En marzo de 2020 fue robado durante un préstamo en el Museum Singer Laren y desde entonces está desaparecido. La fotografía de aquí data de la época anterior."
  },
  "oldtower": {
    "text": [
      "La vieja torre de Nuenen se alza en el crepúsculo en el campo, una figura solitaria pasa, sobre el horizonte cuelga la luna. Vincent pinta la torre varias veces – como silueta, como signo del pueblo, como algo que permanece mientras las personas pasan.",
      "Más tarde, después de la muerte del padre, el cementerio junto a esta torre tomará aún otro sentido para él."
    ],
    "fact": "La torre medieval de Nuenen fue derribada en 1885. Los cuadros de Vincent están entre los últimos testimonios de cómo se alzaba en el paisaje."
  },
  "millgennep": {
    "text": [
      "En los cursos de agua alrededor de Nuenen se alzan molinos antiguos. Vincent pinta el molino de agua de Gennep con sus ruedas, el agua y el cielo amplio – uno de los trozos de tierra más vivos de estos años.",
      "Va a pie a las aldeas de los alrededores, a menudo con mal tiempo, y vuelve al estudio con estudios."
    ],
    "fact": "El cuadro pertenece a la Colección Carmen Thyssen-Bornemisza. Gennep queda cerca de Nuenen, en uno de los muchos arroyos de la región."
  },
  "millkollen": {
    "text": [
      "El molino de agua de Kollen (Collse watermolen) lo pinta en tonos más vigorosos y cálidos: la madera oscura, el verde de los árboles, el agua bajo la rueda.",
      "Junto a los paisajes, Vincent se sienta horas enteras con los tejedores del pueblo. Los molinos y los telares de Nuenen son para él el mismo mundo: oficio, paciencia, la vida a partir del material."
    ],
    "fact": "El Collse watermolen se alza hasta hoy cerca de Eindhoven y es un motivo conocido de Van Gogh. El cuadro lo conserva el Noordbrabants Museum."
  },
  "poplars": {
    "text": [
      "En octubre de 1884 Vincent pinta una alameda de chopos en oro y verde otoñales. Al final del camino se alza una construcción pequeña, una figura camina en la sombra. Es uno de los más bellos cuadros de color de la época de Nuenen.",
      "Se ve cuán lejos ha llegado desde los dibujos grises de 1880 – y al mismo tiempo se nota que aún falta la gran claridad de Francia. El oro sigue sentado en la tierra, no en el sol."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Vincent amaba las alamedas: dan a un paisaje dirección, profundidad y un ritmo callado."
  },
  "villagenight": {
    "text": [
      "Un pueblo campesino al atardecer, poco más que tejados oscuros bajo un cielo pardo-amarillo. En Nuenen Vincent busca a menudo el crepúsculo, la luz de la lámpara, la hora en que termina el trabajo.",
      "Este ánimo conduce derecho a Los comedores de patatas: una vida que se reúne en torno a la mesa y a la lámpara cuando afuera se ha hecho de noche."
    ],
    "fact": "El cuadro cuelga en el Rijksmuseum de Ámsterdam. Es pequeño y muy oscuro – al colorearlo vale la pena la paciencia, entonces el pueblo aparece de la noche."
  },
  "shepherd": {
    "text": [
      "Un pastor lleva su rebaño por el campo, el cielo es amplio, las ovejas son una sola masa en movimiento. Vincent pinta la vida campesina de Nuenen en todas sus formas: no solo tejedores y cavadores, también pastores y rebaños.",
      "El formato largo y estrecho subraya la amplitud de la llanura brabanzona."
    ],
    "fact": "El cuadro pertenece al Museo Soumaya de la Ciudad de México. El pastor con el rebaño es un motivo que Vincent ha practicado una y otra vez también en dibujos."
  },
  "potatplant": {
    "text": [
      "Campesinos plantan patatas: un hombre, una mujer, un buey, el largo surco. El tema «patata» ocupa a Vincent todo el año – desde la siembra de los tubérculos hasta la comida en el plato.",
      "Quiere mostrar de dónde viene la comida que más tarde reúne en la mesa de Los comedores de patatas."
    ],
    "fact": "Las patatas eran el alimento básico de la población campesina brabanzona. Vincent pinta todo el ciclo: plantar, cosechar, pelar, comer."
  },
  "stillclogs": {
    "text": [
      "Cuando el tiempo lo retiene dentro, Vincent pinta bodegones: jarras, botellas, zuecos. Cosas sencillas de la casa, en colores terrosos, puestas firmes y pesadas sobre la mesa.",
      "Estos ejercicios entrenan su ojo para los valores tonales – exactamente lo que necesita para un gran interior con figuras."
    ],
    "fact": "Los zuecos pertenecen casi siempre a los cuadros campesinos de Vincent. Son lo contrario de la elegancia de salón, y eso es exactamente lo que quiere."
  },
  "honesty": {
    "text": [
      "En un jarrón hay hojas de plata secas, llamadas en alemán Judaspfennig: discos redondos, de color nácar. Entre ellas, follaje en rojo y verde. Un cuadro callado, extrañamente precioso, en un año por lo demás tan terroso.",
      "Vincent muestra aquí que también puede pintar cosas delicadas y claras – no solo turba y lámpara."
    ],
    "fact": "La hierba de la plata (Lunaria) se conserva seca todo el invierno. El cuadro pertenece al Van Gogh Museum."
  },
  "weaverwin": {
    "text": [
      "Un tejedor está sentado al telar, concentrado, en una habitación oscura. Por la ventana abierta se ven campos y la torre de Nuenen. Dentro el trabajo, fuera el pueblo – en un solo cuadro.",
      "En 1884 Vincent pintó docenas de estudios de tejedores. Los telares son para él máquinas grandes, casi animales, que envuelven a la persona. Respeta la paciencia de este oficio."
    ],
    "fact": "El cuadro cuelga en la Neue Pinakothek de Múnich. La torre en la ventana ancla la escena firmemente en Nuenen."
  },
  "wintergarden": {
    "text": [
      "El jardín parroquial en invierno, como un gran dibujo a pluma de caña: un árbol nudoso, ramas desnudas, la torre a lo lejos, caminos bajo un cielo plomizo. Vincent dibuja el jardín como si el árbol fuera un ser con venas y articulaciones.",
      "Es el invierno de 1884/85, el invierno de los muchos estudios de cabezas y manos que más tarde entran en Los comedores de patatas. La casa de los padres está junto a este jardín."
    ],
    "fact": "El dibujo pertenece al Museo de Bellas Artes de Budapest. Vincent también pintó al óleo el jardín parroquial invernal; esta hoja muestra con particular claridad cómo construye los árboles «desde dentro»."
  },
  "congreg": {
    "text": [
      "La gente sale de la iglesia reformada de Nuenen, pequeñas figuras ante el edificio, árboles desnudos alrededor. Vincent había empezado el cuadro en 1884 y sigue trabajando en él en 1885, después de la muerte del padre.",
      "Theodorus van Gogh muere de forma inesperada el 26 de marzo de 1885. Vincent queda conmovido, también después de todas las disputas. La iglesia en la que el padre quiso predicar y predicó se convierte, en estas semanas, en una imagen de recuerdo."
    ],
    "fact": "El cuadro terminado pertenece al Van Gogh Museum. Después de la muerte del padre, Vincent reelaboró figuras y ánimo. No es un retrato del padre, pero sí una imagen de su pueblo y de su oficio.",
    "quote": {
      "text": "Sigo muy bajo la impresión de lo que acaba de ocurrir.",
      "cite": "Carta 490, Nuenen, 6 de abril de 1885, a Theo"
    }
  },
  "potato": {
    "text": [
      "Los comedores de patatas son la meta de todo este primer tramo del camino. Cinco personas se sientan bajo una lámpara en torno a un plato, los rostros son toscos, las manos pesadas, el color es el de la tierra y de las cáscaras de patata.",
      "Vincent ha estudiado todo el invierno las cabezas y las manos de los campesinos de Nuenen. No quiere un bello idilio familiar. Quiere que se vea quiénes son estas personas – y con qué han ganado su comida.",
      "Aquí terminan los años neerlandeses. Ante Vincent quedan Amberes, París, Arles, Saint-Rémy y Auvers. El color se hará más claro. Pero la actitud que aquí comienza no la suelta nunca del todo."
    ],
    "fact": "A principios de mayo de 1885 Vincent envía el cuadro a Theo a París. Sigue siendo su cuadro de figuras más importante de los años neerlandeses – y el comienzo de todo lo que viene después.",
    "quote": {
      "text": "He trabajado de forma muy deliberada hacia esto: que se tenga la idea de que esta gente que come sus patatas junto a su lamparita ha removido ella misma la tierra con las mismas manos que meten en el plato – y que se trata, pues, de trabajo manual y de que se han ganado la comida de forma tan honrada.",
      "cite": "Carta 497, Nuenen, 30 de abril de 1885, a Theo"
    }
  },
  "snowyards": {
    "text": [
      "Desde la ventana de su habitación Vincent ve patios interiores en la nieve: tejados torcidos, árboles desnudos, un camino estrecho entre las casas. Es uno de los primeros cuadros de Amberes, pintado en diciembre de 1885.",
      "La ciudad es todavía oscura como Nuenen, pero ya no es el pueblo. Detrás de estos muros están el puerto, los museos y la esperanza de trabajar como pintor entre gente que compra cuadros."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Vincent menciona expresamente el estudio desde la ventana en una carta a Theo – uno de los pocos motivos de Amberes que se pueden asignar con tanta claridad.",
    "quote": {
      "text": "La semana pasada he pintado aún tres estudios, uno con traseras de casas viejas – vistas desde mi ventana – y dos en el parque.",
      "cite": "Carta 546, Antwerpen, hacia el 6 de diciembre de 1885, a Theo"
    }
  },
  "antoldman": {
    "text": [
      "En Amberes Vincent busca modelos, a menudo personas mayores, que apenas puede costearse. Este hombre barbudo está sentado de perfil, la luz cae dura sobre la frente y la nariz.",
      "Quiere reunir cabezas, no un idilio campesino. La ciudad le da otros rostros que Nuenen, y los pinta de prisa, con los mismos tonos terrosos que ha traído de Brabante."
    ],
    "fact": "El retrato nació en diciembre de 1885 y pertenece al Van Gogh Museum. Vincent escribe a Theo que vuelve a pintar cabezas – también cuando no puede pagar el modelo."
  },
  "antwoman": {
    "text": [
      "El cabello suelto, la mirada directa: en Amberes Vincent pinta a mujeres del barrio del puerto en el que vive. No son retratos embellecidos, sino estudios del natural.",
      "En la misma habitación cuelgan en la pared estampas japonesas. Los colores extraños y las formas planas lo ocupan ya aquí, mucho antes de que en París pinte cuadros enteros a partir de Hiroshige y Eisen."
    ],
    "fact": "El pequeño cuadro pertenece al Van Gogh Museum. Vincent compra las xilografías en color en el barrio del puerto – a bajo precio, y en París le siguen siendo una estrella guía.",
    "quote": {
      "text": "Mi taller es bastante tolerable, sobre todo porque he clavado en las paredes un montón de estampas japonesas, que me divierten mucho. Ya las conoces: esas figuritas de mujeres en jardines o en la playa, jinetes, flores, ramas de espino nudosas.",
      "cite": "Carta 545, Antwerpen, 28 de noviembre de 1885, a Theo"
    }
  },
  "midwife": {
    "text": [
      "La anciana lleva una cofia blanca, el rostro es ancho y firme. En Amberes se la llama más tarde la partera – no se sabe con certeza si el nombre es exacto.",
      "Vincent permanece junto a las cabezas de la gente sencilla. También en la ciudad no busca retratadas elegantes, sino rostros que muestran trabajo y edad."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nació en diciembre de 1885. La cofia recuerda todavía los estudios campesinos de Nuenen, pero el pincel es ya un poco más libre."
  },
  "redribbon": {
    "text": [
      "Una cinta roja en el cabello oscuro, un cuello claro, la cabeza en tres cuartos de perfil: aquí el color es ya un poco más osado que en las cabezas campesinas brabanzonas.",
      "En los museos Vincent ha visto a Rubens y habla en las cartas de carmín, cobalto y verde esmeralda. La paleta se aclara poco a poco, aún antes de que París lo asuma del todo."
    ],
    "fact": "El retrato está en una colección particular. La cinta roja es un signo pequeño pero claro: Vincent empieza a poner el color puro como acento."
  },
  "womanblue": {
    "text": [
      "Una joven de vestido azul, la mirada se va hacia un lado. En estas semanas Vincent pinta, en la medida en que el dinero lo permite, un retrato tras otro.",
      "Al mismo tiempo piensa ya en París. El propio Theo ha propuesto que Vincent podría dibujar en el taller de Cormon. El salto a la gran ciudad se convierte en un plan común de los hermanos."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Pocas semanas después Vincent está sentado, apenas anunciado, en el Louvre y espera a Theo.",
    "quote": {
      "text": "Me da una alegría enorme que ahora propongas tú mismo también el plan de ir a Cormon.",
      "cite": "Carta 557, Antwerpen, hacia el 2 de febrero de 1886, a Theo"
    }
  },
  "skullcig": {
    "text": [
      "Una calavera anatómica, un cigarrillo encendido entre los dientes: el cuadro más conocido de la academia de Amberes. Es una broma entre estudiantes – y un estudio preciso de los huesos.",
      "Allí Vincent dibuja a partir de vaciados de yeso y esqueletos, a menudo más tiempo del que le gustaría. La hoja muestra que puede torcer el deber académico en algo propio: seco, agudo y un poco descarado."
    ],
    "fact": "El pequeño cuadro pertenece al Van Gogh Museum. Nace en el invierno de 1885/86 en la academia y es uno de los pocos trabajos de Amberes que se reconoce al instante."
  },
  "roofsparis": {
    "text": [
      "Tejados grises y azules bajo un cielo amplio: uno de los primeros cuadros urbanos de París. Vincent ya no mira patios nevados, sino por encima de una metrópoli.",
      "Ha llegado a casa de Theo, casi sin aviso. La carta al hermano es breve y en francés – ahora viven en la misma ciudad y solo tienen que encontrarse."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La vista alta sobre los tejados pertenece a los primeros intentos de aprehender París como ciudad, todavía en un color más bien apagado.",
    "quote": {
      "text": "No te enfades conmigo por haber venido de pronto. He pensado tanto en ello, y creo que de este modo ganamos tiempo. Estaré en el Louvre a partir de mediodía, o antes si quieres.",
      "cite": "Carta 567, París, hacia el 28 de febrero de 1886, a Theo"
    }
  },
  "pontlouvre": {
    "text": [
      "El puente Pont du Carrousel, detrás la larga fachada del Louvre. Justo aquí cita Vincent al hermano el día de su llegada.",
      "Para él París no es solo estudio, sino museo: Delacroix, los antiguos, y pronto los cuadros nuevos que Theo conoce en el comercio del arte. La ciudad yace clara junto al río, el pincel se suelta."
    ],
    "fact": "El cuadro cuelga en la Ny Carlsberg Glyptotek de Copenhague. Une el río, el puente y el Louvre en una sola mirada – el nuevo campo de trabajo de Vincent."
  },
  "luxembourg": {
    "text": [
      "En el Jardin du Luxembourg la gente pasea bajo altos árboles, el camino de grava es claro, las copas ya verdes. Vincent descubre el parque como motivo, ya no solo el campo y el pueblo.",
      "El color permanece al principio todavía contenido, pero el aire es distinto al de Brabante: más luz, más movimiento, más ciudad."
    ],
    "fact": "El cuadro pertenece al Clark Art Institute de Williamstown. El jardín de Luxemburgo era un motivo predilecto de los impresionistas – Vincent se le acerca a su manera."
  },
  "july14": {
    "text": [
      "Banderas, faroles, una tarde de fiesta: Vincent pinta el 14 de julio, la fiesta nacional francesa. El rojo, el azul y el blanco lucen entre los árboles.",
      "Es un motivo parisino de cabo a rabo. El hombre de Zundert no celebra su propia tierra, sino la luz y el gentío de la ciudad en la que ahora vive."
    ],
    "fact": "El cuadro pertenece a la Villa Flora de Winterthur. Es uno de los trabajos parisinos tempranos más coloridos y muestra con qué rapidez se aclara la paleta de Vincent después de la llegada."
  },
  "montquarry": {
    "text": [
      "La colina de Montmartre con la cantera: arriba la ciudad, abajo la tierra abierta. Vincent vive cerca y conoce estos caminos del andar cotidiano.",
      "En 1886 Montmartre no es todavía el puro barrio de diversión. Hay jardines, molinos, laderas – un borde de la ciudad que puede recordarle un pueblo, solo que mucho más cerca del centro."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Vincent pinta la colina varias veces, en distintas estaciones y luces."
  },
  "blutefin": {
    "text": [
      "Los molinos de viento de Montmartre siguen en pie, entre ellos el Moulin Blute-Fin. Vincent los coloca contra el cielo y la ladera, firmes y casi como hitos.",
      "Para él los molinos son el emblema de su nuevo barrio. Aparecen en varios cuadros de estos años, a menudo junto a caminos, vallas y pequeñas figuras."
    ],
    "fact": "El cuadro pertenece al Bridgestone Museum of Art de Tokio. Los molinos de Montmartre desaparecen más tarde casi por completo de la ciudad; Vincent fija uno de ellos, el que podía ver cada día."
  },
  "guinguette": {
    "text": [
      "La Guinguette es un merendero en Montmartre: mesas bajo el follaje, unos cuantos huéspedes, faroles en los palos. Se está al aire libre, ya no en la oscura estancia campesina.",
      "Vincent empieza a pintar el placer parisino – todavía sin las noches chillonas que vendrán más tarde en Arles, pero ya con luz, aire y compañía."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París. Una guinguette era un local sencillo de excursión en el borde de la ciudad, con vino, música y mesas en el verdor."
  },
  "montgardens": {
    "text": [
      "Huertos y molinos en la Butte Montmartre, una vista amplia, muchos campos pequeños. Vincent pinta la ciudad desde el lado en el que todavía crece y se cultiva.",
      "En 1887 el color es ya más claro, las pinceladas más cortas. Se siente que ha trabajado fuera a lo largo del verano – no solo desde la ventana."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Muestra Montmartre como una colina con huertos, no como una vista de postal de las plazas más tarde famosas."
  },
  "montbehind": {
    "text": [
      "Detrás del Moulin de la Galette hay jardines, vallas, un camino que baja la ladera. Vincent no busca el salón de baile, sino la parte de atrás del barrio.",
      "Justo esos bordes le interesan: donde la ciudad termina y aún hay sitio para la verdura, la madera y el viento. La luz es ya impresionistamente clara."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El Moulin de la Galette era famoso por sus bailes; Vincent prefiere pintar el terreno de detrás."
  },
  "impasse": {
    "text": [
      "La Impasse des Deux Frères en invierno: nieve, un molino, pocos transeúntes. Una callejuela callada en Montmartre, muy cerca de la vivienda.",
      "Entre los cuadros veraniegos de color, Vincent permanece también en estas vistas escuetas. París no tiene para él solo bulevares, sino también caminos estrechos y luz fría."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La callejuela estaba en Montmartre, no lejos de la Rue Lepic, donde vivían los hermanos."
  },
  "blvdclichy": {
    "text": [
      "El bulevar de Clichy a primera luz, fachadas amarillas, árboles desnudos, un poco de tráfico. Vincent pinta la gran calle al pie de Montmartre que baja hacia la ciudad.",
      "En París ve ahora a los impresionistas con sus propios ojos. No pertenece a su círculo, pero admira ciertos cuadros – y él mismo busca un color más claro y más vivo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El bulevar de Clichy quedaba debajo de la vivienda de la Rue Lepic y era uno de los ejes animados del barrio.",
    "quote": {
      "text": "En Amberes ni siquiera sabía lo que eran los impresionistas; ahora los he visto y, aunque no soy del club, he admirado mucho ciertos cuadros impresionistas – de Gas, figura desnuda – Claude Monet, paisaje.",
      "cite": "Carta 569, París, septiembre u octubre de 1886, a Horace Mann Livens"
    }
  },
  "theoview": {
    "text": [
      "Desde la vivienda del número 54 de la Rue Lepic la vista cae sobre tejados, chimeneas y un cielo amplio. Vincent y Theo viven juntos en este piso.",
      "Como comparten el mismo hogar, de París hay solo unas pocas cartas a Theo. Tanto más valiosos son los cuadros desde la ventana: muestran lo que los hermanos tenían cada día ante los ojos."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La dirección Rue Lepic 54 la nombra el propio Vincent, entre otros lugares en la carta al pintor inglés Livens."
  },
  "plumtree": {
    "text": [
      "El ciruelo en flor según Hiroshige: Vincent toma la composición del maestro japonés y la pone en óleo, con un marco de signos y trazos propios.",
      "Lo que en Amberes empezó como una estampita en la pared se convierte aquí en un cuadro grande y seguro de sí. Aprende del plano liso, del recorte y de la línea clara."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La xilografía de Hiroshige «Jardín de ciruelos en Kameido» fue el modelo; el marco de Vincent no es una copia, sino su aportación."
  },
  "rainbridge": {
    "text": [
      "La gente se apresura sobre un puente arqueado bajo la lluvia, el río es verde, el cielo azul profundo. De nuevo Vincent sigue una hoja de Hiroshige, y de nuevo hace de ella algo propio.",
      "El color es luminoso y casi sin sombra. Tales cuadros le ayudan a dejar atrás la armonía gris de los años neerlandeses."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El modelo es «Chubasco sobre el gran puente» de Hiroshige. Vincent conserva el recorte y aumenta el color."
  },
  "courtesan": {
    "text": [
      "La cortesana según un motivo de Eisen se alza como en un escenario, rodeada de un borde de bambú, grullas y ranas. Vincent pinta el cuadro a partir de una reproducción, no de un modelo.",
      "Japón no es para él un souvenir exótico. En estas hojas busca otra manera de componer: clara, plana, con una línea vigorosa – y se lo lleva a los retratos de los meses siguientes."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Como modelo sirvió una figura de Keisai Eisen, que Vincent conocía probablemente por una revista."
  },
  "segatori": {
    "text": [
      "Agostina Segatori está sentada en su Café du Tambourin, una taza en la mano, detrás de ella sombrillas o abanicos japoneses. Viene de Italia, lleva el local y deja que Vincent exponga allí.",
      "Durante un tiempo el Tambourin es su lugar en la ciudad: mesa, bebida, conversación, cuadros en la pared. La relación sigue siendo complicada, pero el cuadro retiene a la amiga y patrona, no la disputa posterior."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El café estaba en el bulevar de Clichy. Vincent expuso allí trabajos e intercambió cuadros por comida."
  },
  "italwoman": {
    "text": [
      "La misma Agostina, vista de muy otro modo: como italiana de falda de colores, de frente, ante un fondo vigoroso. El cuadro es a la vez un retrato de traje y un experimento de color.",
      "Vincent busca el retrato – no el cortés cuadro de salón, sino una figura que lleva color y carácter. Segatori le da para ello un rostro que conoce."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París. Si Segatori posó de verdad no está acreditado en cada detalle; la identificación se tiene hoy por muy probable."
  },
  "tanguy": {
    "text": [
      "Père Tanguy está sentado con las manos cruzadas ante una pared de xilografías japonesas. Comercia con colores, es paciente con los pintores jóvenes y a menudo acepta un cuadro en lugar de dinero en efectivo.",
      "Para Vincent, Tanguy es más que un comerciante. En este retrato la amistad, Japón y el nuevo colorido claro se funden en una sola frase: así quiere pintar a las personas."
    ],
    "fact": "Vincent retrató a Père Tanguy varias veces. Esta versión con las hojas japonesas al fondo es la más conocida; el cuadro está en una colección particular."
  },
  "absinthe": {
    "text": [
      "Una garrafa, un vaso de ajenjo, un periódico sobre una mesa de mármol ante una ventana. No es un retrato, sino un bodegón callado de café – típico de París, típico de 1887.",
      "Tales mesas las tiene Vincent ante los ojos en el Tambourin y en otros locales. El color es claro, los objetos son sencillos, la composición casi japonesa en su concisión."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El ajenjo era en los cafés de la época una bebida cotidiana; Vincent lo pinta sin moral, como color y forma."
  },
  "theoportrait": {
    "text": [
      "Theo con sombrero de paja, la mirada serena, la barba clara. Durante mucho tiempo se tuvo el cuadro por un autorretrato; hoy el Van Gogh Museum ve en él al hermano.",
      "Theo sostiene la vida de Vincent en París: la vivienda, el dinero, el acceso al comercio del arte. Vincent escribe a la hermana que hay que ser fuerte para aguantar, como Theo, tantos años en esta ciudad."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La identificación como Theo se apoya en la comparación con retratos conocidos del hermano; antes circulaba como autorretrato.",
    "quote": {
      "text": "Por mi parte encuentro que el aspecto de Theo, en el último año, ha ganado al contrario mucha distinción. Hay que ser fuerte para aguantar como él la vida en París tantos años.",
      "cite": "Carta 574, París, finales de octubre de 1887, a Willemien (Wil)"
    }
  },
  "walkseine": {
    "text": [
      "Un camino a orillas del Sena, árboles altos, una figura en la luz. Vincent pinta el paseo, no el París histórico, sino el aire fresco de las afueras.",
      "Los trazos son cortos, las sombras de color. Aquí empieza lo que más tarde querrá elevar aún más en el sur: el color como dibujo, no como relleno añadido después."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Asnières quedaba al Sena, al alcance en tren y a pie; muchos pintores de la época trabajaban allí al aire libre.",
    "quote": {
      "text": "El último año no he pintado casi nada más que flores, para acostumbrarme a otros colores que el gris, a saber rosa, verde tierno o vigoroso, azul claro, violeta, amarillo, naranja, un bello rojo. Y cuando este verano pinté paisaje en Asnières, vi en él más color que antes.",
      "cite": "Carta 574, París, finales de octubre de 1887, a Willemien (Wil)"
    }
  },
  "fishing": {
    "text": [
      "Dos barcas, un pescador de caña, el Pont de Clichy en primavera. Todo es verde, amarillo y azul, el agua tiembla en trazos cortos.",
      "Vincent pinta el ocio junto al río con la misma seriedad con que antes pintaba el trabajo campesino. Le importa la luz sobre el agua y el color nuevo, abierto."
    ],
    "fact": "El cuadro pertenece al Art Institute of Chicago. El Pont de Clichy une Asnières con el lado de la ciudad; Vincent lo pinta varias veces este verano."
  },
  "grandejatte": {
    "text": [
      "El Sena con el Pont de la Grande Jatte: una amplia superficie de agua, un puente, un tiempo claro. Muy cerca, Seurat pintó su famoso cuadro del domingo – Vincent busca el mismo río de otra manera.",
      "No puntea como los neoimpresionistas, sino que tiende el color en bandas movidas. El lugar es moderno, el pincel sigue siendo el suyo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La Île de la Grande Jatte quedaba a la vista desde Asnières y era un destino de excursión predilecto."
  },
  "bridges": {
    "text": [
      "Varios puentes se empujan uno detrás de otro sobre el Sena, debajo un tren o un tranvía, al lado un poco de verdor. Vincent construye con hierro, agua y follaje un solo tejido claro.",
      "Las afueras son industria y recreo a un tiempo. Precisamente esta mezcla le interesa: no el París antiguo, sino el París que se está extendiendo."
    ],
    "fact": "El cuadro pertenece al Museum of Fine Arts de Houston. Los puentes superpuestos de Asnières eran un motivo típico de las afueras moderna."
  },
  "factories": {
    "text": [
      "Chimeneas detrás de un prado, humo en el cielo de verano: las fábricas de Asnières, vistas desde el Quai de Clichy. Vincent no pone la industria al margen, la convierte en el cuadro.",
      "Como ya en La Haya con los talleres, busca el trabajo de la ciudad. Solo que el color es ahora otro: verde, rosa, una bruma clara en lugar de tierra parda."
    ],
    "fact": "El cuadro pertenece al Saint Louis Art Museum. Desde el Quai de Clichy se veía bien la orilla industrial de Asnières; Vincent la pinta como paisaje, no como acusación."
  },
  "sirene": {
    "text": [
      "El Restaurant de la Sirène se alza claro en la calle, con toldo, banderas y un poco de verdor. Un merendero en el que se podía entrar después de pintar o antes del viaje de vuelta.",
      "Vincent pinta la casa de frente y con amabilidad, casi como un bodegón de las afueras. La fachada es blanco-amarilla, el verano recae sobre ella."
    ],
    "fact": "El cuadro pertenece al Ashmolean Museum de Oxford. Hay una segunda versión parecida en París; ambas muestran la misma casa en Asnières."
  },
  "restfront": {
    "text": [
      "Delante de un restaurante en Asnières: mesas al aire libre, una fachada, un poco de sombra. Aún no se está en el salón, sino bajo el cielo.",
      "Tales motivos quedan cerca de Bernard y de los demás que pintan el mismo suburbio. Vincent retiene la parada cotidiana en el camino, sin una gran escena."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Muestra cuánto busca Vincent, en el verano de 1887, la vida fuera – incluso al comer y al sentarse."
  },
  "restint": {
    "text": [
      "En el interior de un restaurante las mesas están listas, manteles de cuadros, flores, una habitación cálida, verde-amarilla. Nadie está sentado, y sin embargo el salón está lleno de color.",
      "Vincent ejercita aquí el interior y el motivo – como preparación para cuadros de habitación posteriores. La superficie ya está puesta con ritmo, casi como una tela."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo. Es un interior parisino, no el dormitorio posterior de Arles; pero ya se siente el amor emparentado por una habitación con motivos."
  },
  "parkcouples": {
    "text": [
      "En el parque Voyer d’Argenson de Asnières, las parejas caminan bajo los árboles, la hierba es verde-amarilla, el camino claro. Un cuadro de domingo sin rigidez.",
      "Vincent observa a las personas en el ocio, como antes observaba a los campesinos en el campo. Solo que la ropa, la luz y el color pertenecen a otro mundo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El parque de Asnières era un lugar predilecto para pasear; Vincent lo pinta en varios recortes."
  },
  "womanwalk": {
    "text": [
      "Una mujer de vestido claro camina por la hierba alta, el verano llega hasta la cadera. La figura es pequeña en el cuadro, el prado es el verdadero acontecimiento.",
      "El color y el movimiento sostienen la escena. Es un cuadro callado, y precisamente por eso uno de los más acogedores de este verano."
    ],
    "fact": "El cuadro está en una colección particular. La mujer permanece sin nombre; lo que importa es el jardín, la luz y el simple andar por el verdor."
  },
  "undergrowth": {
    "text": [
      "Árboles y sotobosque, una densa alfombra de hojas, sombras violetas y verdes. Ninguna vista amplia, solo el interior de un bosquecillo.",
      "Vincent se acerca a las plantas, casi sin horizonte. Tales estudios entrenan el ojo para lo que más tarde, en los jardines del sur, se hará aún más salvaje."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Los cuadros de sotobosque nacen en 1887 en varias versiones; son ejercicios de ritmo y de color complementario."
  },
  "selfdarkhat": {
    "text": [
      "Uno de los primeros autorretratos parisinos: sombrero de fieltro oscuro, levita oscura, un fondo todavía terroso. Vincent ha llegado, pero la paleta antigua le cuelga aún de los hombros.",
      "Comparado con las cabezas posteriores, se ve el camino con particular claridad. Aquí empieza la serie que lo acompaña a lo largo de los años parisinos."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Nace en 1886, poco después de la llegada, y está todavía más cerca de los tonos neerlandeses que de los retratos posteriores, claros."
  },
  "shoes": {
    "text": [
      "Un par de zapatos gastados en el suelo, pesados y callados. Vincent los pinta como un retrato – no como adorno, sino como una cosa que conoce el trabajo y los caminos.",
      "Entre flores y autorretratos, este motivo sigue siendo sorprendentemente sencillo. Recuerda que también en París permanece el pintor de los objetos simples."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Vincent pinta zapatos en París varias veces; este par de 1886 es uno de los más tempranos."
  },
  "hollyhocks": {
    "text": [
      "Malvarrosas en un jarrón, altas y luminosas, casi demasiado grandes para el formato. Vincent ejercita en las flores el color puro – amarillo, rojo, verde contra un fondo más oscuro.",
      "Las flores se marchitan de prisa, así que debe pintar rápido. Exactamente eso quiere: ganar seguridad en el color, sin corregir durante mucho tiempo."
    ],
    "fact": "El cuadro pertenece al Kunsthaus Zürich. Nace en 1886, en la primera serie de flores parisina, con la que Vincent se desprende a sabiendas de la paleta gris."
  },
  "gladioli": {
    "text": [
      "Gladiolos y ásteres en un vaso, altos, blancos y rosa, ante un fondo frío. Otra vez un ejercicio, y otra vez un ramo lleno y festivo.",
      "Theo puede mostrar tales cuadros en el comercio con más facilidad que las escenas campesinas oscuras. Vincent lo sabe – y al mismo tiempo usa las flores como escuela para sí mismo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Los gladiolos y los ásteres chinos son flores típicas de estudio de este verano y otoño en París."
  },
  "fritillaries": {
    "text": [
      "Fritilarias imperiales en un jarrón de cobre, naranja y amarillo ante un fondo azul profundo. Uno de los más bellos bodegones de flores de los años parisinos, claro en el contraste de los colores.",
      "Justamente tales contrastes quiere decir Vincent cuando habla de azul y naranja, de tonos quebrados y de una directez brutal. El bodegón se convierte en laboratorio."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París. Las coronas imperiales (Fritillaria imperialis) eran un motivo llamativo de estudio; el caldero de cobre les devuelve el naranja.",
    "quote": {
      "text": "He hecho una serie de estudios de color pintando simplemente flores, amapolas rojas, acianos azules y nomeolvides, rosas blancas y rosa, crisantemos amarillos – buscando oposiciones de azul con naranja, rojo y verde, amarillo y violeta, buscando LES TONS ROMPUS ET NEUTRES para armonizar extremos brutales.",
      "cite": "Carta 569, París, septiembre u octubre de 1886, a Horace Mann Livens"
    }
  },
  "cornflowers": {
    "text": [
      "Amapolas rojas y acianos azules en un jarrón sencillo: exactamente las flores que Vincent nombra en la carta a Livens. El ramo es denso, el color se acerca al vecino sin miedo.",
      "Quien aún tiene en la cabeza Los comedores de patatas ve aquí el vuelco. El mismo pintor busca ahora el par sonoro de los colores complementarios."
    ],
    "fact": "El cuadro está en una colección particular. Las amapolas y los acianos pertenecen a las flores recurrentes de los bodegones parisinos, claras, campestres y muy coloridas."
  },
  "cabbages": {
    "text": [
      "Repollos rojos y cebollas sobre un paño, azul frío, violeta vigoroso. También la verdura se convierte en un estudio de color, no en una nota de cocina.",
      "Vincent permanece junto a lo que tiene delante en la mesa. La lección es la misma que con las flores: color contra color, firme y claro."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. En los Países Bajos se llamaba «Repollos rojos y cebollas»; el color chillón es puramente parisino."
  },
  "threebooks": {
    "text": [
      "Tres novelas francesas amarillas yacen sobre una mesa, un ramito junto a ellas. Vincent ama a los naturalistas – Zola, Maupassant, los Goncourt – y le gusta poner sus libros en el cuadro.",
      "Recomienda exactamente esta literatura a la hermana. El bodegón es, pues, también un autorretrato del lector que en París no solo pinta, sino que escucha cómo habla el tiempo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Las encuadernaciones amarillas de las novelas contemporáneas eran un motivo predilecto de bodegón; Vincent las pinta varias veces."
  },
  "quinces": {
    "text": [
      "Membrillos, limones, peras y uvas sobre una mesa, todo en amarillo y oro, el fondo casi también amarillo. Un solo campo de color, cálido.",
      "Vincent reduce el bodegón a una familia de tonos. Eso está cerca de lo que en las cartas llama «vivir en el color»: modelar no con gris, sino con colores emparentados."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La disposición casi monocroma en amarillo anticipa ya las superficies de color posteriores, aún más osadas, de Arles."
  },
  "selfstraw": {
    "text": [
      "Sombrero de paja, fondo claro, la mirada firme: uno de los autorretratos parisinos más conocidos. Vincent se muestra como pintor en la luz del verano, ya no como el hombre oscuro del norte.",
      "Como los modelos son caros, se sienta él mismo. La serie de las cabezas se convierte en una crónica de su paleta – y en un ejercicio de encontrar a las personas sin adularlas."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El sombrero de paja lo lleva Vincent en varios retratos del año 1887; la versión más clara pertenece a las más maduras de esta serie."
  },
  "felthat": {
    "text": [
      "Otra vez un sombrero de fieltro, pero esta vez gris y ante un fondo azul-verde, el pincel ya libre y rítmico. El cuadro se conoce por el relato breve; aquí está en la serie de los años parisinos.",
      "En esta época Vincent busca expresamente el retrato. El sombrero, la barba, la mirada penetrante: construye un yo reconocible que sostiene el color nuevo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Es la misma obra que en el relato breve de Van Gogh; los progresos al colorear cuentan en ambos sitios."
  },
  "selforsay": {
    "text": [
      "Ante un fondo turquesa la cabeza se alza libre, la mirada está despierta, los trazos son cortos y de color. Este autorretrato nació en París y hoy cuelga en Chicago.",
      "Aquí la transformación está casi concluida: del pintor de Los comedores de patatas ha surgido alguien que puede afirmarse en el color puro."
    ],
    "fact": "El cuadro cuelga en el Art Institute of Chicago. Pertenece a los autorretratos más claros del año 1887 y muestra el color parisino de Vincent en su punto más alto antes de Arles."
  },
  "selfartist": {
    "text": [
      "Vincent como pintor, la paleta en la mano, el lienzo a su lado, la mirada fija en nosotros. El cuadro nace a principios de 1888, todavía en París, y es un acorde final consciente.",
      "Quiere serle menos carga a Theo, y quiere ir al sur, «donde hay aún más color y aún más sol». Lo que espera alcanzar se lo escribe a la hermana con toda sencillez: pintar un buen retrato. Luego hace las maletas y se va a Arles."
    ],
    "chapterText": [
      "Vincent como pintor, la paleta en la mano, el lienzo a su lado, la mirada fija en nosotros. El cuadro nace a principios de 1888, todavía en París, y es un acorde final consciente.",
      "Quiere serle menos carga a Theo, y quiere ir al sur. Luego hace las maletas y se va a Arles.",
      "En la paleta están los pares de colores complementarios rojo y verde, amarillo y violeta, azul y naranja – justamente los colores con que está pintado el cuadro, como el azul de la blusa junto al rojo anaranjado de la barba."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nació en el invierno de 1887/88, aún antes de la partida a Arles. Es el autorretrato de Vincent como artesano: paleta, pincel, trabajo.",
    "quote": {
      "text": "Si no tuviera a Theo, no me sería posible llegar a mi derecho con el trabajo; pero como lo tengo por amigo, creo que aún avanzaré y podré aguantar. Mi plan es, en cuanto pueda, ir una temporada al sur, donde hay aún más color y aún más sol. Lo que espero alcanzar es pintar un buen retrato.",
      "cite": "Carta 574, París, finales de octubre de 1887, a Willemien (Wil)"
    }
  },
  "snowland": {
    "text": [
      "Vincent llega a Arles el 20 de febrero y encuentra la ciudad y el campo bajo la nieve. Pinta la llanura blanca, al fondo la ciudad, el cielo tan claro como las propias superficies.",
      "Ya en la primera carta a Theo compara estos cuadros de invierno con los de los japoneses. El viaje al sur no empieza, pues, en el calor, sino en un blanco callado y luminoso."
    ],
    "fact": "El cuadro está en una colección particular. Pertenece a los estudios muy primeros de Arles, pintados en febrero de 1888, todavía bajo la nieve.",
    "quote": {
      "text": "Primero debo decirte que en todas partes han caído al menos 60 centímetros de nieve y que sigue nevando. Arles no me parece mayor que Breda o Mons. Y los paisajes bajo la nieve, con las cumbres blancas contra un cielo tan luminoso como la nieve, eran del todo como los paisajes de invierno que han hecho los japoneses.",
      "cite": "Carta 577, Arles, 21 de febrero de 1888, a Theo"
    }
  },
  "almondsprig": {
    "text": [
      "Una sola ramita de almendro en un vaso, ya en flor, mientras afuera aún hay nieve. Vincent pinta los pequeños estudios de prisa, cerca del objeto, claros y nítidos.",
      "El almendro florece pronto en el sur. Para Vincent es la primera prueba de que viene la primavera – y de que hizo bien en dejar París."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. En marzo Vincent menciona dos pequeños estudios de una ramita de almendro que ya florece.",
    "quote": {
      "text": "Aquí hiela de firme, y en el campo sigue habiendo nieve – tengo un estudio de un paisaje cubierto de blanco con la ciudad al fondo. Luego dos pequeños estudios de una ramita de almendro que, a pesar de ello, ya florece.",
      "cite": "Carta 582, Arles, hacia el 2 de marzo de 1888, a Theo"
    }
  },
  "pinkpeach": {
    "text": [
      "Un melocotonero en plena flor rosa, el cielo azul, en la hierba el nombre: Souvenir de Mauve. Vincent destina el cuadro a Jet Mauve, la viuda de su maestro de La Haya.",
      "Mauve ha muerto en febrero. El cuadro no es una pieza oscura de duelo, sino un árbol en flor – una gratitud y una despedida en la lengua que Vincent busca ahora: el color puro."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum. Vincent y Theo firman juntos el recuerdo; va a Jet Mauve, a La Haya.",
    "quote": {
      "text": "Quizá lo veas, porque he decidido destinar esto a Jet Mauve. He escrito encima: Souvenir de Mauve, Vincent & Theo.",
      "cite": "Carta 590, Arles, hacia el 30 de marzo de 1888, a Willemien (Wil)"
    }
  },
  "pinkorchard": {
    "text": [
      "Albaricoqueros en flor en un jardín de un verde fresco: todo un ramo, no solo un árbol suelto. En estas semanas Vincent trabaja casi a diario al aire libre.",
      "Los huertos rosa y blancos se convierten en una pequeña serie. Quiere mostrar a Theo y a los comerciantes de Holanda qué motivos da el sur."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Muestra albaricoqueros en flor y nace en marzo de 1888.",
    "quote": {
      "text": "Acabo de hacer un ramo de albaricoqueros en flor en un pequeño huerto de un verde fresco.",
      "cite": "Carta 589, Arles, hacia el 25 de marzo de 1888, a Theo"
    }
  },
  "whiteorchard": {
    "text": [
      "Flores blancas ante un cielo claro, el suelo ya verde. Uno de los huertos más nítidos de esta primavera, amplio y en calma.",
      "Vincent no busca aquí el detalle de cada rama, sino la gran claridad del florecer. El huerto se convierte en una superficie de color."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en abril de 1888, en la serie más densa de los jardines en flor."
  },
  "plumorchard": {
    "text": [
      "Ciruelos en flor, el jardín más profundo y más frío de tono que el huerto blanco. Vincent cambia los árboles, pero permanece en el único motivo de la primavera.",
      "Cada uno de estos cuadros es un estudio y a la vez un cuadro terminado. La serie muestra con qué rapidez encuentra en Arles un estilo propio, claro."
    ],
    "fact": "El cuadro cuelga en la Scottish National Gallery de Edimburgo. Nace en abril de 1888."
  },
  "peartree": {
    "text": [
      "Un solo peral, alto y estrecho, las flores casi blancas ante el cielo frío. Vincent aísla el árbol como un retrato.",
      "Junto a los huertos amplios se alza aquí un único ser. Los grabados japoneses que coleccionó en París se sienten todavía en tales recortes."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El peral en flor nace en abril de 1888."
  },
  "peachblossom": {
    "text": [
      "Otro melocotonero, esta vez con una valla amarilla, más vigoroso en el amarillo y el rosa. No es el recuerdo de Mauve, sino un cuadro posterior del mismo motivo.",
      "Vincent vuelve a árboles que ya conoce. La repetición no es una falta – quiere hacerse más seguro en el color del sur."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en abril y mayo de 1888, hacia el final de la serie de los huertos."
  },
  "fieldflowers": {
    "text": [
      "Un campo lleno de flores ante Arles, verde y amarillo, el horizonte amplio. La primavera pasa al comienzo del verano.",
      "Entre los huertos y la cosecha posterior se alza este campo abierto. Vincent pinta lo que crece inmediatamente delante de la ciudad."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Nace en mayo de 1888, cuando la flor de los frutales ha pasado y el campo está lleno de flores."
  },
  "langlois": {
    "text": [
      "Un puente levadizo sobre el canal, un carrito encima, que se recorta contra el cielo azul. Abajo lavanderas, las orillas naranja, el agua azul.",
      "Vincent pinta el puente varias veces, al óleo y como dibujo. Es uno de sus primeros cuadros claros de Arles: de construcción sencilla, vigoroso en el color."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. El puente Langlois quedaba al sur de Arles; Vincent lo pinta en marzo de 1888 en varias versiones.",
    "quote": {
      "text": "En cuanto al trabajo, hoy he traído un lienzo de 15: un puente levadizo, por el que pasa un carrito y se recorta contra un cielo azul – el río también azul, orillas naranja con verdor, un grupo de lavanderas con chaquetas y cofias de colores.",
      "cite": "Carta 585, Arles, hacia el 16 de marzo de 1888, a Theo"
    }
  },
  "farmwheat": {
    "text": [
      "Una casa de labranza baja en un campo de trigo ya alto, el cielo amplio. Vincent encuentra tales granjas en la llanura delante de la ciudad.",
      "Entre el puente y la cosecha se alza este cuadro callado: la tierra que pintará a lo largo del verano aparece ya aquí."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en mayo de 1888."
  },
  "boatsbeach": {
    "text": [
      "Barcas de pesca en la arena, firmes, de colores, claramente recortadas, como si yacieran en una escena de xilografía japonesa. Detrás el mar y otra vela.",
      "Vincent dibuja las barcas en Saintes-Maries y termina algunas en el estudio. Los cascos de colores están observados con precisión y a la vez puestos de forma ornamental."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Nace en junio de 1888, después de la breve estancia en la costa."
  },
  "seascape": {
    "text": [
      "El Mediterráneo en un azul y un verde movidos, una barca pequeña, el horizonte bajo. Vincent escribe que nunca se sabe del todo de qué color es el agua.",
      "Pinta el mar en el sitio, de prisa, al aire fresco. Es uno de sus pocos paisajes marinos puros – y está muy lejos del mar del Norte en Scheveningen."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en junio de 1888 en Saintes-Maries-de-la-Mer.",
    "quote": {
      "text": "Te escribo desde Saintes-Maries, por fin en el Mediterráneo – el Mediterráneo tiene un color como las caballas, es decir, cambiante: no se sabe siempre si es verde o violeta, no se sabe siempre si es azul, porque al segundo siguiente el reflejo cambiante ha tomado un tono rosa o gris.",
      "cite": "Carta 619, Saintes-Maries-de-la-Mer, hacia el 3 o 4 de junio de 1888, a Theo"
    }
  },
  "viewsaintes": {
    "text": [
      "El pueblo visto desde los campos: el campanario, tejados, un mar de verde y violeta en el primer plano. Saintes-Maries yace llano detrás de la tierra.",
      "En su carta desde el lugar, Vincent nombra dos cuadros de marina y una vista del pueblo. Esta vista retiene la pequeña ciudad antes de que vuelva a Arles."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum. Nace en junio de 1888."
  },
  "cottages": {
    "text": [
      "Tres cabañas blancas bajo un cielo azul, verdor alrededor, los tejados oscuros. Un cuadro sencillo, casi festivo, de la costa.",
      "A la hermana le escribe más tarde Vincent que había pensado que ella elegiría precisamente estas cabañas blancas bajo el cielo azul, si pudiera llevarse un cuadro suyo."
    ],
    "fact": "El cuadro pertenece al Kunsthaus Zürich. Nace en junio de 1888, después del regreso o todavía en Saintes-Maries.",
    "quote": {
      "text": "Yo mismo había pensado que habrías tomado las cabañas blancas bajo el cielo azul en el verdor, que hice en Saintes-Maries junto al Mediterráneo.",
      "cite": "Carta 678, Arles, 9 y hacia el 14 de septiembre de 1888, a Willemien (Wil)"
    }
  },
  "harvest88": {
    "text": [
      "La amplia llanura de La Crau en el tiempo de la cosecha: campos amarillos, un carro, granjas, en el horizonte la colina de Montmajour. Uno de los grandes paisajes del verano.",
      "Vincent trabaja una semana entera en este lienzo de 30. Lo tiene por más serio que más de un estudio rápido – un cuadro que aprehende el paisaje como un todo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Nace en junio de 1888 y muestra la cosecha en la Crau con Montmajour al fondo.",
    "quote": {
      "text": "La cosecha es un poco más seria. Ese es el motivo en el que he trabajado esta semana, en un lienzo de 30.",
      "cite": "Carta 625, Arles, hacia el 15 y 16 de junio de 1888, a Theo"
    }
  },
  "hayprovence": {
    "text": [
      "Dos grandes almiares de un amarillo luminoso ante una tierra amplia, el cielo claro. Vincent esboza primero el motivo de prisa para Theo, luego lo pinta del todo.",
      "Los almiares se alzan como figuras en el paisaje. El amarillo del verano está aquí casi sin tono mezclado, lleno y cálido."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en junio de 1888."
  },
  "farmprovence": {
    "text": [
      "Una casa de labranza aseada detrás de un muro, un almiar, el cielo con un azul frío. El corral parece firme, casi alegre.",
      "Vincent no pinta solo la llanura amplia, sino también la granja suelta. El cuadro pertenece hoy a una colección americana."
    ],
    "fact": "El cuadro pertenece a la National Gallery of Art de Washington y nace en junio de 1888."
  },
  "wheateve": {
    "text": [
      "Un campo de trigo en un amarillo profundo, el cielo ya hacia la tarde, la ciudad como una silueta oscura. El calor del día amaina, el color permanece.",
      "En este verano Vincent no busca solo el mediodía, sino también el final de la luz. El cuadro cuelga hoy en Winterthur."
    ],
    "fact": "El cuadro pertenece al Kunstmuseum Winterthur y nace en junio de 1888."
  },
  "rocks88": {
    "text": [
      "Rocas y una encina, más frías que los campos de cereal, el verde más vigoroso. En Montmajour Vincent no pinta solo la lejanía, sino también la piedra.",
      "Después de semanas en la llanura, este es otro motivo: macizo, cercano, con una luz dura sobre las superficies."
    ],
    "fact": "El cuadro pertenece al Museum of Fine Arts de Houston y nace en julio de 1888."
  },
  "flowergarden": {
    "text": [
      "Un jardín en flor con un camino, denso, de colores, lleno de cuadros de cultivo. Junto a la cosecha dorada se alza aquí el verde y el rojo cercanos de las flores.",
      "Vincent permanece junto a lo que da la estación. El jardín es más inquieto que los campos amplios – y está igualmente marcado por el sur."
    ],
    "fact": "El cuadro pertenece al Kunstmuseum Den Haag y nace en julio de 1888.",
    "quote": {
      "text": "Tengo siete estudios de trigo, por desgracia todos, muy a pesar de mi deseo, nada más que paisajes. Paisajes de un amarillo de oro viejo – hechos de prisa, de prisa, de prisa y con premura, como el segador que bajo el sol abrasador calla y se concentra en recogerlos.",
      "cite": "Carta 633, Arles, 27 de junio de 1888, a Emile Bernard"
    }
  },
  "yellowhouse": {
    "text": [
      "La casa de la esquina derecha en la Place Lamartine, por fuera de un amarillo de mantequilla fresca, las contraventanas de un verde chillón, el cielo de un cobalto puro. A la izquierda el café, delante la plaza con árboles.",
      "Vincent pinta la casa en la que vive y que quiere disponer para una comunidad de estudio. Es a un tiempo un cuadro y un programa: aquí quiere quedarse y acoger a otros."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. La Casa Amarilla estaba en la Place Lamartine; fue dañada en la Segunda Guerra Mundial y más tarde derribada.",
    "quote": {
      "text": "Mi casa aquí está pintada por fuera de un amarillo de mantequilla fresca, con contraventanas de un verde chillón, y se alza a pleno sol en la plaza, donde hay un jardín verde de plátanos, adelfas y acacias. Por dentro está toda encalada, y el suelo es de ladrillos rojos. Y el cielo azul profundo encima. Ahí puedo vivir y respirar y pensar y pintar.",
      "cite": "Carta 678, Arles, 9 y hacia el 14 de septiembre de 1888, a Willemien (Wil)"
    }
  },
  "bedroom": {
    "text": [
      "El dormitorio de Vincent en el piso de arriba: la cama, dos sillas, el lavabo, cuadros en la pared, las contraventanas cerradas. Todo es sencillo y de construcción firme.",
      "Quiere que el color solo exprese la calma. El cuadro se conoce por el relato breve; aquí está en su lugar, en la Casa Amarilla, como parte del ajuar."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Es la misma obra que en el relato breve de Van Gogh; los progresos al colorear cuentan en ambos sitios.",
    "quote": {
      "text": "Esta vez es sencillamente mi dormitorio; solo el color debe aquí hacer la cosa y, por su simplificación, dar a las cosas un estilo mayor, y sugerir aquí la calma o el sueño en general. La vista del cuadro debe reposar la cabeza, o más bien la imaginación. Las paredes son de un violeta pálido. El suelo es de baldosas rojas. La madera de la cama y las sillas son del color de la mantequilla fresca.",
      "cite": "Carta 705, Arles, 16 de octubre de 1888, a Theo"
    }
  },
  "sunflowers": {
    "text": [
      "Quince girasoles en un jarrón amarillo ante un fondo amarillo: claro sobre claro, el cuadro que el propio Vincent tiene por el mejor de esta serie.",
      "Pinta las flores a primera hora de la mañana, porque se marchitan de prisa. Deben adornar la habitación en la que vivirá Gauguin – una decoración, no un mero estudio. El mismo cuadro está ya en la galería y en el relato breve."
    ],
    "fact": "El cuadro cuelga en la National Gallery de Londres. Es la misma obra que en la galería y en el relato breve de Van Gogh; los progresos al colorear cuentan en todos los sitios.",
    "quote": {
      "text": "Estoy pintando con el ahínco de un marsellés que come bouillabaisse, lo que no te extrañará cuando se trata de grandes girasoles. Con la esperanza de vivir con Gauguin en un estudio nuestro, quiero hacer una decoración para el estudio. Nada más que grandes girasoles. El conjunto será, pues, una sinfonía en azul y amarillo.",
      "cite": "Carta 666, Arles, 21 o 22 de agosto de 1888, a Theo"
    }
  },
  "sunflowermunich": {
    "text": [
      "Doce girasoles en un jarro amarillo, el fondo más oscuro que en la versión de Londres. Una segunda versión, independiente, de la misma decoración.",
      "Vincent lleva a cabo de verdad el plan de varios cuadros grandes de flores. Este lienzo de Múnich pertenece a los más acabados de la serie."
    ],
    "fact": "El cuadro cuelga en la Neue Pinakothek de Múnich. Nace en agosto de 1888 y no es la misma obra que los girasoles de Londres."
  },
  "poetsgarden": {
    "text": [
      "El jardín público delante de la Casa Amarilla, un verdor denso, un camino, la luz pesada y cálida. Vincent lo llama el jardín del poeta.",
      "Piensa en ello en el poeta que ha de venir – en Gauguin, y en la habitación que da al jardín y al salir del sol."
    ],
    "fact": "El cuadro pertenece al Art Institute of Chicago y nace en septiembre de 1888."
  },
  "vgchair": {
    "text": [
      "La propia silla de Vincent: sencilla, de madera clara, con pipa y tabaco encima, el suelo de ladrillos rojos. Un retrato sin persona.",
      "Junto con el sillón de Gauguin, la silla forma un par. Vincent se representa a sí mismo como un objeto sencillo y claro – no como dueño de la casa, sino como habitante."
    ],
    "fact": "El cuadro cuelga en la National Gallery de Londres. Nace en diciembre de 1888, en las semanas de la estancia de Gauguin."
  },
  "gauguinchair": {
    "text": [
      "El sillón de Gauguin es más bajo, más oscuro, nocturno: en el asiento velas y libros, la alfombra rojo-verde, el aire más pesado.",
      "Vincent pinta al amigo ausente en su mueble. El cuadro no es una burla, sino un contrapunto: dos maneras de sentarse, dos maneras de vivir, en una casa."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en diciembre de 1888."
  },
  "sowerarles": {
    "text": [
      "Un sembrador ante un sol amarillo enorme, el árbol negro como una escritura, el campo en violeta y amarillo. En noviembre Vincent vuelve a un motivo que lo acompaña desde hace años.",
      "Ya en junio había reelaborado un sembrador con cielo amarillo y suelo violeta. Esta versión posterior es más osada, más plana, más cercana a lo que llama una lengua del color."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en noviembre de 1888.",
    "quote": {
      "text": "Ayer y hoy he trabajado en el sembrador, que ha sido del todo reelaborado. El cielo es amarillo y verde, el suelo violeta y naranja.",
      "cite": "Carta 634, Arles, hacia el 28 de junio de 1888, a Theo"
    }
  },
  "zouave": {
    "text": [
      "Un zuavo de uniforme azul con un rojo-naranja desvaído, la gorra roja, la mirada firme. Vincent tiene por fin un modelo y empieza más de un retrato de él.",
      "Describe al joven como un muchacho de rostro pequeño, cuello de toro y ojo de tigre. El color del uniforme es duro, dice – un azul corriente, difícil de acertar."
    ],
    "chapterText": [
      "Un zuavo de uniforme azul con un rojo-naranja desvaído, la gorra roja, la mirada firme. Vincent tiene por fin un modelo y empieza más de un retrato de él.",
      "El color del uniforme es duro, dice – un azul corriente, difícil de acertar.",
      "Coloca la cabeza contra una puerta pintada de verde y los ladrillos anaranjados de un muro. El cuadro pertenece al Van Gogh Museum."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum. Es la media figura del zuavo, pintada en junio de 1888; una versión sentada nace al mismo tiempo.",
    "quote": {
      "text": "Por fin tengo un modelo – un zuavo – es un muchacho de rostro pequeño, cuello de toro y ojo de tigre, y he empezado un retrato y he empezado aún otro.",
      "cite": "Carta 629, Arles, 21 de junio de 1888, a Theo"
    }
  },
  "mousme": {
    "text": [
      "Una muchacha de Arles de blusa a rayas, la ramita de adelfa en la mano, la mirada serena. Vincent le da un nombre de la literatura.",
      "Toma la palabra de la novela «Madame Chrysanthème» de Pierre Loti. Una «mousmé» es allí una muchacha japonesa; aquí es una provenzal, pintada con la claridad que él busca en Arles."
    ],
    "fact": "El cuadro pertenece a la National Gallery of Art de Washington y nace en julio de 1888.",
    "quote": {
      "text": "Si sabes lo que es una «mousmé» (lo sabrás cuando hayas leído Madame Chrysanthème de Loti), acabo de pintar una.",
      "cite": "Carta 650, Arles, 29 de julio de 1888, a Theo"
    }
  },
  "roulin": {
    "text": [
      "Joseph Roulin con el uniforme azul, ribeteado de oro, de correos, la barba plena, la mirada abierta. Vincent encuentra en él más que un traje.",
      "Roulin se convierte en amigo de la casa: posa de modelo, se ocupa, permanece cerca también más tarde. El retrato es uno de varios que Vincent pinta de él y de la familia."
    ],
    "fact": "El cuadro pertenece al Detroit Institute of Arts y nace en agosto de 1888.",
    "quote": {
      "text": "Ahora estoy con otro modelo, un cartero de uniforme azul ribeteado de oro, un gran rostro barbudo, muy socrático. Un republicano furioso como Père Tanguy. Un hombre más interesante que mucha otra gente.",
      "cite": "Carta 652, Arles, 31 de julio de 1888, a Theo"
    }
  },
  "escalier": {
    "text": [
      "Patience Escalier, un jardinero y antiguo pastor, con un sombrero de un amarillo de paja, las manos cruzadas, el fondo vigoroso. Vincent no busca aquí un tipo urbano, sino a un hombre de la Crau.",
      "En una carta habla del «hombre terrible» al que ha tenido que pintar en el resplandor de la cosecha, al mediodía: un naranja abrasador, tonos de oro viejo en la oscuridad."
    ],
    "fact": "El cuadro está en una colección particular y nace en agosto de 1888."
  },
  "boch": {
    "text": [
      "El pintor belga Eugène Boch, la cabeza fina ante un ultramar profundo en el que hay estrellas. Vincent lo pinta a sabiendas como poeta.",
      "Boch se aloja cerca, los dos hablan del sur y del norte. Años después, la hermana de Boch, Anna, compra el viñedo rojo – el único cuadro que se vende en vida de Vincent."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París y nace en septiembre de 1888.",
    "quote": {
      "text": "Tengo uno para empezar, el retrato de un joven impresionista belga; lo he pintado un poco como poeta, la cabeza fina y nerviosa ante un cielo nocturno de ultramar profundo con el centelleo de las estrellas.",
      "cite": "Carta 678, Arles, 9 y hacia el 14 de septiembre de 1888, a Willemien (Wil)"
    }
  },
  "milliet": {
    "text": [
      "Paul-Eugène Milliet, subteniente de zuavos, de uniforme, ante un fondo verde esmeralda con una luna y una estrella, el emblema de su regimiento. Vincent le da clases de dibujo con el marco de perspectiva.",
      "Milliet posa de modelo y más tarde ayuda a llevar cuadros a París. A lo largo del invierno el retrato cuelga en el dormitorio de Vincent, junto al retrato de Boch."
    ],
    "chapterText": [
      "Paul-Eugène Milliet, subteniente de zuavos, de uniforme: el quepis rojo sobre un fondo verde esmeralda, arriba a la derecha una luna y una estrella, el emblema de su regimiento.",
      "Milliet posa de modelo y más tarde ayuda a llevar cuadros a París. A lo largo del invierno el retrato cuelga en el dormitorio de Vincent, junto al retrato de Boch.",
      "El cuadro pertenece al Kröller-Müller Museum y nace a finales de septiembre de 1888. Milliet muestra afán por aprender y empieza él mismo a dibujar. El 1 de noviembre de 1888 debe partir hacia Guelma, en Argelia."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en septiembre de 1888.",
    "quote": {
      "text": "Conozco aquí a un subteniente de zuavos llamado Milliet. Le doy clases de dibujo – con mi marco de perspectiva.",
      "cite": "Carta 628, Arles, hacia el 19 de junio de 1888, a Emile Bernard"
    }
  },
  "armand": {
    "text": [
      "Armand Roulin, el hijo mayor del cartero, de traje oscuro y sombrero amarillo, la mirada de lado, joven y serio.",
      "Vincent pinta a varios miembros de la familia: el padre, los hijos, más tarde Augustine junto a la cuna. Los Roulin son, en este año, su gente en Arles."
    ],
    "fact": "El cuadro pertenece al Museum Boijmans Van Beuningen de Róterdam y nace en noviembre y diciembre de 1888."
  },
  "arlesienne": {
    "text": [
      "Madame Ginoux, patrona del Café de la Gare, como Arlésienne: el traje negro, la sombrilla, los guantes, la mirada de lado. Un retrato y un tipo a un tiempo.",
      "Vincent la pinta en pocas sesiones, clara y firme en el contorno. El Café de la Gare es uno de sus lugares en la ciudad; la patrona conoce la casa y a los huéspedes."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París y nace en noviembre de 1888."
  },
  "cafe": {
    "text": [
      "La terraza del café en la Place du Forum, iluminada de amarillo, encima el cielo azul profundo, estrellado, pequeñas figuras en las mesas. Un cuadro nocturno sin negro.",
      "Vincent lo pinta de noche, in situ. El mismo cuadro se conoce por la galería y el relato breve; aquí está en la serie de las noches de Arles."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum. Es la misma obra que en la galería y en el relato breve de Van Gogh; los progresos al colorear cuentan en todos los sitios.",
    "quote": {
      "text": "Estos días he hecho un cuadro nuevo, que representa el exterior de un café por la tarde. En la terraza hay pequeñas figuras de bebedores. Una enorme linterna amarilla ilumina la terraza, la fachada, la acera y arroja incluso una luz sobre el empedrado de la calle, que toma un tono rosa violáceo. Es un cuadro nocturno sin negro, solo con un bello azul y violeta y verde, y en este entorno la plaza iluminada se colorea de un azufre pálido, de un verde limón.",
      "cite": "Carta 678, Arles, 9 y hacia el 14 de septiembre de 1888, a Willemien (Wil)"
    }
  },
  "nightcafe": {
    "text": [
      "El interior del café nocturno: paredes de un rojo de sangre, un billar verde, cuatro lámparas de un amarillo limón, unos cuantos huéspedes que se sientan o duermen en los rincones. Vincent ha pintado allí tres noches y ha dormido de día.",
      "Quiere expresar con el rojo y el verde las «terribles pasiones humanas». El cuadro, dice, es uno de los más feos que ha hecho – y sin embargo lo pone al lado de Los comedores de patatas."
    ],
    "chapterText": [
      "El interior del café nocturno: paredes de un rojo de sangre, un billar verde, cuatro lámparas de un amarillo limón, unos cuantos huéspedes que se sientan o duermen en los rincones. Vincent ha pintado allí tres noches y ha dormido de día.",
      "El cuadro, dice, es uno de los más feos que ha hecho – y sin embargo lo pone al lado de Los comedores de patatas.",
      "En septiembre pinta tres cuadros nocturnos: la terraza del café bajo las estrellas, el interior del café de noche y el cielo estrellado sobre el Ródano. El cielo estrellado, como escribe a Theo, lo pinta en plena noche, bajo una farola de gas."
    ],
    "fact": "El cuadro pertenece a la Yale University Art Gallery de New Haven y nace en septiembre de 1888.",
    "quote": {
      "text": "A menudo me parece que la noche está mucho más viva y es más rica en color que el día. He tratado de expresar con el rojo y el verde las terribles pasiones humanas. El salón es de un rojo de sangre y de un amarillo apagado, en el centro un billar verde, cuatro lámparas de un amarillo limón con un halo naranja y verde.",
      "cite": "Carta 676, Arles, 8 de septiembre de 1888, a Theo"
    }
  },
  "rhone": {
    "text": [
      "El Ródano de noche: el cielo azul verdoso, el agua de un azul real, la ciudad violeta, la luz de gas de un amarillo oro en la corriente. En el primer plano dos pequeñas figuras. Por fin el cielo estrellado, pintado en la noche misma.",
      "En el cielo está la Osa Mayor, con un brillo verde y rosa, frente al oro brutal de las farolas de gas. No es la Noche estrellada posterior de Saint-Rémy, sino este cuadro del río de Arles."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París y nace en septiembre de 1888. Es una obra distinta de La noche estrellada de 1889.",
    "quote": {
      "text": "Adjunto un pequeño esbozo de un lienzo cuadrado de 30 – por fin el cielo estrellado, pintado en la noche misma, bajo una luz de gas. El cielo es azul verdoso, el agua es de un azul real, el terreno es de color malva. La ciudad es azul y violeta. El gas es amarillo, y sus reflejos son de un oro rojizo y llegan hasta el verde bronce. En el campo azul verdoso del cielo, la Osa Mayor tiene un centelleo verde y rosa, cuya palidez discreta se destaca del oro brutal del gas. En el primer plano dos figuras coloreadas de enamorados.",
      "cite": "Carta 691, Arles, hacia el 29 de septiembre de 1888, a Theo"
    }
  },
  "greenvine": {
    "text": [
      "Un viñedo verde cerca de Arles, gente entre las hileras, al fondo la ciudad. Vincent pinta las vides en verde, púrpura y amarillo, los racimos violetas.",
      "Junto a los cuadros nocturnos, el campo sigue presente. El viñedo pertenece al otoño que ahora comienza – todavía verde, todavía no el viñedo rojo posterior con Gauguin."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en septiembre de 1888.",
    "quote": {
      "text": "Los viñedos que acabo de pintar son verdes, púrpura, amarillos – con racimos violetas, con sarmientos negros y naranjas.",
      "cite": "Carta 694, Arles, 3 de octubre de 1888, a Theo"
    }
  },
  "selfgauguin": {
    "text": [
      "Vincent se pinta a sí mismo para el intercambio con Gauguin: barba corta, mirada penetrante, el fondo verde claro. El cuadro nace en la esperanza, aún antes de que llegue el amigo.",
      "Los pintores del grupo intercambian cabezas, para tenerse presentes unos a otros. Vincent envía su retrato a Pont-Aven; es una invitación tanto como un retrato."
    ],
    "fact": "El cuadro pertenece al Fogg Museum de Cambridge y nace en septiembre de 1888, antes de la llegada de Gauguin."
  },
  "alyscamps": {
    "text": [
      "La antigua calle de sepulcros de las Alyscamps en otoño: árboles altos, hojas que caen, dos figuras bajo la bóveda de los álamos. Vincent y Gauguin pintan aquí uno junto al otro.",
      "El motivo es compartido. Se ve lo cerca que trabajan juntos en estas primeras semanas – la misma alameda, ojos distintos."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en noviembre de 1888, poco después de la llegada de Gauguin."
  },
  "redvineyard": {
    "text": [
      "Trabajadores en el viñedo bajo un cielo de un amarillo profundo, el follaje ya rojo, el suelo violeta. Vincent pinta la vendimia mientras Gauguin está en la casa.",
      "Anna Boch, ella misma pintora y hermana de Eugène Boch, compra el cuadro en 1890 en una exposición en Bruselas. Sigue siendo el único óleo que se vende en vida de Vincent."
    ],
    "fact": "El cuadro pertenece al Museo Pushkin de Moscú y nace en noviembre de 1888."
  },
  "memorygarden": {
    "text": [
      "Recuerdo del jardín en Etten: la madre y la hermana, un camino, flores, un cielo como de un sueño. Vincent pinta el cuadro en la casa, no ante el motivo.",
      "En estas semanas Gauguin aconseja más trabajo de cabeza. Vincent lo intenta – y permanece indeciso. El cuadro es denso, ornamental, un poco extraño en su propia serie."
    ],
    "fact": "El cuadro pertenece al Ermitage de San Petersburgo y nace en noviembre de 1888."
  },
  "dancehall": {
    "text": [
      "El salón de baile en Arles: muchas cabezas, luces, un amarillo de interior denso. También esto nace en el tiempo del trabajo común.",
      "El cuadro es más inquieto que los jardines y los viñedos. Se siente lo estrecho del salón y la cercanía de la ciudad en invierno."
    ],
    "fact": "El cuadro cuelga en el Musée d’Orsay de París y nace en diciembre de 1888.",
    "quote": {
      "text": "Como has sabido por mi telegrama, Gauguin ha llegado sano y salvo. Incluso da la impresión de que le va mejor que a mí. Como persona es muy, muy interesante, y tengo toda la confianza de que con él haremos un montón de cosas.",
      "cite": "Carta 712, Arles, hacia el 25 de octubre de 1888, a Theo"
    }
  },
  "bandaged": {
    "text": [
      "Vincent con abrigo de invierno, la cabeza envuelta en un gorro de piel, la oreja izquierda bajo un vendaje blanco. Detrás de él una escena de xilografía en color japonesa y un lienzo en el caballete.",
      "Se pinta después de que se le permite dejar el hospital: no como una sensación, sino como una rendición de cuentas. La mirada está despierta, el color es frío y claro."
    ],
    "fact": "El cuadro pertenece a la Courtauld Gallery de Londres y nace en enero de 1889."
  },
  "bandagedpipe": {
    "text": [
      "Otra vez el vendaje, esta vez con pipa, ante un fondo doble de naranja y rojo. Un autorretrato más sereno, casi doméstico.",
      "La pipa es un atributo conocido. Vincent se muestra fumando, sentado, no como un enfermo en la cama, sino como un pintor que vuelve a trabajar."
    ],
    "fact": "El cuadro está en una colección privada y nace en enero de 1889."
  },
  "onions88": {
    "text": [
      "Una tabla de dibujo, una pipa, una carta, cebollas, un cabo de vela, una copa de vino: las cosas sobre la mesa de un hombre que acaba de empezar de nuevo.",
      "En la carta se adivina la letra de Theo. El bodegón es un retrato secreto de los hermanos: uno escribe, el otro se instala de nuevo en el estudio."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en enero de 1889, poco después del alta del hospital."
  },
  "crab": {
    "text": [
      "Un cangrejo de espaldas, el caparazón chillón, las pinzas abiertas, el fondo verde. Un bodegón insólito de estas semanas.",
      "Vincent pinta el animal con exactitud y sin adorno. Junto a los retratos y el vendaje permanece junto a lo que tiene delante, sobre la mesa."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en enero de 1889."
  },
  "doctorrey": {
    "text": [
      "Félix Rey, el joven médico del hospital de Arles, de traje, la mirada firme, detrás de él un motivo vigoroso. Vincent le da las gracias con este retrato.",
      "Rey lo ha tratado en diciembre y enero. El retrato es una señal de gratitud, pintado tan pronto como está la fuerza para ello."
    ],
    "fact": "El cuadro pertenece al Museo Pushkin de Moscú y nace en enero de 1889."
  },
  "berceuse": {
    "text": [
      "Augustine Roulin como Berceuse: la mujer junto a la cuna, la cuerda de la cuna en la mano, el fondo rico y ornamental, la expresión callada.",
      "Vincent pinta el motivo en varias versiones. Piensa en marineros a quienes un cuadro así podría consolar en el camarote – una cuna, una canción, una superficie serena."
    ],
    "fact": "Este cuadro pertenece al Stedelijk Museum de Ámsterdam y nace en marzo de 1889; es una de varias versiones de la Berceuse."
  },
  "hospitalgarden": {
    "text": [
      "El jardín del hospital de Arles: árboles, cuadros de cultivo, la fachada, unas cuantas figuras. Vincent pinta el lugar en el que ha sido tratado, sin patetismo.",
      "En primavera el jardín vuelve a estar claro. El trabajo al aire libre es parte de la convalecencia, igual que los huertos un año antes fueron el comienzo."
    ],
    "fact": "El cuadro pertenece a la Sammlung Oskar Reinhart «Am Römerholz» de Winterthur y nace en abril de 1889."
  },
  "vieworchards": {
    "text": [
      "Vista de Arles con árboles otra vez en flor: la ciudad a lo lejos, delante una floración rosa y blanca. Un año después de la llegada, el primer motivo vuelve.",
      "Vincent ve ahora los jardines con otra experiencia. El cuadro es claro y amplio – un cuadro de cierre del año en Arles, antes de que se vaya a Saint-Rémy."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum y nace en abril de 1889."
  },
  "roulin89": {
    "text": [
      "Otra vez Joseph Roulin, ahora más plano, la barba ornamental, detrás de él flores estilizadas. Una versión posterior del amigo.",
      "Roulin ha sido ya destinado a otro puesto; el cuadro nace a partir de estudios anteriores y de memoria. La amistad sigue visible en la obra, aunque la vida cotidiana cambie."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum y nace en abril de 1889."
  },
  "irises": {
    "text": [
      "Iris densamente escalonados en azul y violeta, entre el verde y unos cuantos tallos rotos. Vincent los pinta en mayo, poco después de su llegada, todavía en el jardín del asilo.",
      "En verano envía a Theo, entre otras cosas, estos iris – como un estudio del natural, antes de que sigan los grandes paisajes."
    ],
    "fact": "El cuadro pertenece hoy al J. Paul Getty Museum de Los Ángeles y nace en mayo de 1889.",
    "quote": {
      "text": "He aquí los temas de estos siete estudios. Los iris – Vista del sanatorio de Saint-Rémy, ambos en lienzos del tamaño 30.",
      "cite": "Carta 789, Saint-Rémy-de-Provence, 14 o 15 de julio de 1889, a Theo"
    }
  },
  "lilacs": {
    "text": [
      "Un lilo llena casi toda la superficie: violeta, verde y un blanco roto ante un fondo frío. Vincent encuentra el arbusto en el jardín en el que permanece las primeras semanas.",
      "La cercanía es típica de estos primeros cuadros de Saint-Rémy: no el paisaje amplio, sino un trozo de jardín, denso y casi sin horizonte."
    ],
    "fact": "El cuadro pertenece al Ermitage de San Petersburgo y nace en mayo de 1889."
  },
  "asylumgarden": {
    "text": [
      "Dos caminos llevan a lo largo del muro amarillo de la casa hacia el jardín. Florecen los arbustos, la hierba está alta, el cielo es azul. Vincent permanece al principio intramuros y pinta lo que ve cada día.",
      "Escribe que la vida transcurre sobre todo en el jardín – y que eso no es tan triste como se podría pensar."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en mayo de 1889.",
    "quote": {
      "text": "Desde que estoy aquí, el jardín yermo, plantado de altos pinos, bajo los cuales crece alta y mal cuidada una hierba, mezclada con toda clase de maleza, me ha bastado para trabajar, y todavía no he salido.",
      "cite": "Carta 776, Saint-Rémy-de-Provence, hacia el 23 de mayo de 1889, a Theo"
    }
  },
  "ivyunder": {
    "text": [
      "Troncos y una densa alfombra de hiedra: verde sobre verde, con luces amarillas en el suelo. En el jardín del asilo Vincent busca una y otra vez este sotobosque.",
      "Ya en los primeros días describe a Theo troncos cubiertos de hiedra. Este estudio nace en verano, todavía en el mismo jardín."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en julio de 1889.",
    "quote": {
      "text": "Troncos gruesos, cubiertos de hiedra, el suelo igualmente cubierto de hiedra y vincapervinca, un banco de piedra y un arbusto de rosas desvaídas en la sombra fresca. Es verde, violeta y rosa.",
      "cite": "Carta 776, Saint-Rémy-de-Provence, hacia el 23 de mayo de 1889, a Theo"
    }
  },
  "moth": {
    "text": [
      "Una gran polilla se posa sobre un fondo verde, las alas abiertas, en oliva, gris y un soplo de rojo. Vincent ha encontrado el animal en el jardín y primero lo ha dibujado, luego lo ha pintado.",
      "Escribe a Theo de una polilla muy grande y rara, de un color distinguido. El animal pintado es un gran pavón nocturno."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en mayo de 1889. Vincent menciona la polilla en la carta 776 a Theo, hacia el 23 de mayo de 1889."
  },
  "starry": {
    "text": [
      "Un pueblo bajo un cielo que da vueltas, la luna y las estrellas grandes como linternas, un ciprés oscuro delante como una llama. Vincent pinta la noche no como una imagen serena, sino como movimiento.",
      "En junio escribe a Theo que tiene un nuevo estudio del cielo estrellado – junto con un paisaje de olivos."
    ],
    "fact": "El cuadro pertenece al Museum of Modern Art de Nueva York y nace en junio de 1889.",
    "quote": {
      "text": "Ahora tengo un paisaje con olivos y también un nuevo estudio del cielo estrellado.",
      "cite": "Carta 782, Saint-Rémy-de-Provence, hacia el 18 de junio de 1889, a Theo"
    }
  },
  "cypresses": {
    "text": [
      "Dos altos cipreses llenan la altura del lienzo, de un verde oscuro y como llamas, delante un matorral bajo, detrás colinas y un cielo claro. Vincent lidia con este difícil verde botella.",
      "Los árboles lo ocupan todo el verano. En las líneas, escribe, son bellos como un obelisco egipcio."
    ],
    "chapterText": [
      "Dos altos cipreses llenan la altura del lienzo, de un verde oscuro y como llamas, delante un matorral bajo, detrás colinas y un cielo claro. Vincent lidia con este difícil verde botella.",
      "Los árboles lo ocupan todo el verano.",
      "Nacen dos estudios de cipreses; trabaja los primeros planos con empastes de blanco de plomo, lo que da firmeza a los terrenos. El cuadro pertenece al Metropolitan Museum of Art de Nueva York y nace en junio de 1889."
    ],
    "fact": "El cuadro pertenece al Metropolitan Museum of Art de Nueva York y nace en junio de 1889.",
    "quote": {
      "text": "Los cipreses no me sueltan, quisiera hacer con ellos algo como los cuadros de girasoles, porque me extraña que aún no se los haya hecho como yo los veo. En las líneas y las proporciones son bellos como un obelisco egipcio.",
      "cite": "Carta 783, Saint-Rémy-de-Provence, 25 de junio de 1889, a Theo"
    }
  },
  "greenwheat": {
    "text": [
      "Un campo de trigo todavía verde bajo un cielo movido, al borde un ciprés oscuro, detrás las colinas. El color es frío y fresco, el verano está aún al comienzo.",
      "En estas semanas Vincent busca una y otra vez el mismo motivo: campo, árbol y cadena de montañas, juntos de cerca."
    ],
    "fact": "El cuadro pertenece a la Galería Nacional de Praga y nace en junio de 1889."
  },
  "greenzurich": {
    "text": [
      "Amplios vaivenes verdes bajo un cielo claro, sin casa y casi sin árbol. El campo mismo se convierte en figura: ondas de amarillo verdoso y azul.",
      "El cuadro cuelga hoy en Zúrich, un trozo de Saint-Rémy en Suiza."
    ],
    "fact": "El cuadro pertenece al Kunsthaus Zürich y nace en junio de 1889."
  },
  "wheatcyp": {
    "text": [
      "Campo de trigo dorado, dos cipreses, a la derecha arbustos de un verde oliva, detrás colinas violetas y un cielo lleno de remolinos blancos. Este es el cuadro de verano típico de Saint-Rémy: campo, árbol y montaña juntos.",
      "A principios de julio escribe a Theo de un lienzo con cipreses, espigas de trigo, amapolas y un cielo azul, que es como una tela escocesa de cuadros de colores."
    ],
    "chapterText": [
      "Campo de trigo dorado, dos cipreses, a la derecha arbustos de un verde oliva, detrás colinas violetas y un cielo lleno de remolinos blancos. Este es el cuadro de verano típico de Saint-Rémy: campo, árbol y montaña juntos.",
      "En cuanto Vincent puede salir al campo abierto en Saint-Rémy, pinta los campos de trigo ante las Alpilles y los cipreses. En el verano de 1889 dibuja este cuadro y envía la hoja a su hermano Theo el 2 de julio."
    ],
    "fact": "El cuadro pertenece al Metropolitan Museum of Art de Nueva York y nace en junio de 1889.",
    "quote": {
      "text": "Tengo un lienzo con cipreses, unas cuantas espigas de trigo, amapolas, un cielo azul, que es como una tela escocesa de cuadros de colores.",
      "cite": "Carta 784, Saint-Rémy-de-Provence, 2 de julio de 1889, a Theo"
    }
  },
  "wheatreaper": {
    "text": [
      "Un campo amarillo a pleno sol, un solo segador en él, el cielo casi blanco de calor. Vincent llama a tales cuadros el calor extremo.",
      "El segador se convierte para él en una figura del trabajo en el campo – pequeña frente a la superficie, pero el único ser humano en el paisaje."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en junio de 1889.",
    "quote": {
      "text": "Tengo un campo de trigo muy amarillo y muy claro, quizá el lienzo más claro que he hecho.",
      "cite": "Carta 783, Saint-Rémy-de-Provence, 25 de junio de 1889, a Theo"
    }
  },
  "mountains": {
    "text": [
      "Detrás del asilo se alzan las Alpilles, azules y violetas, con unas cuantas casas y olivos al pie. La mirada va del recinto amurallado hacia el campo abierto.",
      "Vincent escribe que el paisaje de Saint-Rémy es muy bello, y que poco a poco hará allí etapas."
    ],
    "fact": "El cuadro pertenece a la Ny Carlsberg Glyptotek de Copenhague y nace en junio de 1889."
  },
  "olivealpilles": {
    "text": [
      "Olivos ante las Alpilles onduladas, el suelo en rosa y ocre, el cielo en remolinos. Vincent no busca aquí la forma botánica exacta, sino el ritmo de los árboles en el viento.",
      "En junio menciona a Theo un nuevo paisaje de olivos – junto con el estudio del cielo estrellado."
    ],
    "fact": "El cuadro pertenece al Museum of Modern Art de Nueva York y nace en junio de 1889.",
    "quote": {
      "text": "Ahora tengo un paisaje con olivos y también un nuevo estudio del cielo estrellado.",
      "cite": "Carta 782, Saint-Rémy-de-Provence, hacia el 18 de junio de 1889, a Theo"
    }
  },
  "olivekm": {
    "text": [
      "Una arboleda densa, el follaje de un verde plateado, el suelo cálido. Los árboles están juntos de cerca, casi sin horizonte, como si uno estuviera en medio de la plantación.",
      "Vincent dice que los olivos son muy peculiares, y que lucha por acertar eso."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en junio de 1889."
  },
  "olivekc": {
    "text": [
      "Olivos más pálidos, abiertos, bajo un cielo azul claro. Los troncos arrojan sombras violetas sobre el suelo claro – exactamente el contraste que Vincent describe a su hermana.",
      "Compara el verde gris de los árboles con el de los sauces, y las sombras con el violeta sobre la arena soleada."
    ],
    "fact": "El cuadro pertenece al Nelson-Atkins Museum of Art de Kansas City y nace en junio de 1889.",
    "quote": {
      "text": "Acabo de terminar un paisaje que representa un olivar, con un verde gris más o menos como el de los sauces, sus sombras proyectadas violetas sobre la arena soleada.",
      "cite": "Carta 780, Saint-Rémy-de-Provence, 16 de junio de 1889, a Willemien (Wil)"
    }
  },
  "olivesun": {
    "text": [
      "Un gran sol amarillo se alza sobre los olivos, el cielo casi naranja, el suelo en ocre roto. Aquí la plata de las hojas está bañada en una luz cálida.",
      "Vincent escribe que le atrae trabajar en medio del oro o de la plata – pero que es muy difícil, muy difícil."
    ],
    "chapterText": [
      "Un gran sol amarillo se alza sobre los olivos, el cielo casi naranja, el suelo en ocre roto. Aquí la plata de las hojas está bañada en una luz cálida.",
      "Vincent escribe que le atrae trabajar en medio del oro o de la plata.",
      "Los olivares ante las colinas se convierten para él en un tema propio. En diciembre de 1889 pinta también la recogida de la aceituna: personas que recogen aceitunas bajo los árboles, en días claros y fríos, con un sol hermoso."
    ],
    "fact": "El cuadro pertenece al Minneapolis Institute of Art y nace en noviembre de 1889.",
    "quote": {
      "text": "Los olivos, en cambio, son muy peculiares, y lucho por acertar eso. Es plata, ora más azulada, ora más verdosa, bronceada, blanquecina, sobre un suelo amarillo, rosa, violeta o naranja, hasta un ocre rojo apagado. Pero muy difícil, muy difícil.",
      "cite": "Carta 806, Saint-Rémy-de-Provence, 28 de septiembre de 1889, a Theo"
    }
  },
  "olivepick": {
    "text": [
      "Tres mujeres recogen aceitunas bajo los árboles, una de ellas subida a una escalera; las copas son verdes y azuladas, el cielo rosa pálido. Vincent retoma la figura que a menudo le falta en el asilo.",
      "A Bernard le escribe que la plata sobre un suelo naranja o violeta bajo el gran cielo azul apenas se ha hecho todavía – a diferencia de los manzanos o los sauces."
    ],
    "fact": "Esta versión de 1889 pertenece a la National Gallery of Art de Washington. Otra versión del motivo se conserva en el Metropolitan Museum of Art de Nueva York.",
    "quote": {
      "text": "Los olivos de aquí, querido mío, eso sería algo para vosotros. […] Es plata sobre un suelo naranja o violeta bajo el gran cielo azul.",
      "cite": "Carta 809, Saint-Rémy, hacia el 8 de octubre de 1889, a Emile Bernard"
    }
  },
  "moonrise": {
    "text": [
      "Sobre un campo de gavillas sale la luna, grande y pálida, el cielo aún claro de la tarde. Detrás, las colinas yacen en un azul frío.",
      "Vincent nombra más tarde el motivo en una lista a Theo: «lever de lune», salida de la luna – junto a amapolas, un efecto nocturno y el segador."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en julio de 1889."
  },
  "reapersun": {
    "text": [
      "El segador está otra vez en el trigo, esta vez a la luz de la mañana: el sol está bajo, el campo es de un amarillo oro, el cielo claro. La figura permanece pequeña frente a la superficie.",
      "Vincent pinta el motivo varias veces, en distintas luces – desde el calor abrasador del mediodía hasta este claro comienzo del día."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en septiembre de 1889."
  },
  "enclosed": {
    "text": [
      "Un campo cercado, un arador, detrás un molino ante las colinas. El suelo está abierto, los surcos llevan hacia la profundidad.",
      "Después de las extensiones abiertas de trigo, Vincent busca aquí la forma cerrada del campo – trabajo y límite en un cuadro."
    ],
    "fact": "El cuadro pertenece al Museum of Fine Arts de Boston y nace en octubre de 1889."
  },
  "mulberry": {
    "text": [
      "Un solo moral de un follaje otoñal de un amarillo chillón se alza ante un cielo claro, el tronco se retuerce como una llama. El cuadro es casi un retrato del árbol.",
      "En octubre se colorean el jardín y el campo en torno al asilo. Vincent fija este color breve y fuerte antes de que caigan las hojas."
    ],
    "fact": "El cuadro pertenece al Norton Simon Museum de Pasadena y nace en octubre de 1889."
  },
  "planetees": {
    "text": [
      "Grandes plátanos se alzan sobre una calle en la que unos hombres reparan el firme. Los troncos son gruesos, el follaje amarillo y verde, el suelo violeta y ocre.",
      "Vincent pinta el trabajo frente al pueblo: no el campo, sino el camino cotidiano, bajo árboles que sostienen todo el cuadro."
    ],
    "fact": "El cuadro pertenece al Cleveland Museum of Art y nace en noviembre de 1889."
  },
  "pieta": {
    "text": [
      "María de azul sostiene al Cristo muerto, ante una gruta, bajo un cielo movido después de la tormenta. Vincent pinta la escena según una litografía de Delacroix que se había dañado en su poder.",
      "Describe a la hermana con exactitud la disposición: el cuerpo agotado, la mujer detrás, los vestidos en el viento."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en septiembre de 1889.",
    "quote": {
      "text": "El Delacroix es una Piedad, es decir un Cristo muerto con la Mater dolorosa. A la entrada de una gruta yace el cuerpo agotado en oblicuo, las manos adelante a la izquierda, y la mujer está detrás. Es una tarde después de la tormenta.",
      "cite": "Carta 804, Saint-Rémy-de-Provence, 19 de septiembre de 1889, a Willemien (Wil)"
    }
  },
  "samaritan": {
    "text": [
      "Un hombre a caballo, un herido es izado sobre el animal, los colores violentos y claros. Vincent anuncia a Theo que copiará también El buen samaritano de Delacroix.",
      "Como en la Piedad, no le importa una copia fiel del modelo, sino una interpretación en color de una escena que estima."
    ],
    "chapterText": [
      "Un hombre a caballo, un herido es izado sobre el animal, los colores violentos y claros.",
      "Como en la Piedad, no le importa una copia fiel del modelo, sino una interpretación en color de una escena que estima.",
      "El modelo es una estampa según Delacroix. El cuadro nace en mayo de 1890, poco antes de que Vincent deje Saint-Rémy.",
      "Trabaja con líneas fuertes y una pincelada ondulada."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en mayo de 1890.",
    "quote": {
      "text": "Copiaré también El buen samaritano de Delacroix.",
      "cite": "Carta 805, Saint-Rémy-de-Provence, hacia el 20 de septiembre de 1889, a Theo"
    }
  },
  "noonrest": {
    "text": [
      "Dos segadores duermen a la sombra de un almiar, la hoz yace en el primer plano, la luz es pesada y amarilla. Vincent pinta el descanso después del trabajo según un modelo de Millet.",
      "Los trabajos del campo de Millet lo acompañan desde los comienzos. Aquí traduce el descanso del mediodía a los colores del sur."
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en enero de 1890.",
    "quote": {
      "text": "Puedo asegurarte que me interesa enormemente hacer copias, y que, como en este momento no tengo modelos, no por ello perderé de vista la figura.",
      "cite": "Carta 805, Saint-Rémy-de-Provence, hacia el 20 de septiembre de 1889, a Theo"
    }
  },
  "firststeps": {
    "text": [
      "Un niño da los primeros pasos entre dos padres, ante un cuadro de jardín y una casa sencilla. Otra vez Millet es el modelo; Vincent sitúa la escena en una luz clara y cálida.",
      "La figura que a menudo le falta en el asilo la encuentra así de nuevo en los cuadros de los maestros más antiguos."
    ],
    "fact": "El cuadro pertenece al Metropolitan Museum of Art de Nueva York y nace en enero de 1890."
  },
  "sowermillet": {
    "text": [
      "El sembrador avanza por el campo, el brazo en el aire, detrás de él el sol. Vincent lleva el motivo consigo desde hace años – aquí una vez más según Millet, en un amarillo y un violeta vigorosos.",
      "Escribe que pone delante el blanco y negro de Delacroix o de Millet e improvisa el color encima."
    ],
    "chapterText": [
      "El sembrador avanza por el campo, el brazo en el aire, detrás de él el sol. Vincent lleva el motivo consigo desde hace años – aquí una vez más según Millet, en un amarillo y un violeta vigorosos.",
      "En septiembre de 1889, Vincent escribe desde el asilo que de momento no tiene modelos; copiando, dice, no pierde de vista la figura.",
      "Vincent conoce «El sembrador» de Millet por un aguafuerte de Lerat. Según el Kröller-Müller Museum, va más lejos que Millet en el color; Millet pintaba sobre todo en tonos terrosos y sombríos."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en enero de 1890.",
    "quote": {
      "text": "Pongo delante el blanco y negro de Delacroix o de Millet o según ellos como motivo. Y entonces improviso el color encima, claro está no del todo como yo mismo, sino buscando recuerdos de sus cuadros.",
      "cite": "Carta 805, Saint-Rémy-de-Provence, hacia el 20 de septiembre de 1889, a Theo"
    }
  },
  "lazarus": {
    "text": [
      "Lázaro se incorpora de la tumba, en una roca escarpada, dos mujeres a los lados. El modelo es un grabado de Rembrandt; los colores son los de Vincent: amarillo, azul, un blanco chillón.",
      "Para él Rembrandt sigue siendo una medida de la pintura que quiere más que una ilusión del ojo. Esta copia nace en la primavera de 1890, poco antes de que deje Saint-Rémy."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en mayo de 1890."
  },
  "selfremy": {
    "text": [
      "Vincent con un abrigo claro, la mirada firme, detrás de él un fondo verdeazul que da vueltas – emparentado con el cielo de La noche estrellada. El cuadro nace en septiembre, después de una fase difícil.",
      "Envía a Theo un autorretrato de este tiempo. Es uno de los retratos más claros que pinta en Saint-Rémy."
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en septiembre de 1889."
  },
  "trabuc": {
    "text": [
      "El supervisor Charles-Elzéard Trabuc, calvo, con bordes de barba grises, de blusa azul ante un fondo claro. Vincent pinta al hombre que le pertenece en la vida cotidiana del asilo.",
      "El retrato cuelga hoy en el Kunstmuseum Solothurn – un trozo de Saint-Rémy en Suiza."
    ],
    "fact": "El cuadro pertenece al Kunstmuseum Solothurn y nace en septiembre de 1889."
  },
  "fallleaves": {
    "text": [
      "Un camino en el parque, las hojas caen en rojo y naranja, dos pequeñas figuras caminan bajo los árboles. El jardín que Vincent pintó lleno de flores en primavera se muestra ahora en otoño.",
      "El asilo sigue siendo su primer motivo, aunque hace tiempo que se le permite trabajar al aire libre: el parque familiar, esta vez en la estación que cae."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en octubre de 1889."
  },
  "gardenoct": {
    "text": [
      "Árboles y bancos en el jardín del asilo, la luz ya baja, las copas oscuras ante un fondo claro. Menos el camino que el espacio entre los troncos determina el cuadro.",
      "Vincent vuelve una y otra vez a los mismos lugares del parque y los pinta a distintas horas y estaciones."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en octubre de 1889."
  },
  "almond": {
    "text": [
      "Ramas de almendro en flor ante un cielo claro, de un azul pálido: ningún suelo, ningún horizonte, solo ramas y flores. Vincent pinta el cuadro para el hijo recién nacido de su hermano.",
      "A la hermana le escribe que ha comenzado para el niño un gran lienzo de un azul de cielo, en el que se destacan ramas en flor. Más tarde el cuadro cuelga en casa de Theo y Jo sobre el piano."
    ],
    "chapterText": [
      "Ramas de almendro en flor ante un cielo claro, de un azul pálido: ningún suelo, ningún horizonte, solo ramas y flores. Vincent pinta el cuadro para el hijo recién nacido de su hermano.",
      "Más tarde el cuadro cuelga en casa de Theo y Jo sobre el piano.",
      "En mayo Vincent deja el asilo. Pasa por París, ve a Theo, a Jo y al niño, y sigue hacia Auvers-sur-Oise."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam. Vincent Willem, el hijo de Theo y Jo, nace el 31 de enero de 1890.",
    "quote": {
      "text": "Pero al fin y al cabo el niño está aquí – y como le escribo a su abuela, he comenzado estos días a pintar para él: un gran lienzo de un azul de cielo, en el que se destacan ramas en flor.",
      "cite": "Carta 856, Saint-Rémy-de-Provence, 19 de febrero de 1890, a Willemien (Wil)"
    }
  },
  "irises90": {
    "text": [
      "Iris en un jarro, esta vez ante un fondo amarillo vigoroso. Un año después de los iris en el jardín, Vincent pinta las flores como bodegón, con un contorno claro y firme.",
      "La superficie amarilla sostiene las flores violetas como un marco. Es uno de los últimos cuadros de Saint-Rémy."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en mayo de 1890."
  },
  "rosesnga": {
    "text": [
      "Rosas rosa en un recipiente, el verde de las hojas casi tan pesado como las flores, el fondo claro. Vincent pinta las rosas en primavera, en el mismo tiempo que los iris tardíos.",
      "Los bodegones de flores lo acompañan desde París. Aquí son suaves, llenos y sin severidad – un contrapunto a los cipreses oscuros del verano anterior."
    ],
    "fact": "El cuadro pertenece a la National Gallery of Art de Washington y nace en mayo de 1890."
  },
  "butterflies": {
    "text": [
      "Amapolas y otro verdor, encima mariposas claras. El formato es alto, las plantas están densas, como si se viera un pequeño recorte de un prado.",
      "Entre los últimos días en el asilo, Vincent busca una vez más el trozo cercano y vivo de naturaleza que lo ha sostenido en el jardín desde el principio."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en abril o mayo de 1890."
  },
  "roadstar": {
    "text": [
      "Un camino lleva entre cipreses hacia la profundidad, sobre el horizonte una luna creciente y una estrella clara, dos pequeñas figuras van delante. El día y la noche parecen reunirse en un cuadro.",
      "Poco antes de la partida, Vincent menciona a Theo «un ciprés con una estrella» – uno de los cuadros que se lleva de Saint-Rémy."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en mayo de 1890. Vincent menciona «un ciprés con una estrella» en la carta 891, Auvers-sur-Oise, 24 de junio de 1890, a Theo."
  },
  "gachetgarden": {
    "text": [
      "Un jardín empinado con abetos azules, tejados rojos y un camino que sube. Vincent pinta el jardín del médico con el que pronto entra y sale.",
      "Escribe a Theo y Jo que en casa de Gachet puede pintar un cuadro cada vez que sale, y que el doctor lo invita a comer."
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en mayo de 1890."
  },
  "drgachet": {
    "text": [
      "El doctor Gachet está sentado a la mesa, la cabeza apoyada en la mano, de abrigo azul, con un gorro blanco, una dedalera a su lado. Vincent pinta el retrato que Gachet desea del mismo modo que el propio retrato de Vincent.",
      "A la hermana le describe el rostro como un ladrillo recalentado, tostado por el sol, el pelo rojo, el abrigo de un azul ultramar ante colinas azules."
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en junio de 1890. Es la versión que Gachet conservó – no el segundo retrato, robado más tarde.",
    "quote": {
      "text": "Luego he encontrado en el doctor Gachet un amigo ya hecho, y algo así como un hermano nuevo – tanto nos parecemos física y también anímicamente.",
      "cite": "Carta 879, Auvers-sur-Oise, 5 de junio de 1890, a Willemien (Wil)"
    }
  },
  "churchauvers": {
    "text": [
      "La iglesia de Auvers se alza en diagonal y de un violeta oscuro contra un cielo de un cobalto profundo, el primer plano en un verde y un rosa soleados. Vincent describe el cuadro a la hermana casi como lo vemos hoy.",
      "El edificio no parece firme y callado, sino en movimiento, como si el suelo bajo los contrafuertes estuviera blando."
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en junio de 1890.",
    "quote": {
      "text": "Además tengo un cuadro más grande de la iglesia del pueblo – un efecto en el que el edificio aparece violeta contra un cielo profundo y sencillo de un cobalto puro, las vidrieras parecen manchas de un azul ultramar, el tejado es violeta y en parte naranja. En el primer plano un poco de verdor en flor y arena rosa soleada.",
      "cite": "Carta 879, Auvers-sur-Oise, 5 de junio de 1890, a Willemien (Wil)"
    }
  },
  "marguerite": {
    "text": [
      "Marguerite Gachet, la hija del médico, está sentada con un vestido claro al piano, la pared detrás de ella verde. Vincent pinta el retrato de formato alto con un gozo visible y lo llama difícil.",
      "Escribe a Theo exactamente los colores: el vestido rosa, la pared verde con un punto naranja, la alfombra roja con un punto verde, el piano de un violeta oscuro. Hoy el cuadro cuelga en Basilea, y el vestido parece casi blanco: según Martin Bailey, autor de «Van Gogh’s Finale», los rojos especialmente delicados de Vincent se han desvanecido, y el vestido rosa se ha vuelto un blanco con matices azulados y violáceos."
    ],
    "chapterText": [
      "Marguerite Gachet, la hija del médico, está sentada con un vestido claro al piano, la pared detrás de ella verde. Vincent pinta el retrato de formato alto con un gozo visible y lo llama difícil.",
      "Hoy el cuadro cuelga en Basilea, y el vestido parece casi blanco. Los rojos de Vincent son especialmente delicados; según Martin Bailey, autor de «Van Gogh’s Finale», el vestido rosa se ha desvanecido hasta un blanco con matices azulados y violáceos.",
      "El 20 de mayo de 1890 Vincent llega a Auvers-sur-Oise; el doctor Paul Gachet, pintor él mismo en sus horas libres, debe cuidarlo. Marguerite Gachet tiene entonces 21 años; el 22 de junio la familia celebra su cumpleaños y el de su hermano, Vincent está invitado a comer, y el retrato nace esa misma semana."
    ],
    "fact": "El cuadro pertenece al Kunstmuseum Basel y nace en junio de 1890. Marguerite Gachet tiene entonces 21 años.",
    "quote": {
      "text": "Ayer y anteayer pinté el retrato de la señorita Gachet, que espero verás pronto. El vestido es rosa, la pared del fondo verde con un punto naranja, la alfombra roja con un punto verde, el piano de un violeta oscuro.",
      "cite": "Carta 893, Auvers-sur-Oise, 28 de junio de 1890, a Theo"
    }
  },
  "chaponval": {
    "text": [
      "Casas de tejado de paja de arenisca en Chaponval, una aldea cerca de Auvers, bajo un cielo movido. Justo después de la llegada, Vincent había alabado los viejos tejados de paja, que se van haciendo raros.",
      "El cuadro cuelga hoy en el Kunsthaus Zürich – junto al campo de trigo verde de Saint-Rémy, un segundo trozo de este camino en Suiza."
    ],
    "fact": "El cuadro pertenece al Kunsthaus Zürich y nace en julio de 1890.",
    "quote": {
      "text": "Auvers es muy bella – entre otras cosas muchos viejos tejados de paja, que se van haciendo raros.",
      "cite": "Carta 873, Auvers-sur-Oise, 20 de mayo de 1890, a Theo y Jo"
    }
  },
  "chestnut90": {
    "text": [
      "Un castaño en plena flor se alza ante casas y un camino claro. En Auvers Vincent encuentra una vez más la primavera que comenzó en Saint-Rémy con los almendros.",
      "Las velas blancas del árbol iluminan todo el centro. Es uno de los primeros cuadros después de la llegada."
    ],
    "fact": "El cuadro pertenece al Kröller-Müller Museum de Otterlo y nace en mayo de 1890."
  },
  "cordeville": {
    "text": [
      "Casas de tejado de paja en Cordeville, en un verde y un violeta profundos, el camino claro delante. Vincent pinta los viejos tejados, de los que espera que cuadros serios de ellos pudieran cubrir los gastos de la estancia.",
      "Poco después de la llegada escribe de un estudio de viejos tejados de paja, delante un campo en flor y trigo, detrás una colina."
    ],
    "chapterText": [
      "Casas de tejado de paja en Cordeville, en un verde y un violeta profundos, el camino claro delante. Vincent pinta los viejos tejados, de los que espera que cuadros serios de ellos pudieran cubrir los gastos de la estancia.",
      "El 20 de mayo de 1890 Vincent llega a Auvers-sur-Oise, al norte de París. En 1905 se muestra en la retrospectiva de Van Gogh en el Salon des Indépendants de París, y el mismo año en Ámsterdam. El cuadro perteneció a la colección del doctor Paul Gachet y después a su hijo; en 1954 pasó a las colecciones del Estado como donación.",
    ],
    "fact": "El cuadro pertenece al Musée d’Orsay de París y nace en junio de 1890.",
    "quote": {
      "text": "Ahora tengo un estudio de viejos tejados de paja, en el primer plano un campo de guisantes en flor y trigo, como fondo una colina.",
      "cite": "Carta 874, Auvers-sur-Oise, hacia el 21 de mayo de 1890, a Theo y Jo"
    }
  },
  "daubigny": {
    "text": [
      "Un jardín con un cuadro de rosas, un césped verde, un banco y la casa clara al fondo: el jardín de Daubigny, un motivo que Vincent había tenido en mente desde el principio.",
      "A finales de julio lo llama uno de sus lienzos más deseados y envía a Theo un esbozo con la situación exacta de los cuadros, el seto y el avellano."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en junio y julio de 1890.",
    "quote": {
      "text": "Ahora el tercer lienzo es el jardín de Daubigny, un cuadro que he tenido en mente desde que estoy aquí.",
      "cite": "Carta 898, Auvers-sur-Oise, hacia el 10 de julio de 1890, a Theo y Jo"
    }
  },
  "wheatcloud": {
    "text": [
      "Un amplio campo de trigo bajo un cielo profundo, rico en nubes, sin casas y casi sin árboles. La superficie está tendida a lo ancho, el horizonte está bajo.",
      "Vincent escribe de inmensas extensiones de trigo bajo cielos movidos. Este cuadro pertenece a aquella serie tardía."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en julio de 1890.",
    "quote": {
      "text": "Son inmensas extensiones de trigo bajo cielos movidos, y no me he contenido de expresar tristeza, soledad extrema.",
      "cite": "Carta 898, Auvers-sur-Oise, hacia el 10 de julio de 1890, a Theo y Jo"
    }
  },
  "rainauvers": {
    "text": [
      "Trazos oblicuos caen sobre campos y un camino, como si la lluvia hubiera sido rayada en el color. Vincent pinta el tiempo húmedo que ya le había atraído en Saint-Rémy.",
      "En una de las últimas cartas menciona esbozos de dos lienzos con inmensas extensiones de trigo después de la lluvia."
    ],
    "fact": "El cuadro pertenece al National Museum Cardiff y nace en julio de 1890. Vincent menciona extensiones de trigo después de la lluvia en la carta 902, Auvers-sur-Oise, 23 de julio de 1890, a Theo."
  },
  "chateauauvers": {
    "text": [
      "Dos árboles oscuros ante un cielo que se vuelve amarillo, detrás el château de Auvers en un verde violeta. Vincent describe a Theo exactamente esta tarde: perales, trigo, el château en la profundidad.",
      "El formato es otra vez muy ancho, como en los campos tardíos: una franja de tierra, una franja de cielo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en junio de 1890. Vincent describe la tarde con el château en la carta 891, Auvers-sur-Oise, 24 de junio de 1890, a Theo."
  },
  "townhall": {
    "text": [
      "El ayuntamiento de Auvers el 14 de julio, adornado para la fiesta, la plaza delante clara y casi vacía. Vincent se aloja justo enfrente, en la posada Ravoux.",
      "La fiesta nacional da al pequeño edificio banderas y guirnaldas. Es un cuadro del lugar, cercano y cotidiano, sin la amplitud de los campos."
    ],
    "fact": "El cuadro se encuentra en una colección privada y nace el 14 de julio de 1890. Vincent se aloja desde mayo en la posada Ravoux, en la Place de la Mairie."
  },
  "poppyauvers": {
    "text": [
      "Un campo lleno de amapolas rojas bajo un cielo movido, el primer plano denso y luminoso. En Auvers Vincent encuentra también esta flor breve y fuerte de comienzos del verano.",
      "El cuadro cuelga hoy en el Kunstmuseum Den Haag – otro trozo del último verano en un museo público."
    ],
    "fact": "El cuadro pertenece al Kunstmuseum Den Haag y nace en junio de 1890."
  },
  "crows": {
    "text": [
      "Un campo de trigo bajo un cielo oscuro, caminos que se dividen, pájaros negros sobre las espigas. El cuadro pertenece a los paisajes tardíos, anchos, de campos de Auvers.",
      "En estas semanas Vincent ha escrito de inmensas extensiones de trigo bajo cielos movidos. Los cuervos son parte de estos últimos campos, no una interpretación inventada."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en julio de 1890.",
    "quote": {
      "text": "Son inmensas extensiones de trigo bajo cielos movidos, y no me he contenido de expresar tristeza, soledad extrema.",
      "cite": "Carta 898, Auvers-sur-Oise, hacia el 10 de julio de 1890, a Theo y Jo"
    }
  },
  "treeroots": {
    "text": [
      "Raíces y troncos al borde del camino, en azul, naranja y verde, casi sin horizonte. El cuadro parece un trozo de suelo, cercano y enmarañado, y pertenece a los últimos trabajos.",
      "Hasta el final Vincent permanece junto a lo que tiene delante: no una escena inventada, sino un trozo de naturaleza al borde del pueblo."
    ],
    "fact": "El cuadro pertenece al Van Gogh Museum de Ámsterdam y nace en julio de 1890."
  },
  "sheaves90": {
    "text": [
      "Gavillas de trigo se alzan en hileras en el rastrojo, gruesas y doradas, bajo un cielo claro. La cosecha está recogida, las formas son serenas y firmes.",
      "Junto a las amplias, inquietas superficies de campo, Vincent pinta también esta imagen posterior, ordenada, del trabajo."
    ],
    "fact": "El cuadro pertenece al Dallas Museum of Art y nace en julio de 1890."
  },
  "wheatcorn": {
    "text": [
      "Un campo de trigo, entreverado de acianos, bajo un cielo movido. El cuadro cuelga hoy en la Fondation Beyeler de Riehen.",
      "Como los demás campos tardíos, está tendido a lo ancho: abajo las espigas, arriba las nubes, entre ellas apenas un pueblo."
    ],
    "fact": "El cuadro pertenece a la Fondation Beyeler de Riehen y nace en julio de 1890."
  },
  "farmsauvers": {
    "text": [
      "Granjas y tejados de paja en la ladera, en un formato muy ancho, bajo un cielo claro. Vincent permanece junto a los viejos tejados de paja que le habían llamado la atención ya en la primera semana.",
      "Es una vista por encima del pueblo, más serena que los campos bajo un cielo pesado, y uno de los últimos cuadros del lugar."
    ],
    "fact": "El cuadro pertenece a la Tate de Londres y nace en julio de 1890."
  }
};
  for (var k in add) if (Object.prototype.hasOwnProperty.call(add, k)) pt[k] = add[k];
})();
