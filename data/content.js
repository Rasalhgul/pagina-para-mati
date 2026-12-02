const matiUniverse = {
  recipient: {
    name: "Mati",
    nickname: "mi koalita"
  },

  specialPhrase: {
    english: "IN THIS WORLD IT'S JUST US",
    spanishWelcome: "En medio de todo el ruido del mundo, mi lugar favorito es este silencio contigo.",
    spanishSong: "Cuando suena nuestra canción, el resto del universo deja de importar.",
    spanishFinale: "No importa cuántos días pasen ni lo grande que sea el cielo: en este mundo, somos tú y yo."
  },

  dates: {
    firstConversation: "2026-09-18",
    firstConversationLabel: "18 de septiembre de 2026",
    anniversary: "2026-10-03",
    anniversaryLabel: "3 de octubre de 2026"
  },

  sectionsOrder: [
    { id: "universo", label: "Nuestro universo", icon: "✦" },
    { id: "videojuegos", label: "Videojuegos", icon: "◈" },
    { id: "gatitos", label: "Gatitos", icon: "🐾" },
    { id: "antojos", label: "Antojos", icon: "🍕" },
    { id: "futuro", label: "Algún día", icon: "🌙" },
    { id: "koalita", label: "Para mi koalita", icon: "🖤" },
    { id: "cancion", label: "Nuestra canción", icon: "♫" }
  ],

  universe: {
    introQuote: "Todo lo que eres —tu calma nocturna, tu color favorito, tu ternura y tu forma de estar— cabe en este pequeño cielo hecho para ti.",
    constellations: [
      {
        id: "negro",
        title: "Tu color favorito: el negro",
        tag: "Estética nocturna",
        text: "El negro nunca se sintió tan cálido hasta que se volvió el fondo perfecto para hacer brillar cada detalle tuyo."
      },
      {
        id: "musica",
        title: "Melodías de medianoche",
        tag: "Atmósfera Billie Eilish",
        text: "Esa vibra íntima, suave y nocturna que te gusta escuchar se siente igual a pensar en ti cuando todo está en silencio."
      },
      {
        id: "calma",
        title: "Caminar y dormir sin prisas",
        tag: "Tu ritmo",
        text: "Me encanta que disfrutes las cosas simples y reales: caminar con tranquilidad y descansar profundo hasta recargar el alma."
      },
      {
        id: "historia",
        title: "Nuestras fechas reales",
        tag: "18 sep · 03 oct",
        text: "El 18 de septiembre de 2026 empezamos a hablar, y desde el 3 de octubre de 2026 elegimos caminar juntos."
      }
    ]
  },

  games: {
    subtitle: "Pequeños guiños a dos mundos que disfrutas, adaptados a nuestro propio universo.",
    minecraft: {
      title: "Nuestro Refugio · Inspiración Minecraft",
      description: "Combina los tres elementos para encender una linterna en nuestro mundo:",
      ingredients: [
        { id: "noche", label: "Noche estrellada", symbol: "☾" },
        { id: "calma", label: "Tu calma", symbol: "❖" },
        { id: "nosotros", label: "Tú y yo", symbol: "🖤" }
      ],
      craftedTitle: "Linterna de Obsidiana y Plata",
      craftedMessage: "Aunque caiga la noche o el mundo parezca inmenso, contigo siempre tengo un lugar seguro donde volver a aparecer.",
      extraNotes: [
        "Eres mi punto de guardado favorito.",
        "Contigo hasta los días simples valen oro.",
        "Ninguna tormenta apaga la luz que traes."
      ]
    },
    brawl: {
      title: "Modo Dúo · Inspiración Brawl Stars",
      description: "Toca el Star Drop plateado para descubrir una ventaja de nuestro equipo:",
      rewards: [
        {
          rarity: "ESTELAR",
          title: "Compañero de Dúo",
          text: "No importa qué tan difícil venga la ronda: siempre prefiero jugar en tu equipo."
        },
        {
          rarity: "MÍTICO",
          title: "Escudo de Calma",
          text: "Activado automáticamente cada vez que necesites descansar o desconectarte del mundo."
        },
        {
          rarity: "LEGENDARIO",
          title: "Victoria Compartida",
          text: "Desde el 3 de octubre de 2026, el mejor trofeo eres tú en mi vida."
        },
        {
          rarity: "ESPECIAL",
          title: "Corazón de Koalita",
          text: "Energía extra de cariño, abrazos largos y paciencia infinita solo para Mati."
        }
      ]
    }
  },

  kitties: {
    subtitle: "Toca cada gatito para acariciarlo y descubrir el mensaje que guarda para ti.",
    items: [
      {
        id: "dormilon",
        name: "Gatito Dormilón",
        mood: "Modo descanso",
        pose: "sleeping",
        message: "Como a ti, a este gatito le encanta dormir tranquilo. Ojalá siempre sientas esa misma paz cuando piensas en nosotros."
      },
      {
        id: "nocturno",
        name: "Gatito de Medianoche",
        mood: "Mirando las estrellas",
        pose: "moon",
        message: "Elegante, silencioso y nocturno. Me recuerda a esa calma especial que traes contigo desde nuestra primera charla el 18 de septiembre."
      },
      {
        id: "curioso",
        name: "Gatito Repostero",
        mood: "Esperando pastelitos",
        pose: "curious",
        message: "Dice que admira lo lindo que te queda preparar pastelitos y repostería, y que promete portarse bien si le guardas un pedacito."
      },
      {
        id: "abrazados",
        name: "Dúo de Koalita",
        mood: "Siempre juntos",
        pose: "duo",
        message: "Dos gatitos haciéndose compañía en la oscuridad, igual que tú y yo desde el 3 de octubre de 2026."
      }
    ]
  },

  cravings: {
    subtitle: "Un rincón divertido con dos de tus favoritos: pizza recién hecha y pastelitos dulces.",
    pizzaNote: "Toca cada porción de nuestra pizza nocturna para ver lo que esconde:",
    pizzaSlices: [
      "Porción 1: Reservada para compartir una noche tranquila sin mirar el reloj.",
      "Porción 2: Con extra cariño para mi koalita favorito.",
      "Porción 3: Ideal después de una caminata larga conversando de todo.",
      "Porción 4: La prueba de que los placeres simples contigo se disfrutan el doble.",
      "Porción 5: Para acompañar tus canciones favoritas en volumen bajito.",
      "Porción 6: La última siempre es tuya, Mati. Sin discusión."
    ],
    bakery: {
      title: "Tu Rincón de Repostería",
      description: "Arma un pastelito a tu gusto. Qué lindo saber que disfrutas crear cosas dulces con tus manos.",
      bases: [
        { id: "cacao", label: "Bizcocho cacao oscuro" },
        { id: "vainilla", label: "Vainilla suave" },
        { id: "marmol", label: "Marmolado nocturno" }
      ],
      frostings: [
        { id: "plata", label: "Crema de vainilla blanca" },
        { id: "chocolate", label: "Ganache negro intenso" },
        { id: "frutos", label: "Glaseado dulce suave" }
      ],
      toppings: [
        { id: "estrellas", label: "Chispas de plata" },
        { id: "corazon", label: "Corazón oscuro" },
        { id: "gatito", label: "Detalle de koalita" }
      ],
      bakedMessages: [
        "Recién horneado con todo mi cariño para Mati. Qué ganas de probar tus pastelitos algún día.",
        "Dulce, hecho con calma y pensado para ti. Así se siente quererte.",
        "Entre harina, risas y tranquilidad: este pastelito lleva tu nombre."
      ]
    }
  },

  futureDreams: {
    subtitle: "No tengo prisa, pero sí muchas ganas de vivir lo cotidiano contigo. Marca los planes que más te ilusionen:",
    dreams: [
      {
        id: "caminar",
        title: "Caminar sin rumbo ni reloj",
        tag: "Paso a paso",
        description: "Salir a caminar contigo, hablar de cualquier cosa o simplemente disfrutar la compañía en silencio."
      },
      {
        id: "reposteria",
        title: "Preparar pastelitos juntos",
        tag: "Repostería",
        description: "Acompañarte mientras haces repostería, ayudarte con los ingredientes y probar tus pastelitos recién hechos."
      },
      {
        id: "cocinar",
        title: "Cocinar nuestra cena favorita",
        tag: "En casa",
        description: "Preparar algo rico entre los dos —o hacer nuestra propia pizza casera— mientras suena buena música de fondo."
      },
      {
        id: "dormir",
        title: "Dormir abrazados",
        tag: "Refugio",
        description: "Terminar el día descansando juntos, abrazados, sintiendo que en ese instante no hace falta nada más."
      },
      {
        id: "musica-noche",
        title: "Noches oscuras y tranquilas",
        tag: "Nuestra calma",
        description: "Luces bajas, tus canciones favoritas acompañando el ambiente y la paz de tenernos cerca."
      },
      {
        id: "cotidiano",
        title: "Compartir la vida cotidiana",
        tag: "Nuestro futuro",
        description: "Hacer de los días normales algo especial simplemente porque los vivimos lado a lado."
      }
    ]
  },

  koalita: {
    subtitle: "Palabras escritas sin prisa para ti, Mati. Toca el sobre para abrir las cartas o desliza los mensajes.",
    letters: [
      {
        title: "Carta I · Desde aquel 18 de septiembre",
        body: `Querido Mati,

A veces pienso en lo especial que fue el 18 de septiembre de 2026, el día en que tuvimos nuestra primera conversación. No hacía falta adivinar todo lo que vendría después para notar que hablar contigo tenía algo distinto, algo cálido y tranquilo.

Y cuando llegó el 3 de octubre de 2026 y comenzó oficialmente lo nuestro, sentí una certeza muy bonita: que quería cuidarte, conocerte cada día más y construir contigo un espacio donde siempre puedas ser tú.

Gracias por existir con esa mezcla tan tuya de calma, ternura y oscuridad elegante.

Con todo mi cariño,
Para ti, mi koalita 🖤`
      },
      {
        title: "Carta II · Todo lo que adoro de ti",
        body: `Mi koalita,

Me encanta descubrir y abrazar cada pequeño detalle que forma parte de ti: tu gusto por el color negro, la atmósfera nocturna de la música que escuchas, tus ratos jugando Minecraft o Brawl Stars, tu amor por los gatitos y esas ganas bonitas de preparar pastelitos y repostería.

También me da mucha paz saber que disfrutas cosas tan auténticas como salir a caminar, comer una buena pizza o simplemente dormir profundo y descansar.

No quiero cambiar nada de quien eres; solo quiero seguir acompañándote y sumando momentos reales a tu lado.

Siempre contigo ✦`
      },
      {
        title: "Carta III · Algún día juntitos",
        body: `Mati,

Pienso mucho en lo sencillo y hermoso que sería compartir lo cotidiano contigo: caminar de la mano sin mirar la hora, entrar a la cocina para preparar pastelitos o una cena tranquila, y al final del día dormir abrazados sabiendo que estamos en casa el uno con el otro.

Mientras seguimos sumando días desde nuestro 3 de octubre de 2026, quiero que guardes este pequeño universo como un recordatorio de lo importante que eres para mí.

En este mundo, somos tú y yo.
IN THIS WORLD IT'S JUST US 🖤`
      }
    ],
    notes: [
      "Mati, eres mi pensamiento tranquilo antes de dormir.",
      "Desde el 18 de septiembre de 2026, mis días tienen tu nombre.",
      "Desde el 3 de octubre de 2026, cada fecha en el calendario se siente más nuestra.",
      "Ojalá hoy tengas un día suave, sin estrés y con ganas de sonreír, mi koalita.",
      "Cuando quieras descansar del ruido de afuera, aquí siempre tienes tu refugio.",
      "Me encanta imaginar todas las caminatas y las tardes de repostería que nos esperan.",
      "Incluso en los días oscuros, contigo la oscuridad se vuelve elegante y segura.",
      "Para mí no hay mejor plan que compartir la vida simple contigo."
    ]
  },

  songConfig: {
    // Cuando tengas el archivo de audio correcto, colócalo en la carpeta music/
    // y escribe su ruta aquí (por ejemplo: "music/nuestra-cancion.mp3").
    // Mientras esté en null, no se reproducirá ningún audio no proporcionado.
    audioPath: null,
    caption: "Espacio reservado para nuestra canción. Puedes añadir el archivo oficial en la carpeta music/ cuando quieras o cargar un audio desde tu dispositivo para escucharlo aquí."
  }
};
