/* Cold Files, case 03 "The Thumbprint". All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c03", order: 3, media: "media/c03/", chapters: 2,
  length: { en: "20 min", es: "20 min" },
  title: { en: "The Thumbprint", es: "La Huella del Pulgar" },
  tagline: {
    en: "An old shopkeeper is dead and his cash box is empty. The only witness left behind is a thumb.",
    es: "Un viejo comerciante está muerto y su caja de dinero, vacía. El único testigo que quedó es un pulgar."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: { en: ["Violence", "Crime scene images (blurred)"], es: ["Violencia", "Imágenes de escena del crimen (difuminadas)"] },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Okafor. Pell's Paint and Oil, Quay Street, Grenford. Walter Pell, seventy one, dead on his own shop floor. His wife Agnes was found upstairs, badly hurt, still unconscious. The cash box under their bed is empty. No broken glass, no forced lock. Somebody came to that door at dawn and somebody opened it. Work the shop, then the street. Whoever touched that money left something of themselves behind. They always do.",
    es: "Buenos días, detective. Okafor. Pinturas y Aceites Pell, calle Quay, Grenford. Walter Pell, setenta y un años, muerto en el piso de su propia tienda. A su esposa Agnes la hallaron arriba, malherida y todavía inconsciente. La caja de dinero que guardaban bajo la cama está vacía. Ni vidrios rotos ni cerraduras forzadas. Alguien llegó a esa puerta al amanecer y alguien la abrió. Trabaje la tienda y luego la calle. Quien tocó ese dinero dejó algo de sí mismo. Siempre pasa."
  },
  goodLine: { en: "Jamie and Connor Tarrant charged. Case closed.", es: "Jamie y Connor Tarrant acusados. Caso cerrado." },

  evidence: {
    ev_report: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "First officer's report", es: "Informe del primer agente" },
      text: { en: "GRENFORD POLICE · FIRST OFFICER'S REPORT\n\nLocation: Pell's Paint & Oil, 9 Quay Street\nCalled in: Saturday 07:52, by Toby Rand, 19, shop assistant\n\nOn arrival: shop door closed but not locked.\nWalter Pell, 71, owner: on the floor behind the counter, in pyjamas and dressing gown. Pronounced dead 08:10.\nAgnes Pell, 69: upstairs in the bedroom of the flat above the shop, unconscious, head injuries. Taken to Grenford General.\n\nCash box from under the bed: open and empty.\nNo damage to any door or window.", es: "POLICÍA DE GRENFORD · INFORME DEL PRIMER AGENTE\n\nLugar: Pinturas y Aceites Pell, calle Quay 9\nAviso: sábado 07:52, por Toby Rand, 19 años, ayudante de la tienda\n\nAl llegar: puerta de la tienda cerrada pero sin llave.\nWalter Pell, 71, dueño: en el piso detrás del mostrador, en pijama y bata. Declarado muerto a las 08:10.\nAgnes Pell, 69: arriba, en el dormitorio del departamento sobre la tienda, inconsciente, con lesiones en la cabeza. Trasladada al Hospital General de Grenford.\n\nCaja de dinero de debajo de la cama: abierta y vacía.\nSin daños en puertas ni ventanas." } },
    ev_scene: { ch: 1, kind: "image", media: "shop.jpg", level: 2,
      name: { en: "Shop floor", es: "Piso de la tienda" },
      text: { en: "Walter Pell lies behind the counter under a sheet. He was struck several times on the head. A stool is knocked over and a paint tin has rolled into the aisle. The till drawer is shut.", es: "Walter Pell yace detrás del mostrador bajo una sábana. Recibió varios golpes en la cabeza. Hay un banco volcado y una lata de pintura rodó al pasillo. El cajón de la caja registradora está cerrado." },
      alt: { en: "A covered shape on the floor behind a shop counter. Evidence markers beside a fallen stool and a paint tin. Shelves of paint tins on every wall.", es: "Una forma cubierta en el piso detrás del mostrador. Marcadores de evidencia junto a un banco caído y una lata de pintura. Estantes con latas de pintura en todas las paredes." },
      hidden: { en: "The till still holds the 100 float in coins and small notes. Whoever did this walked past it. They knew the real money was upstairs.", es: "La caja registradora todavía tiene el fondo de 100 en monedas y billetes chicos. Quien hizo esto pasó de largo. Sabía que el dinero de verdad estaba arriba." } },
    ev_door: { ch: 1, kind: "doc", level: 0,
      name: { en: "Scene examiner's notes: front door", es: "Notas del perito: puerta principal" },
      text: { en: "SCENE EXAMINATION · FRONT DOOR\n\nBolts, top and bottom: drawn back from inside. No marks.\nLock: Walter Pell's keys still in it, on the inside.\nGlass panel: intact.\nBack door: bolted from inside, untouched.\n\nConclusion: the front door was opened from inside, by someone holding the keys.", es: "EXAMEN DE ESCENA · PUERTA PRINCIPAL\n\nCerrojos, arriba y abajo: corridos desde adentro. Sin marcas.\nCerradura: las llaves de Walter Pell siguen puestas, por dentro.\nPanel de vidrio: intacto.\nPuerta trasera: con cerrojo por dentro, intacta.\n\nConclusión: la puerta principal se abrió desde adentro, por alguien que tenía las llaves." } },
    ev_cashbox: { ch: 1, kind: "image", media: "cashbox.jpg", level: 0,
      name: { en: "Cash box and inner tray", es: "Caja de dinero y bandeja interior" },
      text: { en: "A grey steel cash box the Pells kept under their bed upstairs. Found open and empty on the bedroom floor. The inner coin tray was lifted out and dropped beside it. You can only reach that tray by opening the box.", es: "Una caja de acero gris que los Pell guardaban bajo la cama, arriba. Hallada abierta y vacía en el piso del dormitorio. La bandeja interior de monedas fue sacada y tirada al lado. Esa bandeja solo se alcanza abriendo la caja." },
      hidden: { en: "Under a flashlight held low, a greasy print shows on the smooth underside of the tray, right where a thumb presses to lift it out.", es: "Con una linterna a ras, se ve una huella grasosa en la parte de abajo de la bandeja, justo donde un pulgar empuja para sacarla." },
      lab: { secs: 40, result: { en: "LAB: one clear print, a right thumb, left in sweat on the underside of the tray. Not Walter's, not Agnes's, not the assistant Toby Rand's. No match in the national database: whoever left it has never had prints taken. Marcus Webb is on file from an old conviction, and his prints do not match.", es: "LAB: una huella clara, un pulgar derecho, dejada con sudor en la parte inferior de la bandeja. No es de Walter, ni de Agnes, ni del ayudante Toby Rand. Sin coincidencias en la base nacional: a quien la dejó nunca le han tomado las huellas. Marcus Webb está registrado por una condena antigua, y sus huellas no coinciden." } } },
    ev_masks: { ch: 1, kind: "image", media: "masks.jpg", level: 0,
      name: { en: "Two masks made from tights", es: "Dos máscaras hechas con medias" },
      text: { en: "Found in a wheelie bin in the alley behind the shop. Each is one leg of a pair of black tights, cut to length and knotted at the top, with eye holes cut with scissors. Somebody made these before they came. Sent for DNA; the lab backlog is three weeks.", es: "Halladas en un contenedor del callejón detrás de la tienda. Cada una es una pierna de unas medias negras, cortada a la medida y anudada arriba, con agujeros para los ojos hechos con tijera. Alguien las preparó antes de venir. Enviadas a ADN; el laboratorio tiene tres semanas de atraso." },
      hidden: { en: "The feet have been cut off both legs. Neither foot is in the bin.", es: "A las dos piernas les cortaron los pies. Ninguno de los pies está en el contenedor." } },
    ev_bar: { ch: 1, kind: "doc", level: 1,
      name: { en: "Pry bar from the canal path", es: "Barreta del camino del canal" },
      text: { en: "EXHIBIT 7\n\nItem: steel pry bar, 45 cm, one flattened end\nFound: in the reeds beside the canal path, 300 m from the back of the shop, 09:40\nCondition: wet, half in the water\n\nVisible: dark staining at the flattened end.", es: "EVIDENCIA 7\n\nObjeto: barreta de acero, 45 cm, un extremo aplanado\nHallada: entre los juncos junto al camino del canal, a 300 m de la parte trasera de la tienda, 09:40\nEstado: mojada, medio sumergida\n\nVisible: manchas oscuras en el extremo aplanado." },
      lab: { secs: 30, result: { en: "LAB: the staining is Walter Pell's blood. The canal water destroyed any prints. The pathologist confirms the flattened end matches his head injuries.", es: "LAB: las manchas son sangre de Walter Pell. El agua del canal borró cualquier huella. El patólogo confirma que el extremo aplanado coincide con sus lesiones en la cabeza." } } },
    ev_agnes: { ch: 1, kind: "statement", level: 0,
      name: { en: "Agnes Pell, from her hospital bed", es: "Agnes Pell, desde la cama del hospital" },
      text: { en: "Grenford General, ward 6. Agnes Pell woke briefly at 11:20, nurse present:\n\n\"Someone knocked at the shop. Early, still dark. Walter said 'that'll be the decorators' and went down in his dressing gown. Then voices. Young. Two of them. Then someone in the bedroom doorway with no face. That's all.\"\n\nShe drifted back to sleep. Doctors doubt she will remember more.", es: "Hospital General de Grenford, sala 6. Agnes Pell despertó un momento a las 11:20, con una enfermera presente:\n\n\"Alguien tocó en la tienda. Temprano, todavía oscuro. Walter dijo 'deben ser los pintores' y bajó en bata. Después voces. Jóvenes. Dos. Después alguien en la puerta del dormitorio sin cara. Eso es todo.\"\n\nVolvió a dormirse. Los médicos dudan que recuerde más." } },
    ev_doreen: { ch: 1, kind: "statement", level: 0,
      name: { en: "Bakery driver's statement", es: "Declaración de la repartidora de pan" },
      text: { en: "Doreen Platt, 58, driver for Ashby's Bakery:\n\n\"07:12, it's on my delivery tablet. I was dropping bread at the café two doors down. Two young men came out of Pell's door, quick, heads down. They walked to the corner, then they ran, down the alley toward the canal. The taller one had a brown jacket. The shorter one a grey hoodie with the hood up. Twenties. I didn't get a proper look at their faces.\"", es: "Doreen Platt, 58, repartidora de la Panadería Ashby:\n\n\"A las 07:12, está en mi tablet de entregas. Estaba dejando pan en el café de al lado. Dos hombres jóvenes salieron por la puerta de Pell, rápido, cabizbajos. Caminaron hasta la esquina y ahí corrieron, por el callejón hacia el canal. El más alto llevaba una chaqueta café. El más bajo, una sudadera gris con la capucha puesta. Veintitantos años. No les vi bien la cara.\"" } },
    ev_ledger: { ch: 1, kind: "doc", level: 0,
      name: { en: "Trade account book", es: "Libro de cuentas de clientes" },
      text: { en: "PELL'S PAINT & OIL · TRADE ACCOUNTS\n\nInside cover, in Walter's hand: \"Trade: Saturdays I open from 7 if you knock. W.P.\"\n\nOverdue:\n  Tarrant J. & C. (decorating)   240.00\n    Note, two weeks ago: NO MORE CREDIT. Told them to their faces. J. very angry.\n  Webb M. (former driver)   says owed 600 wages\n    Note: solicitor's letter received. Not paying.\n\nFriday takings: 1,140 cash, incl. 6 tins Harbour Green mixed to order, paid cash.\nKept in the box upstairs for Monday's bank run.", es: "PINTURAS Y ACEITES PELL · CUENTAS DE CLIENTES\n\nTapa interior, con letra de Walter: \"Clientes del oficio: los sábados abro desde las 7 si tocan. W.P.\"\n\nAtrasados:\n  Tarrant J. y C. (pintores)   240.00\n    Nota, hace dos semanas: NO MÁS CRÉDITO. Se lo dije en la cara. J. muy enojado.\n  Webb M. (ex chofer)   dice que se le deben 600 de sueldo\n    Nota: recibí carta del abogado. No pago.\n\nVentas del viernes: 1,140 en efectivo, incl. 6 latas de Verde Puerto preparadas a pedido, pagadas en efectivo.\nGuardado en la caja de arriba para el depósito del lunes." } },
    ev_timecard: { ch: 1, kind: "doc", level: 0,
      name: { en: "Marcus Webb's shift record", es: "Registro de turno de Marcus Webb" },
      text: { en: "HARROW LOGISTICS · KELBY DEPOT\nShift record: Webb, Marcus · picker, nights\n\nFri 21:56  clock in\nSat 02:00 to 02:30  break (canteen till receipt 02:07)\nSat 08:04  clock out\n\nGate camera: his car in at 21:51, out at 08:09.\nKelby to Grenford: 40 minutes by car.\n\nSupervisor: \"Marcus was on the loading bay with me all night. We were two men short.\"", es: "HARROW LOGISTICS · CENTRO DE KELBY\nRegistro de turno: Webb, Marcus · preparador, turno noche\n\nVie 21:56  entrada\nSáb 02:00 a 02:30  descanso (ticket del comedor 02:07)\nSáb 08:04  salida\n\nCámara del portón: su auto entra a las 21:51 y sale a las 08:09.\nDe Kelby a Grenford: 40 minutos en auto.\n\nSupervisor: \"Marcus estuvo en el andén de carga conmigo toda la noche. Nos faltaban dos personas.\"" } },
    ev_cell: { ch: 2, kind: "doc", level: 0,
      name: { en: "Phone location data", es: "Datos de ubicación de teléfonos" },
      text: { en: "PHONE LOCATION DATA · Saturday 05:00 to 09:30\n\nJamie Tarrant's phone:\n  05:00 to 09:30  mast covering Brook Road (Kayla Dunn's flat). No movement.\n  Screen not unlocked until 09:34.\n\nConnor Tarrant's phone:\n  06:40  mast covering Canal Street (the brothers' flat)\n  06:51 to 07:19  mast covering Quay Street (Pell's shop)\n  07:31  back on Canal Street", es: "DATOS DE UBICACIÓN · sábado 05:00 a 09:30\n\nTeléfono de Jamie Tarrant:\n  05:00 a 09:30  antena que cubre Brook Road (departamento de Kayla Dunn). Sin movimiento.\n  Pantalla sin desbloquear hasta las 09:34.\n\nTeléfono de Connor Tarrant:\n  06:40  antena que cubre la calle Canal (departamento de los hermanos)\n  06:51 a 07:19  antena que cubre la calle Quay (tienda Pell)\n  07:31  de vuelta en la calle Canal" } },
    ev_kayla: { ch: 2, kind: "statement", level: 0,
      name: { en: "Kayla Dunn's second statement", es: "Segunda declaración de Kayla Dunn" },
      text: { en: "Kayla Dunn, 23, Jamie Tarrant's girlfriend:\n\n\"I said he was with me all night. He wasn't. He got up at half five and went out. He left his phone on the bedside table, and Jamie never goes anywhere without his phone. He came back at quarter to eight, white as a sheet, and stuffed his brown jacket in a carrier bag. He said if anyone asks, he was here. I watched from the window: he put the bag in the clothes bank on Mill Lane. And last week a pair of my black tights went missing from my drawer.\"", es: "Kayla Dunn, 23, novia de Jamie Tarrant:\n\n\"Dije que estuvo conmigo toda la noche. No es cierto. Se levantó a las cinco y media y salió. Dejó el teléfono en la mesa de noche, y Jamie no va a ningún lado sin su teléfono. Volvió a las ocho menos cuarto, pálido, y metió su chaqueta café en una bolsa del súper. Me dijo que si alguien preguntaba, él estuvo aquí. Lo vi por la ventana: dejó la bolsa en el contenedor de ropa de Mill Lane. Y la semana pasada me faltaron unas medias negras del cajón.\"" } },
    ev_jacket: { ch: 2, kind: "image", media: "jacket.jpg", level: 0,
      name: { en: "Brown jacket from the clothes bank", es: "Chaqueta café del contenedor de ropa" },
      text: { en: "Recovered from the charity clothes bank on Mill Lane, inside a supermarket carrier bag. A man's brown corduroy jacket, size L. Kayla Dunn identifies it as Jamie's.", es: "Recuperada del contenedor de ropa benéfico de Mill Lane, dentro de una bolsa del súper. Chaqueta café de pana de hombre, talla L. Kayla Dunn la reconoce como de Jamie." },
      hidden: { en: "In the inside pocket: two small cut-off feet of black tights, rolled together.", es: "En el bolsillo interior: dos pequeños pies cortados de medias negras, enrollados juntos." } },
    ev_cash: { ch: 2, kind: "doc", level: 0,
      name: { en: "Search of the brothers' flat", es: "Registro del departamento de los hermanos" },
      text: { en: "SEARCH RECORD · 14 Canal Street, flat 2\n\nKitchen, inside a cereal box: 480 in notes, rolled with a hair tie.\nConnor Tarrant's explanation: \"Cash job. Painting a fence.\"\nBank records: both brothers overdrawn. Jamie's last pay was three weeks ago.", es: "ACTA DE REGISTRO · calle Canal 14, depto. 2\n\nCocina, dentro de una caja de cereal: 480 en billetes, enrollados con una liga de pelo.\nExplicación de Connor Tarrant: \"Un trabajo en efectivo. Pintar una cerca.\"\nRegistros bancarios: los dos hermanos en sobregiro. Jamie cobró por última vez hace tres semanas." },
      hidden: { en: "Two of the notes carry smudges of fresh green paint. The same shade as the Harbour Green that Walter mixed and sold for cash on Friday.", es: "Dos billetes tienen manchas de pintura verde fresca. El mismo tono que el Verde Puerto que Walter preparó y vendió en efectivo el viernes." } },
    ev_tenprints: { ch: 2, kind: "doc", level: 0,
      name: { en: "The brothers' fingerprint forms", es: "Fichas dactilares de los hermanos" },
      text: { en: "CUSTODY SUITE · FINGERPRINT FORMS\n\nTaken on arrest, Saturday 16:20.\nTarrant, James (Jamie), 24: ten prints and palms\nTarrant, Connor, 20: ten prints and palms\n\nSent to the fingerprint bureau for comparison with the cash box tray.", es: "ÁREA DE DETENCIÓN · FICHAS DACTILARES\n\nTomadas al arresto, sábado 16:20.\nTarrant, James (Jamie), 24: diez dedos y palmas\nTarrant, Connor, 20: diez dedos y palmas\n\nEnviadas a la oficina de huellas para comparar con la bandeja de la caja." },
      lab: { secs: 40, result: { en: "LAB: the print on the cash box tray is the right thumb of James Tarrant. Fourteen matching ridge details, no differences. Connor Tarrant's prints do not match. The tray sits inside a box kept under the Pells' bed: there is no innocent way to touch it.", es: "LAB: la huella de la bandeja es el pulgar derecho de James Tarrant. Catorce detalles de crestas coinciden, sin diferencias. Las huellas de Connor Tarrant no coinciden. La bandeja está dentro de una caja guardada bajo la cama de los Pell: no hay forma inocente de tocarla." } } },
    ev_connor: { ch: 2, kind: "statement", level: 0,
      name: { en: "Connor Tarrant's statement", es: "Declaración de Connor Tarrant" },
      text: { en: "Connor Tarrant, 20, under caution:\n\n\"It was Jamie's idea. Pell cut us off and Jamie said the old man kept the week's money under his bed. He said Pell opens up early for decorators if you knock. We made the masks at Kayla's the night before. Pell opened the door and Jamie had the bar. I didn't know he'd use it like that. I went up the stairs after him. Mrs. Pell came out. Jamie emptied the box. I never touched anyone.\"", es: "Connor Tarrant, 20, bajo advertencia legal:\n\n\"Fue idea de Jamie. Pell nos cortó el crédito y Jamie dijo que el viejo guardaba el dinero de la semana bajo la cama. Dijo que Pell abre temprano a los pintores si tocas. Hicimos las máscaras en lo de Kayla la noche anterior. Pell abrió la puerta y Jamie tenía la barreta. No sabía que la iba a usar así. Subí las escaleras detrás de él. La señora Pell salió. Jamie vació la caja. Yo no toqué a nadie.\"" } }
  },

  locations: [
    { id: "shop", ch: 1, img: "shop.jpg", level: 2, name: { en: "Pell's Paint & Oil, shop floor", es: "Pinturas y Aceites Pell, la tienda" },
      actions: [
        { label: { en: "Photograph the shop floor", es: "Fotografiar la tienda" }, gives: ["ev_scene"] },
        { label: { en: "Examine the front door", es: "Examinar la puerta principal" }, gives: ["ev_door"] },
        { label: { en: "Read the book on the counter", es: "Leer el libro del mostrador" }, gives: ["ev_ledger"] } ] },
    { id: "upstairs", ch: 1, img: "cashbox.jpg", hideImg: true, name: { en: "The flat upstairs", es: "El departamento de arriba" },
      actions: [
        { label: { en: "Check the kitchen", es: "Revisar la cocina" }, note: { en: "Two cups on the draining board. Nothing disturbed, nothing taken.", es: "Dos tazas en el escurridor. Nada revuelto, nada robado." } },
        { label: { en: "Search the bedroom", es: "Registrar el dormitorio" }, gives: ["ev_cashbox"] } ] },
    { id: "street", ch: 1, img: "cover.jpg", name: { en: "Quay Street", es: "Calle Quay" },
      note: { en: "A bakery van is parked outside the café, hazard lights on.", es: "Una camioneta de panadería está estacionada frente al café, con las intermitentes puestas." },
      actions: [ { label: { en: "Talk to the bakery van driver", es: "Hablar con la repartidora de pan" }, gives: ["ev_doreen"], meet: "doreen" } ] },
    { id: "alley", ch: 1, img: "masks.jpg", hideImg: true, name: { en: "Back alley and canal path", es: "Callejón y camino del canal" },
      actions: [
        { label: { en: "Search the bins", es: "Revisar los contenedores" }, gives: ["ev_masks"] },
        { label: { en: "Follow the route the two men ran", es: "Seguir la ruta por donde corrieron" }, gives: ["ev_bar"], needs: ["ev_doreen"] } ] },
    { id: "depot", ch: 1, name: { en: "Harrow Logistics, Kelby depot", es: "Harrow Logistics, centro de Kelby" },
      actions: [ { label: { en: "Check Marcus Webb's shift", es: "Revisar el turno de Marcus Webb" }, gives: ["ev_timecard"], needs: ["ev_ledger"] } ] },
    { id: "flat", ch: 2, name: { en: "The Tarrant brothers' flat, 14 Canal Street", es: "Departamento de los Tarrant, calle Canal 14" },
      actions: [
        { label: { en: "Search the kitchen", es: "Registrar la cocina" }, gives: ["ev_cash"] },
        { label: { en: "Open Jamie's wardrobe", es: "Abrir el armario de Jamie" }, note: { en: "Jeans and work clothes. One empty hanger, and a hook where a jacket usually hangs.", es: "Jeans y ropa de trabajo. Un gancho vacío, y un colgador donde suele ir una chaqueta." } } ] },
    { id: "records", ch: 2, name: { en: "Phone company (records request)", es: "Compañía telefónica (solicitud de registros)" },
      actions: [ { label: { en: "Request location data for both brothers", es: "Pedir la ubicación de los teléfonos de ambos hermanos" }, gives: ["ev_cell"] } ] },
    { id: "millane", ch: 2, img: "jacket.jpg", hideImg: true, name: { en: "Clothes bank, Mill Lane", es: "Contenedor de ropa, Mill Lane" },
      actions: [ { label: { en: "Have the clothes bank opened", es: "Hacer abrir el contenedor de ropa" }, gives: ["ev_jacket"], needs: ["ev_kayla"] } ] },
    { id: "custody", ch: 2, name: { en: "Custody suite", es: "Área de detención" },
      actions: [ { label: { en: "Arrest the brothers and take their prints", es: "Arrestar a los hermanos y tomarles las huellas" }, gives: ["ev_tenprints"], needs: ["ev_kayla"] } ] }
  ],

  people: {
    marcus: { ch: 1, img: "marcus.jpg", loops: { calm: "marcus_calm.mp4", nervous: "marcus_nervous.mp4" }, voice: "rounded", name: "Marcus Webb", age: 45,
      role: { en: "Former delivery driver for the shop", es: "Ex chofer de reparto de la tienda" },
      persona: "Marcus Webb, 45, former delivery driver for Pell's Paint & Oil, now on night shifts at a warehouse. Gruff, tired, bitter about money, but honest. You did not kill anyone. You are touchy about an old theft conviction from eight years ago and would rather not bring it up.",
      story: "Walter Pell let you go three months ago after a row about overtime. You say he owes you 600 in wages and you had a solicitor send a letter. On Friday night you clocked in at Harrow Logistics in Kelby at 21:56 and clocked out at 08:04 on Saturday; your supervisor worked beside you on the loading bay all night. Kelby is 40 minutes from Grenford. You liked Agnes; she used to slip you a sandwich.",
      deny: "Do not volunteer your old conviction unless the detective raises prints or records. You have nothing else to hide. Offer the clock-in records and your supervisor's name.",
      composure: 85,
      secrets: [
        { id: "s_marcus_record", on: ["ev_cashbox", "ev_timecard"],
          brief: "You admit your prints are on file because of a theft conviction eight years ago, stealing from a van you drove. You say you have been straight since, and that your shift record shows where you were.",
          line: { en: "Yeah, my prints are on file. Eight years ago I nicked from a van I was driving. I did my time and I've been straight since. Check the box all you like. It isn't mine.", es: "Sí, mis huellas están registradas. Hace ocho años robé de una camioneta que manejaba. Cumplí y desde entonces ando derecho. Revise la caja todo lo que quiera. No es mía." } }
      ],
      quick: [
        { q: { en: "Why did you fall out with Walter?", es: "¿Por qué se peleó con Walter?" }, a: { en: "Overtime. I did the Saturday runs for a year and he never paid them. I asked, he sacked me. He owes me six hundred.", es: "Horas extra. Hice los repartos del sábado un año entero y nunca me los pagó. Le reclamé y me echó. Me debe seiscientos." } },
        { q: { en: "Where were you early on Saturday?", es: "¿Dónde estuvo el sábado temprano?" }, a: { en: "Loading bay at Harrow, Kelby. Ten till eight, clocked in and out. Ask my supervisor, we were two men short and he never left my side.", es: "En el andén de carga de Harrow, en Kelby. De diez a ocho, con entrada y salida marcadas. Pregúntele a mi supervisor, nos faltaban dos y no se me despegó." } },
        { q: { en: "Who else had trouble with Walter?", es: "¿Quién más tenía problemas con Walter?" }, a: { en: "Half the decorators in town ran tabs with him. He'd cut you off and write it in that book of his. Those Tarrant lads were always behind.", es: "La mitad de los pintores del pueblo le debían. Te cortaba el crédito y lo anotaba en su libro. Esos chicos Tarrant siempre andaban atrasados." } }
      ] },
    doreen: { ch: 1, hidden: true, img: "doreen.jpg", loops: { calm: "doreen_calm.mp4", nervous: "doreen_nervous.mp4" }, voice: "glassy", name: "Doreen Platt", age: 58,
      role: { en: "Bakery delivery driver", es: "Repartidora de panadería" },
      persona: "Doreen Platt, 58, has driven the early bread round for Ashby's Bakery for twenty years. Brisk, practical, proud of being exact. She will not guess about faces.",
      story: "At 07:12 on Saturday, by your delivery tablet, you were dropping bread at the café two doors from Pell's. Two young men came out of Pell's door, heads down, walked to the corner, then ran down the alley toward the canal. The taller wore a brown jacket, the shorter a grey hoodie with the hood up. Both in their twenties. You did not see their faces clearly. Walter often had decorators knocking early on Saturdays.",
      deny: "You did not see faces and you will not pick anyone out. You have nothing to hide.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What did you see?", es: "¿Qué vio?" }, a: { en: "Two lads out of Pell's door at twelve past seven. Heads down, walking quick, then running once they hit the corner. Toward the alley and the canal.", es: "Dos muchachos saliendo de lo de Pell a las siete y doce. Cabizbajos, caminando rápido, y corriendo en cuanto llegaron a la esquina. Hacia el callejón y el canal." } },
        { q: { en: "Describe them.", es: "Descríbalos." }, a: { en: "Taller one, brown jacket, corduroy maybe. Shorter one, grey hoodie, hood up. Young. Twenties. I won't swear to faces, love, I was carrying trays.", es: "El más alto, chaqueta café, de pana tal vez. El más bajo, sudadera gris, con capucha. Jóvenes. Veintitantos. No voy a jurar caras, corazón, iba cargando bandejas." } },
        { q: { en: "Is it unusual to see people at Pell's that early?", es: "¿Es raro ver gente en lo de Pell tan temprano?" }, a: { en: "Not on a Saturday. Walter opens up for the decorators if they knock. They buy their paint before a job. Everyone knows that.", es: "No los sábados. Walter les abre a los pintores si tocan. Compran la pintura antes de un trabajo. Todo el mundo lo sabe." } }
      ] },
    kayla: { ch: 2, img: "kayla.jpg", loops: { calm: "kayla_calm.mp4", nervous: "kayla_nervous.mp4" }, voice: "airy", name: "Kayla Dunn", age: 23,
      role: { en: "Jamie Tarrant's girlfriend", es: "Novia de Jamie Tarrant" },
      persona: "Kayla Dunn, 23, works at a nail bar. Loyal to Jamie out of habit and fear, defensive, tired of his temper. You did not take part in anything and did not know what he planned.",
      story: "Jamie stayed at your flat on Brook Road on Friday night and you both slept till nine. He was with you the whole time.",
      deny: "At first insist Jamie was with you all night. Do not mention the jacket, the clothes bank, the missing tights or the phone left on the bedside table until you are shown proof.",
      composure: 70,
      secrets: [
        { id: "s_kayla_truth", on: ["ev_masks", "ev_cell"], gives: ["ev_kayla"],
          brief: "You break. You admit Jamie left at half past five without his phone, came back at a quarter to eight pale and shaking, put his brown jacket in a carrier bag and dropped it in the clothes bank on Mill Lane, and told you to say he was home. A pair of your black tights went missing last week. You are frightened of him.",
          line: { en: "He wasn't here. He went out at half five and left his phone on purpose. He came back at quarter to eight and threw his jacket in the clothes bank. He told me to say he was home. And my black tights went missing last week. I thought I was going mad.", es: "No estuvo aquí. Salió a las cinco y media y dejó el teléfono a propósito. Volvió a las ocho menos cuarto y tiró su chaqueta al contenedor de ropa. Me dijo que dijera que estuvo en casa. Y la semana pasada me faltaron unas medias negras. Pensé que me estaba volviendo loca." } }
      ],
      quick: [
        { q: { en: "Where was Jamie on Friday night?", es: "¿Dónde estuvo Jamie el viernes en la noche?" }, a: { en: "With me. At mine. We watched something and went to sleep and woke up at nine. I've already told the other officer.", es: "Conmigo. En mi casa. Vimos algo, nos dormimos y despertamos a las nueve. Ya se lo dije al otro agente." } },
        { q: { en: "Does Jamie own a brown jacket?", es: "¿Jamie tiene una chaqueta café?" }, a: { en: "Loads of people have brown jackets. Why are you asking me about clothes?", es: "Mucha gente tiene chaquetas cafés. ¿Por qué me pregunta por ropa?" } },
        { q: { en: "How does Jamie get on with his brother?", es: "¿Cómo se lleva Jamie con su hermano?" }, a: { en: "Connor does whatever Jamie says. Always has. Jamie's the one with the ideas.", es: "Connor hace lo que Jamie diga. Siempre fue así. Jamie es el de las ideas." } }
      ] },
    connor: { ch: 2, img: "connor.jpg", loops: { calm: "connor_calm.mp4", nervous: "connor_nervous.mp4" }, voice: "buttery", name: "Connor Tarrant", age: 20,
      role: { en: "Decorator's labourer, Jamie's younger brother", es: "Ayudante de pintor, hermano menor de Jamie" },
      persona: "Connor Tarrant, 20, casual decorator's labourer, younger brother of Jamie. Jittery, mumbles, says 'I dunno' a lot, pulls at his sleeves. You idolise and fear your brother. You are guilty: you went into Pell's shop with Jamie, masked, and went upstairs for the cash box, but you will not volunteer that. You did not strike anyone.",
      story: "You were asleep at the flat on Canal Street, alone, until about ten. Jamie was at Kayla's. The 480 in the cereal box is from a cash job painting a fence.",
      deny: "Deny being on Quay Street, the masks, the pry bar and the money. Say you have not been in Pell's shop since he cut off your credit.",
      composure: 65,
      secrets: [
        { id: "s_connor_out", on: ["ev_cell"],
          brief: "Faced with your phone on the mast by the shop, you admit you went out early, but claim you could not sleep and only walked along the canal. You never went near the shop.",
          line: { en: "OK. OK, I went out. I couldn't sleep. I walked down the canal, that's all. I didn't go near the shop. I swear.", es: "Está bien. Está bien, salí. No podía dormir. Caminé por el canal, nada más. No me acerqué a la tienda. Lo juro." } },
        { id: "s_connor_end", needs: ["s_connor_out"], on: ["ev_tenprints", "ev_jacket", "ev_kayla"], gives: ["ev_connor"],
          brief: "You crack. You say it was all Jamie's idea: Pell had cut them off, Jamie knew about the money under the bed and that Pell opened early for decorators. You made the masks the night before. Jamie had the bar and used it; you followed him upstairs; Jamie emptied the box. You insist you never touched anyone.",
          line: { en: "Stop. It was Jamie. All of it was Jamie's idea. He said the old man would open up if we said we were decorators. He had the bar. I never touched anybody, I swear on our mum.", es: "Basta. Fue Jamie. Todo fue idea de Jamie. Dijo que el viejo abriría si decíamos que éramos pintores. Él tenía la barreta. Yo no toqué a nadie, lo juro por nuestra madre." } }
      ],
      quick: [
        { q: { en: "Where were you early on Saturday?", es: "¿Dónde estaba el sábado temprano?" }, a: { en: "In bed. At ours. On my own, Jamie stops at Kayla's. I got up about ten. I dunno what else to tell you.", es: "En la cama. En nuestra casa. Solo, Jamie se queda donde Kayla. Me levanté como a las diez. No sé qué más decirle." } },
        { q: { en: "Where did the 480 come from?", es: "¿De dónde salieron los 480?" }, a: { en: "Fence job. Cash. Some bloke off the estate. I dunno his name.", es: "Un trabajo de una cerca. En efectivo. Un tipo del barrio. No sé cómo se llama." } },
        { q: { en: "Did you know Walter Pell?", es: "¿Conocía a Walter Pell?" }, a: { en: "Everyone knows Pell. We bought our paint there. He stopped our tab. Jamie was proper fuming.", es: "Todos conocen a Pell. Comprábamos la pintura ahí. Nos cortó el crédito. Jamie estaba furioso." } }
      ] },
    jamie: { ch: 2, img: "jamie.jpg", loops: { calm: "jamie_calm.mp4", nervous: "jamie_nervous.mp4" }, voice: "rounded", name: "Jamie Tarrant", age: 24,
      role: { en: "Decorator, Connor's older brother", es: "Pintor, hermano mayor de Connor" },
      persona: "Jamie Tarrant, 24, self-employed decorator, older brother of Connor. Cocky, cold, smirks, answers in as few words as possible and turns questions back on the detective. You are guilty: you planned the robbery, struck Walter Pell with the pry bar and emptied the cash box. You will never confess.",
      story: "You spent Friday night at your girlfriend Kayla Dunn's flat on Brook Road and did not leave until after nine. Your phone will show it. You have bought paint at Pell's for two years.",
      deny: "Deny everything: leaving Kayla's, the jacket, the masks, the bar, the money. Blame Kayla's mood and your brother's nerves.",
      composure: 90,
      secrets: [
        { id: "s_jamie_alibi", on: ["ev_kayla", "ev_jacket"],
          brief: "You sneer that Kayla is angry with you and would say anything, and that half the town owns a brown jacket. Underneath you are shaken.",
          line: { en: "Kayla's got the hump with me. She'd say anything. And half this town owns a brown jacket. Try harder.", es: "Kayla está enojada conmigo. Diría cualquier cosa. Y medio pueblo tiene una chaqueta café. Esfuércese más." } },
        { id: "s_jamie_print", needs: ["s_jamie_alibi"], on: ["ev_tenprints"],
          brief: "Faced with your thumb on the tray, you claim you must have touched the box some other time, buying paint. The detective knows the box was kept under the bed upstairs. You stop talking and ask for a solicitor.",
          line: { en: "I've been in that shop a hundred times. Must've touched it buying paint. ... No. I'm done. Get me a solicitor.", es: "He estado en esa tienda cien veces. La habré tocado comprando pintura. ... No. Se acabó. Tráiganme un abogado." } }
      ],
      quick: [
        { q: { en: "Where were you on Saturday morning?", es: "¿Dónde estaba el sábado en la mañana?" }, a: { en: "Kayla's. In bed. Check my phone, it never left her flat.", es: "Donde Kayla. En la cama. Revise mi teléfono, nunca salió de su departamento." } },
        { q: { en: "Walter Pell cut off your credit.", es: "Walter Pell le cortó el crédito." }, a: { en: "So? I'd have paid him. Old man was tight. Doesn't mean anything.", es: "¿Y? Le iba a pagar. El viejo era tacaño. Eso no significa nada." } },
        { q: { en: "Did you know where the Pells kept their money?", es: "¿Sabía dónde guardaban el dinero los Pell?" }, a: { en: "How would I know that? I buy paint. I don't go upstairs.", es: "¿Cómo lo voy a saber? Compro pintura. No subo al piso de arriba." } }
      ] }
  },

  dispatch: [
    { id: "d_tip", when: { started: true }, delay: 40, from: "Sgt. Okafor",
      text: { en: "Fingerprint bureau says they will fast track anything from that flat. People who empty a cash box do it with bare hands. Find what they handled and send it in.", es: "La oficina de huellas dice que dará prioridad a todo lo de ese departamento. Quien vacía una caja de dinero lo hace con las manos desnudas. Encuentre lo que tocaron y mándelo." } },
    { id: "d_hospital", when: { started: true }, delay: 90, from: { en: "Grenford General Hospital", es: "Hospital General de Grenford" }, gives: ["ev_agnes"],
      text: { en: "Mrs. Pell woke for a few minutes. Our nurse wrote down what she said. She is asleep again and very weak. Statement attached.", es: "La señora Pell despertó unos minutos. Nuestra enfermera anotó lo que dijo. Está dormida otra vez y muy débil. Declaración adjunta." } },
    { id: "d_ch2", when: { ch: 2 }, delay: 15, from: "Sgt. Okafor",
      text: { en: "The Tarrant brothers from Walter's book. Patrol knocked this morning. Connor says he was asleep at home alone. Jamie says he spent the night at his girlfriend Kayla Dunn's. Neither has ever been printed. Interesting, that.", es: "Los hermanos Tarrant del libro de Walter. La patrulla tocó esta mañana. Connor dice que dormía solo en su casa. Jamie dice que pasó la noche donde su novia, Kayla Dunn. A ninguno le han tomado huellas nunca. Interesante." } },
    { id: "d_bureau", when: { labDone: "ev_tenprints" }, delay: 3, from: { en: "Fingerprint bureau", es: "Oficina de huellas" },
      text: { en: "Comparison done. The thumb on the cash box tray is Jamie Tarrant's right thumb. Fourteen points, no differences. We would stand behind that in any court.", es: "Comparación lista. El pulgar de la bandeja es el pulgar derecho de Jamie Tarrant. Catorce puntos, sin diferencias. Lo sostendríamos ante cualquier tribunal." } },
    { id: "d_cps", when: { solved: 6 }, delay: 20, from: { en: "Prosecutor's office", es: "Fiscalía" },
      text: { en: "I have read the board. Give me who, why, the weapon and how they got through that door, and I will charge today.", es: "Leí el tablero. Tráigame quiénes, por qué, el arma y cómo pasaron esa puerta, y presento cargos hoy." } }
  ],

  deductions: [
    { id: 1, ch: 1, q: { en: "How did the attackers get in?", es: "¿Cómo entraron los atacantes?" },
      concl: { en: "Nobody broke in. Walter unbolted the door himself, expecting early decorators.", es: "Nadie forzó la entrada. Walter mismo abrió la puerta, esperando a pintores madrugadores." },
      needs: ["ev_door", "ev_agnes"],
      hints: [
        { en: "No lock was forced. So who opened the door?", es: "No se forzó ninguna cerradura. Entonces, ¿quién abrió la puerta?" },
        { en: "Examine the front door, and wait for word from the hospital about what Agnes heard.", es: "Examine la puerta principal y espere noticias del hospital sobre lo que oyó Agnes." },
        { en: "Attach the scene examiner's notes on the front door and Agnes Pell's statement.", es: "Adjunte las notas del perito sobre la puerta principal y la declaración de Agnes Pell." } ] },
    { id: 2, ch: 1, q: { en: "Who came to the shop, and did they plan it?", es: "¿Quiénes llegaron a la tienda, y lo planearon?" },
      concl: { en: "Two young men, with masks made in advance. This was planned.", es: "Dos hombres jóvenes, con máscaras hechas de antemano. Estaba planeado." },
      needs: ["ev_masks", "ev_doreen"],
      hints: [
        { en: "Someone on the street was up before the town woke.", es: "Alguien en la calle estaba despierto antes que el pueblo." },
        { en: "Talk to the bakery driver on Quay Street, then search the alley where the men ran.", es: "Hable con la repartidora de pan en la calle Quay y luego registre el callejón por donde corrieron." },
        { en: "Attach the bakery driver's statement and the two masks made from tights.", es: "Adjunte la declaración de la repartidora y las dos máscaras hechas con medias." } ] },
    { id: 3, ch: 1, q: { en: "Could Marcus Webb have done it?", es: "¿Pudo haberlo hecho Marcus Webb?" },
      concl: { en: "No. He was at work in Kelby all night, and the thumbprint is not his.", es: "No. Estuvo trabajando en Kelby toda la noche, y la huella no es suya." },
      needs: ["ev_timecard", "ev_cashbox"],
      hints: [
        { en: "A grudge is not proof. Check where he was, and what the money box says.", es: "Un rencor no es prueba. Verifique dónde estaba y qué dice la caja de dinero." },
        { en: "Visit the Kelby depot, and send the cash box to the lab. Look closer at its tray first.", es: "Visite el centro de Kelby y envíe la caja de dinero al laboratorio. Antes mire de cerca la bandeja." },
        { en: "Attach Marcus Webb's shift record and the cash box with its lab result.", es: "Adjunte el registro de turno de Marcus Webb y la caja de dinero con su resultado de laboratorio." } ] },
    { id: 4, ch: 2, q: { en: "Does Jamie Tarrant's alibi hold?", es: "¿Se sostiene la coartada de Jamie Tarrant?" },
      concl: { en: "No. He left Kayla's at 5:30 without his phone and dumped the brown jacket the witness saw, with the cut-off feet of the tights in its pocket.", es: "No. Salió de lo de Kayla a las 5:30 sin su teléfono y se deshizo de la chaqueta café que vio la testigo, con los pies cortados de las medias en el bolsillo." },
      needs: ["ev_kayla", "ev_jacket"],
      hints: [
        { en: "His alibi is one person. Is she sure?", es: "Su coartada es una sola persona. ¿Está segura ella?" },
        { en: "Show Kayla the masks or the phone data. Then go where she says he went.", es: "Muéstrele a Kayla las máscaras o los datos del teléfono. Luego vaya adonde ella dice que fue él." },
        { en: "Attach Kayla Dunn's second statement and the brown jacket from the clothes bank.", es: "Adjunte la segunda declaración de Kayla Dunn y la chaqueta café del contenedor de ropa." } ] },
    { id: 5, ch: 2, q: { en: "Whose thumb is on the cash box tray?", es: "¿De quién es el pulgar de la bandeja?" },
      concl: { en: "Jamie Tarrant's right thumb, on a tray you can only touch by opening a box kept under the Pells' bed.", es: "El pulgar derecho de Jamie Tarrant, en una bandeja que solo se toca abriendo una caja guardada bajo la cama de los Pell." },
      needs: ["ev_cashbox", "ev_tenprints"],
      hints: [
        { en: "The print had no match because nobody had taken theirs yet.", es: "La huella no tenía coincidencia porque a nadie le habían tomado las suyas." },
        { en: "Once you have grounds, arrest the brothers at the custody suite and send their prints to the lab.", es: "Cuando tenga motivos, arreste a los hermanos en el área de detención y mande sus huellas al laboratorio." },
        { en: "Attach the cash box and the brothers' fingerprint forms.", es: "Adjunte la caja de dinero y las fichas dactilares de los hermanos." } ] },
    { id: 6, ch: 2, q: { en: "Who was the second man?", es: "¿Quién era el segundo hombre?" },
      concl: { en: "Connor Tarrant. His phone was on Quay Street at the time, and he admits he went in with Jamie.", es: "Connor Tarrant. Su teléfono estaba en la calle Quay a esa hora, y admite que entró con Jamie." },
      needs: ["ev_cell", "ev_connor"],
      hints: [
        { en: "One brother was careful with his phone. The other was not.", es: "Un hermano fue cuidadoso con su teléfono. El otro no." },
        { en: "Request the phone data, then put it to Connor. When he bends, show him the proof against Jamie.", es: "Pida los datos telefónicos y enfréntelos a Connor. Cuando ceda, muéstrele las pruebas contra Jamie." },
        { en: "Attach the phone location data and Connor Tarrant's statement.", es: "Adjunte los datos de ubicación de teléfonos y la declaración de Connor Tarrant." } ] }
  ],

  accuse: {
    labels: {
      weapon: { en: "What Walter was struck with", es: "Con qué golpearon a Walter" },
      entry: { en: "How they got through the door", es: "Cómo pasaron la puerta" } },
    suspects: [
      { id: "jamie", name: "Jamie Tarrant" }, { id: "connor", name: "Connor Tarrant" }, { id: "marcus", name: "Marcus Webb" },
      { id: "kayla", name: "Kayla Dunn" }, { id: "stranger", name: { en: "A lone burglar", es: "Un ladrón solitario" } } ],
    guilty: ["jamie", "connor"],
    motives: [
      { id: "cash", ok: true, label: { en: "The week's takings under the bed, after Walter cut off their credit", es: "El dinero de la semana bajo la cama, después de que Walter les cortó el crédito" } },
      { id: "wages", label: { en: "Revenge over unpaid wages", es: "Venganza por sueldos impagos" } },
      { id: "stock", label: { en: "To steal paint stock to sell on", es: "Robar pintura para revenderla" } },
      { id: "feud", label: { en: "A family feud with the Pells", es: "Una pelea familiar con los Pell" } } ],
    weapon: "ev_bar",
    entry: ["ev_door", "ev_agnes", "ev_ledger"]
  },

  debrief: {
    happened: { en: "Walter Pell cut off the Tarrant brothers' credit, and Jamie knew where the week's money was kept. The night before, the brothers cut masks from Kayla's tights. Jamie left his phone at her flat as an alibi. At dawn they knocked like decorators; Walter unbolted the door and Jamie struck him with a pry bar. Upstairs they attacked Agnes and emptied the cash box. To lift the tray, Jamie pressed his bare right thumb into it. He dumped the jacket and the cut-off feet of the tights in a clothes bank, but he could not throw away his thumb.", es: "Walter Pell les cortó el crédito a los hermanos Tarrant, y Jamie sabía dónde se guardaba el dinero de la semana. La noche anterior, los hermanos cortaron máscaras de las medias de Kayla. Jamie dejó su teléfono en el departamento de ella como coartada. Al amanecer tocaron como pintores; Walter abrió la puerta y Jamie lo golpeó con una barreta. Arriba atacaron a Agnes y vaciaron la caja. Para levantar la bandeja, Jamie apoyó su pulgar derecho desnudo. Tiró la chaqueta y los pies cortados de las medias en un contenedor de ropa, pero no pudo deshacerse de su pulgar." },
    real: { en: "Inspired by a 1905 case in Deptford, south London. An elderly couple who ran a paint and oil shop were beaten early one morning and their cash box was emptied. The husband died that day and his wife died some days later. Two masks made from black stockings were found, a milkman and other witnesses saw two young men nearby, and a thumbprint was found on the inside tray of the cash box. Scotland Yard's fingerprint branch, then only a few years old, matched it to the right thumb of one of two brothers. It is remembered as the first murder conviction in Britain to rely on fingerprint evidence. Both brothers were convicted and hanged.", es: "Inspirado en un caso de 1905 en Deptford, al sur de Londres. Una pareja de ancianos que tenía una tienda de pinturas y aceites fue golpeada una madrugada y su caja de dinero vaciada. El esposo murió ese día y la esposa, unos días después. Se hallaron dos máscaras hechas con medias negras, un lechero y otros testigos vieron a dos hombres jóvenes cerca, y se encontró una huella de pulgar en la bandeja interior de la caja. La sección de huellas de Scotland Yard, que tenía apenas unos años, la relacionó con el pulgar derecho de uno de dos hermanos. Se recuerda como la primera condena por asesinato en Gran Bretaña basada en huellas dactilares. Ambos hermanos fueron condenados y ahorcados." },
    fact: { en: "From the real case: the paint and oil shop, the elderly couple attacked at dawn, the emptied cash box, the thumbprint on the inside tray, the stocking masks, the two young men seen leaving, the two brothers, and a girlfriend whose account hurt one brother's story.\n\nInvented for the game: every name, the town, the wife surviving, the bakery driver, the phone data, the jacket in the clothes bank, the paint on the notes, Marcus Webb and Connor's statement.", es: "Del caso real: la tienda de pinturas y aceites, la pareja de ancianos atacada al amanecer, la caja de dinero vaciada, la huella en la bandeja interior, las máscaras de medias, los dos jóvenes vistos al salir, los dos hermanos, y una novia cuyo relato perjudicó la versión de uno de ellos.\n\nInventado para el juego: todos los nombres, el pueblo, que la esposa sobreviva, la repartidora de pan, los datos telefónicos, la chaqueta en el contenedor de ropa, la pintura en los billetes, Marcus Webb y la declaración de Connor." }
  }
});
