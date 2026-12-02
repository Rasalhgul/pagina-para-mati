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

  unlockConfig: {
    enabled: true,
    // Se activa a las 12:00 de la noche al iniciar el 3 de diciembre de 2026 (-03:00)
    unlockAt: "2026-12-03T00:00:00-03:00",
    eyebrow: "PARA MATI · MI KOALITA 🖤",
    title: "Falta poquito para nuestro 3",
    message: "Todo lo que preparé para ti está guardado bajo estas estrellas. Cuando el reloj marque las 12:00 y empiece el 3, nuestro universo se abrirá para ti.",
    targetLabel: "03 · 12 · 2026 · 00:00"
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
        title: "Carta I · Para mi MUNDO",
        body: `Mi Mati, mi negrito, mi chococalotito, mi hombrecito bello:

No sé cómo empezar a explicarte todo lo que siento por ti, porque hay tantas cosas que quisiera decirte y tantas emociones que me provocas que, incluso escribiendo, siento que no me alcanza. A veces me gustaría poder sacarte por un ratito todo lo que llevo dentro y dejarte verlo, para que entendieras que cuando te digo que eres mi MUNDO no lo digo por decir algo bonito. Lo digo porque realmente ocupas un lugar en mi vida que nadie más podría ocupar de la misma manera.

Desde aquel 18 de septiembre, cuando comenzamos a hablar, nunca imaginé que terminarías convirtiéndote en alguien tan importante para mí. No sabía que aquella conversación iba a ser el comienzo de algo que hoy cuido tanto, de alguien a quien terminaría extrañando incluso después de haber pasado horas hablando, de alguien cuya voz podría escuchar una y otra vez sin cansarme. Y llegó el 3 de octubre, nuestro día, ese momento en el que dejamos de imaginar lo que podríamos ser y comenzamos a construir lo que somos.

Mi niño, estoy enamorado de ti. De ti cuando estás contento, cuando haces tus ocurrencias, cuando me cuentas cualquier cosita, cuando te emocionas por algo y cuando simplemente eres tú sin intentar demostrar nada. Estoy enamorado de esa persona que existe detrás de la pantalla, de ese Mati al que quiero conocer todavía más, al que quiero abrazar y al que quisiera poder mirar a los ojos mientras le digo cuánto lo amo.

Y ojalá pudieras verte con mis ojos, mi koalita. Ojalá pudieras entender lo precioso que eres para mí, cuánto valoro tu existencia y lo afortunado que me siento de poder llamarte mi amor. No necesitas hacer algo extraordinario para que te ame. No necesitas tener siempre una sonrisa, encontrar las palabras perfectas ni estar bien todos los días. Yo no me enamoré de una versión perfecta de ti. Me enamoré de Mati, de mi niño, de mi hombrecito bello.

Quiero que sepas que detrás de cada te amo hay muchísimo más de lo que puedo escribir. Hay ganas de cuidarte, de escucharte, de aprender a entenderte, de conocer cada parte de ti y de seguir descubriendo cosas que todavía no conozco. Hay un corazón que te piensa, que te extraña y que, a pesar de la distancia, encuentra en ti a una de sus razones más bonitas para sonreír.

No sé si algún día conseguiré explicarte completamente lo que significas para mí, pero quiero pasar muchísimo tiempo intentándolo. Porque eres tú a quien quiero contarle mis tonterías, tú a quien quiero buscar al terminar mis días, tú con quien quiero compartir mis alegrías y tú a quien quiero encontrar cuando imagine mi futuro.

Te amo, mi MUNDO. Y qué bonito que, entre tantas personas, la vida me haya permitido coincidir contigo.`
      },
      {
        title: "Carta II · Mi koalita precioso",
        body: `Mi koalita precioso:

Hay algo que me duele y me emociona al mismo tiempo, y es pensar en todas las cosas que todavía no hemos podido hacer juntos. Porque te tengo en mi vida, puedo escucharte, puedo verte, puedo compartir mis días contigo, pero hay una parte de mí que sigue deseando muchísimo más. Desea tenerte aquí, poder acercarme a ti y dejar de imaginar cómo sería abrazarte porque finalmente podría hacerlo.

No sabes cuántas veces he pensado en ese primer abrazo. Me imagino acercándome a ti, rodeándote con mis brazos y quedándome ahí, sin apuro, sintiendo que por fin tengo cerquita a ese hombrecito al que tantas veces he extrañado desde este lado de una pantalla. Me imagino dándote un besito, acariciándote y mirándote con esa felicidad que seguramente no podría disimular. Quizás hasta me ponga llorón, porque después de tantas ganas de estar contigo, tenerte frente a mí sería muchísimo para mi corazoncito.

Y no quiero solamente los momentos grandes, mi negrito. Quiero absolutamente esas pequeñas cosas que construyen una vida juntos. Quiero caminar contigo, salir a comer pizza, acompañarte mientras haces tus pastelitos, verte disfrutar de las cosas que te gustan, jugar contigo y reírnos por cualquier tontería. Quiero que tengamos días en los que no necesitemos hacer absolutamente nada especial, porque simplemente estar juntos ya será suficiente.

Quiero despertarme y saber que estás ahí. Quiero verte dormir, molestarte un poquito, darte besos cuando menos te lo esperes y abrazarte cuando te acerques a mí. Quiero esas noches en las que podamos quedarnos dormidos juntitos, sin depender de una llamada para sentirnos cerca. Quiero poder decirte buenas noches con un beso de verdad y abrir los ojos por la mañana sabiendo que todavía estás a mi lado.

A veces la distancia hace que uno se dé cuenta de cuánto puede llegar a extrañar hasta lo que todavía no ha vivido. Yo extraño cosas que aún no suceden contigo. Extraño caminar de tu mano, preparar algo rico juntos, hacerte cariño y tenerte cerquita mientras hacemos nuestras cosas. Y aunque todavía no podamos vivirlas, quiero seguir guardando todas esas ilusiones para cuando llegue nuestro momento.

Mi chococalotito, no quiero que nuestro amor se quede solamente en palabras bonitas y llamadas interminables. Quiero que algún día podamos mirar atrás y recordar todo lo que atravesamos para llegar a estar juntitos. Quiero que nos riamos de lo mucho que nos extrañábamos y que podamos agradecer que seguimos eligiéndonos.

Hasta que llegue ese día, quiero seguir encontrándote en mis noches, en mis pensamientos y en cada pequeño espacio de mis días.

Porque no es solamente que quiera verte, mi amor. Es que quiero compartir mi vida contigo. Quiero que seas tú quien esté ahí cuando los días sean bonitos y cuando sean difíciles. Quiero que tengamos historias que todavía no existen y recuerdos que algún día podamos contar abrazados.

Te espero con todo el amor que tengo, mi niño. Y cuando por fin pueda abrazarte, espero que entiendas que ese abrazo lleva dentro todas las veces que soñé con tenerte así.`
      },
      {
        title: "Carta III · Nuestro futuro juntos",
        body: `Para mi papi negro, mi godo, mi hombrecito bello, mi MUNDO:

Cuando pienso en nosotros y en todo lo que quiero vivir contigo, no me imagino una historia donde todo sea perfecto. No me imagino dos personas que nunca se equivoquen, que nunca tengan días malos o que siempre sepan qué decir. Me imagino algo mucho más importante: dos personas que se aman, que se conocen, que aprenden una de la otra y que, a pesar de las dificultades, siguen encontrando motivos para construir algo bonito.

Yo quiero eso contigo, Mati. Quiero aprender a ser una mejor pareja para ti, conocer esas pequeñas cosas que te hacen sentir amado, entender cómo acompañarte cuando lo necesites y aprender a escucharte incluso cuando no tenga una respuesta. No quiero que sientas que tienes que esconder partes de ti conmigo. Quiero que tengas la confianza de mostrarte tal como eres, porque no quiero conocer solamente lo que resulta sencillo de amar. Quiero conocerte de verdad, con tu historia, tus sentimientos, tus sueños, tus miedos y todas esas pequeñas partes que te hacen ser quien eres.

Sé que todavía tenemos mucho por aprender. Habrá momentos en los que no nos entendamos a la primera, en los que tengamos que conversar, reconocer errores y encontrar la manera de hacerlo mejor. Pero quiero que recuerdes algo: para mí, amar también significa tener la disposición de cuidar lo que estamos construyendo. No quiero que nuestras dificultades se conviertan en motivos para olvidar todo lo bonito que existe entre nosotros.

Mi negrito, quiero un futuro donde podamos hacer planes sin tener que pensar primero en la distancia. Quiero que tengamos nuestro espacio, nuestras costumbres, nuestras pequeñas discusiones por tonterías y nuestras reconciliaciones llenas de cariño. Quiero que tengamos un hogar donde podamos descansar, reírnos, preparar comida, hacer pastelitos, jugar y disfrutar de esas tardes en las que el único plan sea estar juntitos.

Quiero conocer cada una de tus sonrisas de cerca. Quiero celebrar tus logros, emocionarme contigo por las cosas que consigas y verte cumplir esos sueños que llevas dentro. Quiero ser parte de tus días y que tú también seas parte de los míos. No quiero que seamos solamente dos personas que se aman desde lejos; quiero que algún día podamos compartir la vida que tantas veces imaginamos.

Y hay algo que quiero decirte especialmente: no quiero que nunca pienses que eres difícil de amar. No tienes que ganarte mi cariño siendo siempre fuerte, estando siempre disponible o haciendo todo bien. Eres mi Mati, mi koalita, mi niño, y hay muchísimo amor en la manera en que te miro y en todo lo que deseo construir contigo.

Cuando te digo que quiero un futuro a tu lado, no estoy hablando de una fantasía bonita que digo porque estoy enamorado. Estoy hablando de las ganas reales de compartir contigo los días comunes, las responsabilidades, los cambios, los planes y todo aquello que implica elegir una vida junto a alguien.

Y si algún día llegamos a mirar hacia atrás desde nuestro hogar, quisiera poder abrazarte y decirte que valió la pena cada llamada, cada noche de espera y cada esfuerzo que hicimos para encontrarnos.

No necesito que el mundo nos regale una historia perfecta. Me basta con que sigamos construyendo una historia nuestra, con amor, paciencia, sinceridad y esas ganas tan grandes de no soltar lo que significa tanto para ambos.

Te amo, mi MUNDO. Mi negrito, mi chococalotito, mi hombrecito bello. Gracias por ser tú y por permitirme ser parte de tu vida.

No sé exactamente cómo será cada capítulo que viene, pero hay algo que sí tengo claro: cuando pienso en el futuro que deseo, apareces tú.`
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
    audioPath: "music/as-it-was.mp3",
    trackLabel: "Harry Styles - As It Was",
    caption: "Nuestra canción está lista para sonar cuando presiones reproducir."
  }
};
