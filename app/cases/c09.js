/* Cold Files, case 09 "Special Edition". Inspired by a 1935 case. All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c09", order: 9, media: "media/c09/", chapters: 3,
  length: { en: "45 min", es: "45 min" },
  title: { en: "Special Edition", es: "Edición Especial" },
  tagline: {
    en: "Two women, no names, one page of newspaper. It was printed for a town 140 km away.",
    es: "Dos mujeres sin nombre y una página de periódico. Se imprimió para un pueblo a 140 km."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Violence", "Domestic abuse", "Human remains (described, not shown)"],
    es: ["Violencia", "Violencia doméstica", "Restos humanos (descritos, no mostrados)"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Detective. Okafor. A walker on Garrow Bridge, outside Glenmorrow, called in bundles in the stream. Human remains, two adults, both women. No faces we can use, no names, and whoever did this knew exactly what they were doing. What we do have is the wrapping. Clothes, a bedsheet, and a lot of newspaper. Start with the paper. Paper always comes from somewhere.",
    es: "Detective. Okafor. Un caminante en el puente Garrow, a las afueras de Glenmorrow, reportó unos bultos en el arroyo. Restos humanos, dos adultos, ambas mujeres. Sin rostros que sirvan, sin nombres, y quien hizo esto sabía exactamente lo que hacía. Lo que sí tenemos es el envoltorio. Ropa, una sábana y mucho periódico. Empiece por el papel. El papel siempre viene de alguna parte."
  },
  goodLine: { en: "Dr. Julian Ferro charged with two murders.", es: "El Dr. Julian Ferro, acusado de dos asesinatos." },

  evidence: {
    /* ---------- chapter 1: the ravine ---------- */
    ev_find_report: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Scene log, Garrow Glen", es: "Acta de escena, cañada Garrow" },
      text: { en: "GLENMORROW POLICE · SCENE LOG\nLocation: Garrow Glen, stream below Garrow Bridge\nDate: Sunday 28th, 11:40\n\nReported by: a walker crossing the bridge.\n\nFindings: several bundles on the stream bank and in the pool below the bridge, wrapped in a bedsheet, items of clothing and newspaper. Human remains of at least two adults.\n\nAction: scene closed. Bundles moved under seal to Glenmorrow mortuary. Wrappings kept separately for examination.", es: "POLICÍA DE GLENMORROW · ACTA DE ESCENA\nLugar: cañada Garrow, arroyo bajo el puente Garrow\nFecha: domingo 28, 11:40\n\nReportado por: un caminante que cruzaba el puente.\n\nHallazgos: varios bultos en la orilla y en la poza bajo el puente, envueltos en una sábana, prendas de ropa y periódico. Restos humanos de al menos dos adultos.\n\nAcción: escena cerrada. Bultos trasladados con sello a la morgue de Glenmorrow. Envoltorios guardados aparte para su examen." } },
    ev_pm_prelim: { ch: 1, start: true, kind: "doc", level: 1,
      name: { en: "Pathologist, preliminary", es: "Patólogo, informe preliminar" },
      text: { en: "GLENMORROW MORTUARY · PRELIMINARY FINDINGS\n\nTwo adult females.\nIndividual A: age 35 to 45. Height approx. 1.60 to 1.65 m.\nIndividual B: age 20 to 30. Height approx. 1.55 to 1.60 m.\n\nThe remains were divided after death with a sharp blade. The work shows anatomical knowledge consistent with surgical training.\nFeatures that would normally aid identification (fingertips, some teeth, skin marks) appear to have been removed on purpose.\n\nTime since death: cannot be fixed from the remains. Recommend forensic entomology.", es: "MORGUE DE GLENMORROW · HALLAZGOS PRELIMINARES\n\nDos mujeres adultas.\nIndividuo A: edad 35 a 45. Estatura aprox. 1,60 a 1,65 m.\nIndividuo B: edad 20 a 30. Estatura aprox. 1,55 a 1,60 m.\n\nLos restos fueron divididos después de la muerte con una hoja afilada. El trabajo muestra conocimiento anatómico compatible con formación quirúrgica.\nLos rasgos que normalmente ayudan a identificar (yemas de los dedos, algunos dientes, marcas en la piel) parecen haber sido eliminados a propósito.\n\nTiempo desde la muerte: no se puede fijar a partir de los restos. Se recomienda entomología forense." } },
    ev_ravine: { ch: 1, kind: "image", media: "ravine.jpg", level: 1,
      name: { en: "Stream bank below the bridge", es: "Orilla del arroyo bajo el puente" },
      text: { en: "Twelve evidence markers along the bank and at the edge of the pool. The bundles have already been removed. The road on the bridge is 15 m above: someone dropped them over the parapet in the dark and missed the deep water.", es: "Doce marcadores de evidencia a lo largo de la orilla y en el borde de la poza. Los bultos ya fueron retirados. La carretera del puente está 15 m más arriba: alguien los arrojó por el parapeto a oscuras y no alcanzó el agua profunda." } },
    ev_newspaper: { ch: 1, kind: "image", media: "newspaper.jpg", level: 0,
      name: { en: "Newspaper from the wrappings", es: "Periódico de los envoltorios" },
      text: { en: "Sodden pages drying on the lab bench. The Sunday Ledger, a national paper, dated Sunday 14th. The paper was wrapped around the largest bundle.", es: "Páginas empapadas secándose en la mesa del laboratorio. The Sunday Ledger, un periódico nacional, con fecha del domingo 14. El papel envolvía el bulto más grande." },
      hidden: { en: "Folded inside is a four page local insert. The masthead is still legible: \"Ledger Local · Halford & Saltmere edition\". The code at the foot of every page reads HS.", es: "Doblado adentro hay un suplemento local de cuatro páginas. La cabecera aún se lee: \"Ledger Local · Edición Halford y Saltmere\". El código al pie de cada página dice HS." } },
    ev_garment: { ch: 1, kind: "image", media: "fleece.jpg", level: 0,
      name: { en: "Navy fleece jacket", es: "Chaqueta polar azul marino" },
      text: { en: "A woman's navy fleece jacket, size small, wrapped around the smallest bundle. Well worn, no label left that means anything.", es: "Una chaqueta polar azul marino de mujer, talla S, envolviendo el bulto más pequeño. Muy usada, sin etiqueta que sirva de algo." },
      hidden: { en: "The left elbow is patched with a square of grey cloth, sewn on with red wool in a neat blanket stitch. Somebody took care over it.", es: "El codo izquierdo tiene un parche de tela gris, cosido con lana roja en un punto de festón muy prolijo. Alguien se esmeró en eso." } },
    ev_larvae: { ch: 1, kind: "statement", level: 1,
      name: { en: "Insect samples from the wrappings", es: "Muestras de insectos de los envoltorios" },
      text: { en: "The scene examiner collected blowfly larvae and empty pupal cases from the folds of the bedsheet and the newspaper. Some preserved, some kept alive for rearing.", es: "La perito de escena recogió larvas de mosca y pupas vacías de los pliegues de la sábana y del periódico. Algunas conservadas, otras vivas para criarlas." },
      lab: { secs: 90, result: { en: "LAB: common blowfly. Live samples are being reared to adulthood at controlled temperature against the local weather record. The full report will come to your messages.", es: "LAB: mosca común. Las muestras vivas se crían hasta adultas a temperatura controlada, comparando con el registro del clima local. El informe completo llegará a sus mensajes." } } },
    ev_print_record: { ch: 1, kind: "doc", level: 0,
      name: { en: "Sunday Ledger distribution record", es: "Registro de distribución del Sunday Ledger" },
      text: { en: "THE SUNDAY LEDGER · NORTHERN PRINT CENTRE\nReply to police inquiry\n\nEdition: Sunday 14th\nLocal insert: \"Ledger Local\", variant HS (Halford & Saltmere)\nPrint run: 3,150 copies\nDistribution: 38 newsagents and 2 supermarkets in Halford and Saltmere ONLY\n\nNo copies of variant HS go to any other area.\nThe Glenmorrow area receives variant NB (North Borders).\nUnsold returns, variant HS: 212\n\nHalford is 140 km south of Glenmorrow, across the regional line.", es: "THE SUNDAY LEDGER · CENTRO DE IMPRESIÓN NORTE\nRespuesta a solicitud policial\n\nEdición: domingo 14\nSuplemento local: \"Ledger Local\", variante HS (Halford y Saltmere)\nTiraje: 3.150 ejemplares\nDistribución: 38 puestos de diarios y 2 supermercados SOLO en Halford y Saltmere\n\nNingún ejemplar de la variante HS va a otra zona.\nLa zona de Glenmorrow recibe la variante NB (North Borders).\nDevoluciones sin vender, variante HS: 212\n\nHalford está 140 km al sur de Glenmorrow, al otro lado del límite regional." } },
    ev_missing: { ch: 1, kind: "doc", level: 0,
      name: { en: "Halford missing person reports", es: "Denuncias de desaparición de Halford" },
      text: { en: "HALFORD POLICE · MISSING PERSONS (cross-referenced)\n\n1) Isabel Ferro, 39. Height 1.63 m, slim, dark hair.\nReported by: Clara Moss (sister), Thursday 18th.\nLast seen: Sunday 14th, 9 Linden Row, Halford.\nNote: \"Her husband, Dr Julian Ferro, says she left on Monday morning for the city with the housekeeper. Clara: 'She would never go without telling me. He is jealous of every man she speaks to. He made a scene at a concert on Saturday.'\"\n\n2) Nora Blake, 29. Height 1.57 m, fair hair. Live-in housekeeper at 9 Linden Row.\nReported by: Ann Blake (mother), Friday 19th.\nLast contact: phone call to her mother, Sunday 14th, 21:05.\nNote: \"Dr Ferro told Mrs Blake that Nora had taken a job in the south and would write.\"", es: "POLICÍA DE HALFORD · PERSONAS DESAPARECIDAS (cruzadas)\n\n1) Isabel Ferro, 39. Estatura 1,63 m, delgada, cabello oscuro.\nDenuncia: Clara Moss (hermana), jueves 18.\nVista por última vez: domingo 14, Linden Row 9, Halford.\nNota: \"Su esposo, el Dr. Julian Ferro, dice que ella se fue el lunes en la mañana a la ciudad con la empleada. Clara: 'Ella nunca se iría sin avisarme. Él tiene celos de cada hombre con el que ella habla. Le hizo una escena en un concierto el sábado.'\"\n\n2) Nora Blake, 29. Estatura 1,57 m, cabello rubio. Empleada de planta en Linden Row 9.\nDenuncia: Ann Blake (madre), viernes 19.\nÚltimo contacto: llamada a su madre, domingo 14, 21:05.\nNota: \"El Dr. Ferro le dijo a la señora Blake que Nora había conseguido trabajo en el sur y que le escribiría.\"" } },

    /* ---------- chapter 2: Linden Row ---------- */
    ev_bathroom: { ch: 2, kind: "image", media: "bathroom.jpg", level: 1,
      name: { en: "Bathroom, 9 Linden Row", es: "Baño, Linden Row 9" },
      text: { en: "Spotless, and it reeks of bleach. The bath enamel has been scoured dull and the grout scrubbed almost white. Every other room in the house is merely tidy.", es: "Impecable, y apesta a cloro. El esmalte de la tina está opaco de tanto restregar y las juntas quedaron casi blancas. El resto de la casa está apenas ordenado." },
      hidden: { en: "The screws on the bath panel are new. Behind it, the underside of the panel carries a brown tide mark nobody thought to clean.", es: "Los tornillos del panel de la tina son nuevos. Detrás, la cara interna del panel tiene una marca marrón que nadie pensó en limpiar." },
      lab: { secs: 45, result: { en: "LAB: blood in the drain trap, in the grout and behind the bath panel. Human. At least two female contributors. Diluted with sodium hypochlorite (bleach).", es: "LAB: sangre en el sifón, en las juntas y detrás del panel de la tina. Humana. Al menos dos contribuyentes femeninas. Diluida con hipoclorito de sodio (cloro)." } } },
    ev_stairs: { ch: 2, kind: "statement", level: 0,
      name: { en: "Scene note: the stairs", es: "Nota de escena: la escalera" },
      text: { en: "The brass stair rods are still in place, but the stair carpet and the landing runner are gone. The bare boards have been scrubbed so hard the varnish is bleached in patches.", es: "Las varillas de bronce de la escalera siguen en su lugar, pero la alfombra de la escalera y el pasillo del descanso no están. Las tablas desnudas fueron restregadas tan fuerte que el barniz quedó desteñido a parches." } },
    ev_receipt: { ch: 2, kind: "doc", level: 0,
      name: { en: "Hardware store receipt", es: "Boleta de ferretería" },
      text: { en: "HALFORD HOME & HARDWARE\nMonday 15th   08:47\n\nBleach 5 L            x4\nScrubbing brush       x3\nHeavy refuse sacks    x2 rolls\nRubber gloves         x2\nFloor cloths          x6\n\nTotal 63.20\nCard: DR J FERRO", es: "HALFORD HOME & HARDWARE\nLunes 15   08:47\n\nCloro 5 L               x4\nEscobilla               x3\nBolsas de basura grue.  x2 rollos\nGuantes de goma         x2\nPaños de piso           x6\n\nTotal 63,20\nTarjeta: DR J FERRO" } },
    ev_surgery_log: { ch: 2, kind: "doc", level: 0,
      name: { en: "Practice manager's notes", es: "Notas de la administradora de la consulta" },
      text: { en: "HALFORD MEDICAL PRACTICE · practice manager's notes\n\nMon 15th, 07:06. Dr Ferro phones: cancel all his appointments, \"family emergency\". 26 patients rebooked.\nTue 16th. Dr Ferro in at 08:30. Right hand heavily bandaged. Says he cut it opening a tin of peaches. Asks that no procedures be booked this week.\nWed 17th. Arrives 10:15, late, unshaven. \"Bad night.\"\nThu 18th. Mrs Ferro's sister phones the practice looking for Isabel. Dr Ferro will not take the call.", es: "CONSULTA MÉDICA HALFORD · notas de la administradora\n\nLun 15, 07:06. Llama el Dr. Ferro: cancelar todas sus citas, \"emergencia familiar\". 26 pacientes reagendados.\nMar 16. El Dr. Ferro llega 08:30. Mano derecha muy vendada. Dice que se cortó abriendo una lata de duraznos. Pide que no se agenden procedimientos esta semana.\nMié 17. Llega 10:15, tarde, sin afeitar. \"Mala noche.\"\nJue 18. La hermana de la señora Ferro llama a la consulta buscando a Isabel. El Dr. Ferro no atiende la llamada." } },
    ev_dot_statement: { ch: 2, kind: "statement", level: 0,
      name: { en: "Dot Keane's statement", es: "Declaración de Dot Keane" },
      text: { en: "Dot Keane, cleaner: \"Doctor rang me Monday at seven, early as anything. Said the mistress had gone to the city with Nora and could I do the whole house. The bath was a state, a yellowy brown I could not shift. The stair carpets were rolled up in the yard. He said the decorators had spoiled them and I could have them, and a suit of his too. My brother took them home in his van. When I hosed the carpets the water ran brown for ages. I thought it was paint.\"", es: "Dot Keane, señora del aseo: \"El doctor me llamó el lunes a las siete, tempranísimo. Dijo que la señora se había ido a la ciudad con Nora y que si podía hacer toda la casa. La tina estaba terrible, una mancha amarillo café que no salía. Las alfombras de la escalera estaban enrolladas en el patio. Dijo que los pintores las habían arruinado y que me las podía llevar, y un traje suyo también. Mi hermano se las llevó en su camioneta. Cuando lavé las alfombras con la manguera, el agua salió café un buen rato. Pensé que era pintura.\"" } },
    ev_carpets: { ch: 2, kind: "image", media: "carpets.jpg", level: 1,
      name: { en: "Stair carpets in Dot's shed", es: "Alfombras de escalera en el galpón de Dot" },
      text: { en: "Two rolled stair runners and a man's suit in a garden shed. Hosed, but faded brown stains still show on the backing.", es: "Dos alfombras de escalera enrolladas y un traje de hombre en un galpón de jardín. Lavadas con manguera, pero en el revés aún se ven manchas café desteñidas." },
      lab: { secs: 45, result: { en: "LAB: human blood soaked through the backing of both runners. Two female profiles. They match the blood in the bathroom drain trap.", es: "LAB: sangre humana empapó el revés de ambas alfombras. Dos perfiles femeninos. Coinciden con la sangre del sifón del baño." } } },
    ev_phone_records: { ch: 2, kind: "doc", level: 0,
      name: { en: "Phone records, Isabel and Nora", es: "Registros telefónicos de Isabel y Nora" },
      text: { en: "CARRIER RECORDS (production order)\n\nIsabel Ferro\nLast outgoing: text to C. Reid, Sun 14th 22:40\nLast network contact: Sun 14th 23:52, mast HAL-03 (covers Linden Row)\nThen: switched off. No activity since.\n\nNora Blake\nLast call: \"Mum\", Sun 14th 21:05, 4 min\nLast network contact: Sun 14th 23:58, mast HAL-03\nThen: switched off. No activity since.\n\nNeither phone has connected to any mast in the city, or anywhere else, since that night.", es: "REGISTROS DE LA OPERADORA (orden de entrega)\n\nIsabel Ferro\nÚltimo saliente: mensaje a C. Reid, dom 14, 22:40\nÚltimo contacto con la red: dom 14, 23:52, antena HAL-03 (cubre Linden Row)\nLuego: apagado. Sin actividad desde entonces.\n\nNora Blake\nÚltima llamada: \"Mamá\", dom 14, 21:05, 4 min\nÚltimo contacto con la red: dom 14, 23:58, antena HAL-03\nLuego: apagado. Sin actividad desde entonces.\n\nNinguno de los dos teléfonos se ha conectado a una antena en la ciudad, ni en ningún otro lugar, desde esa noche." } },
    ev_callum_alibi: { ch: 2, kind: "doc", level: 0,
      name: { en: "Callum Reid's movements", es: "Movimientos de Callum Reid" },
      text: { en: "CALLUM REID · Sunday 14th to Monday 15th\n\nRail: ticket scanned on the 17:05 Halford to Corrin, by the conductor at 17:22. Arrived Corrin 20:51.\nTaxi: Corrin Cabs, pickup at Corrin station 21:04, drop at 6 Hawes Close (his mother's address).\nCard: Corrin bakery, Monday 08:16.\nWitnesses: his mother and two neighbours confirm he stayed the night for her 70th birthday.\nReturn: Monday 15:40 train.\n\nCorrin is 260 km from Halford.", es: "CALLUM REID · domingo 14 a lunes 15\n\nTren: boleto validado en el de las 17:05 Halford a Corrin, por el conductor a las 17:22. Llegada a Corrin 20:51.\nTaxi: Corrin Cabs, recogida en la estación de Corrin 21:04, bajada en Hawes Close 6 (dirección de su madre).\nTarjeta: panadería de Corrin, lunes 08:16.\nTestigos: su madre y dos vecinos confirman que pasó la noche ahí por los 70 años de ella.\nRegreso: tren del lunes 15:40.\n\nCorrin está a 260 km de Halford." } },
    ev_last_text: { ch: 2, kind: "statement", level: 0,
      name: { en: "Isabel's last message", es: "Último mensaje de Isabel" },
      text: { en: "Shown by Callum Reid on his own phone.\n\nSun 22:40  Isabel: He's in one of his rages again, about Saturday. Nora is here with me, don't worry. Please don't call tonight, it only makes it worse. Talk tomorrow x\n\nHis three calls on Monday went straight to voicemail.", es: "Mostrado por Callum Reid en su propio teléfono.\n\nDom 22:40  Isabel: Está con uno de sus ataques de rabia otra vez, por lo del sábado. Nora está aquí conmigo, no te preocupes. Por favor no llames esta noche, solo lo empeora. Hablamos mañana, un beso\n\nSus tres llamadas del lunes se fueron directo al buzón de voz." } },

    /* ---------- chapter 3: names and dates ---------- */
    ev_insect_report: { ch: 3, kind: "doc", level: 0,
      name: { en: "Forensic entomology report", es: "Informe de entomología forense" },
      text: { en: "FORENSIC ENTOMOLOGY REPORT\nSamples: Garrow Glen wrappings\n\nSpecies: common blowfly.\nOldest larvae at collection: third stage, about 10 to 12 days old, corrected for temperatures at Glenmorrow weather station.\nEggs laid: between Tuesday 16th and Thursday 18th.\n\nConclusion: the bundles were lying exposed in the ravine from about the 16th or 17th. Death came before that. With the date on the newspaper, death falls between Sunday 14th and Wednesday 17th.", es: "INFORME DE ENTOMOLOGÍA FORENSE\nMuestras: envoltorios de la cañada Garrow\n\nEspecie: mosca común.\nLarvas más antiguas al recolectarlas: tercer estadio, unos 10 a 12 días, corregido por las temperaturas de la estación meteorológica de Glenmorrow.\nPostura de huevos: entre el martes 16 y el jueves 18.\n\nConclusión: los bultos estuvieron expuestos en la cañada desde el 16 o 17. La muerte ocurrió antes. Junto con la fecha del periódico, la muerte se ubica entre el domingo 14 y el miércoles 17." } },
    ev_portraits: { ch: 3, kind: "doc", level: 0,
      name: { en: "Family photographs", es: "Fotografías de las familias" },
      text: { en: "Supplied by Clara Moss and Ann Blake.\n\nIsabel Ferro: studio portrait, taken last spring. Full face. Studio chair visible, known size.\nNora Blake: photo from a friend's wedding. Three quarter view, standing in a doorway of known width.\n\nBoth originals are sharp enough to be scaled to life size.", es: "Entregadas por Clara Moss y Ann Blake.\n\nIsabel Ferro: retrato de estudio, tomado la primavera pasada. De frente. Se ve la silla del estudio, de tamaño conocido.\nNora Blake: foto de la boda de una amiga. De tres cuartos, de pie en una puerta de ancho conocido.\n\nAmbos originales son lo bastante nítidos para escalarlos a tamaño real." },
      lab: { secs: 75, result: { en: "LAB: the anthropology unit has the photographs and the skull images. Superimposition under way. The report will come to your messages.", es: "LAB: la unidad de antropología tiene las fotografías y las imágenes de los cráneos. Superposición en curso. El informe llegará a sus mensajes." } } },
    ev_overlay: { ch: 3, kind: "doc", level: 0,
      name: { en: "Photo superimposition report", es: "Informe de superposición fotográfica" },
      text: { en: "CRANIOFACIAL SUPERIMPOSITION\nUniversity forensic anthropology unit\n\nMethod: family photographs scaled to life size from objects of known size in the frame, then overlaid on photographs of skulls A and B taken at the same angle.\n\nSkull A with Isabel Ferro: brow, eye sockets, cheekbones, jaw and tooth line align at 14 of 15 points. CONSISTENT.\nSkull B with Nora Blake: 12 of 15 points align. CONSISTENT.\nSkull A with Nora, skull B with Isabel: poor fit.\n\nConclusion: strong support for A = Isabel Ferro, B = Nora Blake.\nDNA comparison with relatives: queued, 3 to 4 weeks.", es: "SUPERPOSICIÓN CRANEOFACIAL\nUnidad de antropología forense, universidad\n\nMétodo: fotografías familiares escaladas a tamaño real usando objetos de tamaño conocido en la imagen, y luego superpuestas a fotografías de los cráneos A y B tomadas en el mismo ángulo.\n\nCráneo A con Isabel Ferro: frente, órbitas, pómulos, mandíbula y línea dental coinciden en 14 de 15 puntos. COMPATIBLE.\nCráneo B con Nora Blake: coinciden 12 de 15 puntos. COMPATIBLE.\nCráneo A con Nora, cráneo B con Isabel: mala correspondencia.\n\nConclusión: fuerte respaldo a A = Isabel Ferro, B = Nora Blake.\nComparación de ADN con familiares: en cola, 3 a 4 semanas." } },
    ev_margaret_statement: { ch: 3, kind: "statement", level: 0,
      name: { en: "Margaret Penrose's statement", es: "Declaración de Margaret Penrose" },
      text: { en: "Margaret Penrose, neighbour, Linden Row: \"That is my fleece. Well, it was. I gave it to Nora in August when the weather turned, she was always cold. The elbow went, so I patched it with a bit of grey from my scrap bag and red wool, because red was all I had. Nobody else in the world has that patch.\"", es: "Margaret Penrose, vecina, Linden Row: \"Ese polar es mío. Bueno, lo era. Se lo regalé a Nora en agosto cuando empezó el frío, ella siempre tenía frío. Se le rompió el codo, así que le puse un parche gris de mi bolsa de retazos y lo cosí con lana roja, porque era lo único que tenía. Nadie más en el mundo tiene ese parche.\"" } },
    ev_cyclist: { ch: 3, kind: "doc", level: 0,
      name: { en: "Mossford incident log", es: "Registro de incidente de Mossford" },
      text: { en: "MOSSFORD POLICE · INCIDENT LOG\nWed 17th, 06:22\n\nA cyclist reports being clipped by a grey estate car on Mossford High Street. Minor injuries.\nThe driver stopped briefly, was agitated, said he was \"a doctor in a hurry\". Right hand bandaged.\nPlate noted by the cyclist: HF64 RKD.\n\nRegistered keeper: Dr Julian Ferro, 9 Linden Row, Halford.\nMossford lies on the main road between Glenmorrow and Halford.", es: "POLICÍA DE MOSSFORD · REGISTRO DE INCIDENTE\nMié 17, 06:22\n\nUn ciclista denuncia que un auto familiar gris lo rozó en la calle principal de Mossford. Lesiones leves.\nEl conductor se detuvo un momento, estaba alterado, dijo que era \"un médico apurado\". Mano derecha vendada.\nPatente anotada por el ciclista: HF64 RKD.\n\nPropietario registrado: Dr. Julian Ferro, Linden Row 9, Halford.\nMossford está en la carretera principal entre Glenmorrow y Halford." } },
    ev_anpr: { ch: 3, kind: "doc", level: 0,
      name: { en: "Plate reader hits, HF64 RKD", es: "Lecturas de patente, HF64 RKD" },
      text: { en: "AUTOMATIC PLATE READER NETWORK\nVehicle: HF64 RKD, grey estate\n\nTue 16th 23:41  Halford ring road, northbound\nWed 17th 01:18  Kellan Moor, Route 7, northbound (regional line)\nWed 17th 01:56  Glenmorrow turn-off, northbound. 3 km from Garrow Bridge\nWed 17th 04:40  Kellan Moor, southbound\nWed 17th 06:20  Mossford, southbound\nWed 17th 06:59  Halford ring road, southbound\n\nNo other trips north of Halford this month.", es: "RED DE LECTORES AUTOMÁTICOS DE PATENTES\nVehículo: HF64 RKD, familiar gris\n\nMar 16 23:41  Circunvalación de Halford, hacia el norte\nMié 17 01:18  Kellan Moor, Ruta 7, hacia el norte (límite regional)\nMié 17 01:56  Desvío a Glenmorrow, hacia el norte. A 3 km del puente Garrow\nMié 17 04:40  Kellan Moor, hacia el sur\nMié 17 06:20  Mossford, hacia el sur\nMié 17 06:59  Circunvalación de Halford, hacia el sur\n\nNingún otro viaje al norte de Halford este mes." } }
  },

  locations: [
    { id: "ravine", ch: 1, img: "ravine.jpg", level: 1, name: { en: "Garrow Glen, below the bridge", es: "Cañada Garrow, bajo el puente" },
      note: { en: "Cold water, steep wet banks, the smell of moss. The tent is down; only the markers are left.", es: "Agua fría, orillas empinadas y húmedas, olor a musgo. La carpa ya se desarmó; solo quedan los marcadores." },
      actions: [
        { label: { en: "Walk the markers", es: "Recorrer los marcadores" }, gives: ["ev_ravine"] },
        { label: { en: "Collect insect samples from the wrappings", es: "Recolectar insectos de los envoltorios" }, gives: ["ev_larvae"] },
        { label: { en: "Look up at the bridge", es: "Mirar hacia el puente" }, note: { en: "A lay-by on the far side, room for one car, out of sight of the village. No cameras on this road.", es: "Un apartadero al otro lado, espacio para un auto, fuera de la vista del pueblo. No hay cámaras en esta ruta." } } ] },
    { id: "mortuary", ch: 1, name: { en: "Glenmorrow mortuary, wrappings room", es: "Morgue de Glenmorrow, sala de envoltorios" },
      note: { en: "The remains are with the pathologist. Here, only what they were wrapped in.", es: "Los restos están con el patólogo. Aquí solo está aquello en lo que venían envueltos." },
      actions: [
        { label: { en: "Unfold the newspaper", es: "Desplegar el periódico" }, gives: ["ev_newspaper"] },
        { label: { en: "Examine the clothing", es: "Examinar la ropa" }, gives: ["ev_garment"] },
        { label: { en: "Examine the bedsheet", es: "Examinar la sábana" }, note: { en: "Plain white cotton, double size, sold everywhere. A small darned tear in one corner. Nothing to trace.", es: "Algodón blanco liso, de dos plazas, se vende en todas partes. Un pequeño zurcido en una esquina. Nada rastreable." } } ] },
    { id: "ledger", ch: 1, name: { en: "The Sunday Ledger, print centre", es: "The Sunday Ledger, centro de impresión" },
      actions: [ { label: { en: "Ask where the HS insert was sold", es: "Preguntar dónde se vendió el suplemento HS" }, gives: ["ev_print_record"], needs: ["ev_newspaper"] } ] },
    { id: "halford_mp", ch: 1, name: { en: "Halford police, missing persons", es: "Policía de Halford, personas desaparecidas" },
      note: { en: "Halford is another force's ground. You need a reason to ask them.", es: "Halford es territorio de otra policía. Necesita un motivo para consultarles." },
      actions: [ { label: { en: "Ask for women reported missing since the 14th", es: "Pedir mujeres desaparecidas desde el 14" }, gives: ["ev_missing"], needs: ["ev_print_record"] } ] },

    { id: "house", ch: 2, name: { en: "9 Linden Row, Halford", es: "Linden Row 9, Halford" },
      note: { en: "A tall stone house on a quiet lane. Dr Ferro lets you in himself and does not leave your side.", es: "Una casa alta de piedra en un pasaje tranquilo. El Dr. Ferro le abre en persona y no se le despega." },
      actions: [
        { label: { en: "Go up to the bathroom", es: "Subir al baño" }, gives: ["ev_bathroom"] },
        { label: { en: "Look at the stairs", es: "Mirar la escalera" }, gives: ["ev_stairs"] },
        { label: { en: "Check the kitchen bin", es: "Revisar el basurero de la cocina" }, gives: ["ev_receipt"] },
        { label: { en: "Open Isabel's wardrobe", es: "Abrir el armario de Isabel" }, note: { en: "Coats, boots, her good handbag on the shelf. For a woman who left for the city, she took very little.", es: "Abrigos, botas, su cartera buena en la repisa. Para una mujer que se fue a la ciudad, se llevó muy poco." } } ] },
    { id: "practice", ch: 2, name: { en: "Halford Medical Practice", es: "Consulta Médica Halford" },
      actions: [ { label: { en: "Ask the practice manager about that week", es: "Preguntar a la administradora por esa semana" }, gives: ["ev_surgery_log"] } ] },
    { id: "dot", ch: 2, name: { en: "Dot Keane's house, Mill Lane", es: "Casa de Dot Keane, Mill Lane" },
      note: { en: "The Ferros' cleaner, twice a week for six years.", es: "La señora del aseo de los Ferro, dos veces por semana hace seis años." },
      actions: [
        { label: { en: "Ask about the Monday after", es: "Preguntar por el lunes siguiente" }, gives: ["ev_dot_statement"], meet: "dot" },
        { label: { en: "Look in her shed", es: "Mirar en su galpón" }, gives: ["ev_carpets"], needs: ["ev_dot_statement"] } ] },
    { id: "carrier", ch: 2, name: { en: "Mobile carrier (production order)", es: "Operadora móvil (orden de entrega)" },
      actions: [ { label: { en: "Request Isabel's and Nora's records", es: "Pedir los registros de Isabel y Nora" }, gives: ["ev_phone_records"] } ] },
    { id: "rail", ch: 2, name: { en: "Rail operator and Corrin Cabs", es: "Ferrocarril y Corrin Cabs" },
      actions: [ { label: { en: "Check Callum Reid's movements", es: "Verificar los movimientos de Callum Reid" }, gives: ["ev_callum_alibi"] } ] },

    { id: "liaison", ch: 3, name: { en: "Halford police, family liaison", es: "Policía de Halford, enlace con las familias" },
      actions: [ { label: { en: "Collect photographs of Isabel and Nora", es: "Retirar fotografías de Isabel y Nora" }, gives: ["ev_portraits"] } ] },
    { id: "lane", ch: 3, name: { en: "Linden Row, door to door", es: "Linden Row, puerta a puerta" },
      note: { en: "Officers are showing the neighbours a photo of the fleece.", es: "Los agentes muestran a los vecinos una foto del polar." },
      actions: [ { label: { en: "Knock at the cottage across the lane", es: "Tocar en la casita del frente" }, gives: ["ev_margaret_statement"], needs: ["ev_garment"], meet: "margaret" } ] },
    { id: "anpr", ch: 3, name: { en: "Regional plate reader network", es: "Red regional de lectores de patentes" },
      note: { en: "You need a plate to search for.", es: "Necesita una patente para buscar." },
      actions: [ { label: { en: "Run the plate HF64 RKD", es: "Buscar la patente HF64 RKD" }, gives: ["ev_anpr"], needs: ["ev_cyclist"] } ] }
  ],

  people: {
    julian: { ch: 2, img: "julian.jpg", loops: { calm: "julian_calm.mp4", nervous: "julian_nervous.mp4" }, voice: "rounded", name: "Dr. Julian Ferro", age: 46,
      role: { en: "Isabel's husband, family doctor", es: "Esposo de Isabel, médico de familia" },
      persona: "Dr Julian Ferro, 46, a family doctor in Halford, trained as a surgeon before he went into general practice. Charming, theatrical, voluble; quick to tears and quicker to anger; you talk a lot and make yourself the wronged party in every story. You are consumed by jealousy and believe your wife Isabel was unfaithful. Your right hand is bandaged. You are guilty: on Sunday night you killed your wife Isabel in a jealous rage and then killed your housekeeper Nora Blake because she saw it; you used your surgical skill to make them unrecognisable, drove the remains north and dropped them into Garrow Glen. You will never volunteer that.",
      story: "Isabel left early on Monday morning for the city, taking Nora with her to carry her bags. She does this to punish you; she will come back. You suspect she is with Callum Reid, the music teacher from her choir. On Monday you cancelled your patients because of this 'family emergency' and cut your hand on a tin of peaches. You had the house cleaned because decorators are coming. You gave the old stair carpets to your cleaner out of kindness. On Tuesday night you were at home asleep.",
      deny: "Deny or deflect: any violence, that Isabel and Nora never left the house, any trip north, the blood, that the carpets were stained with anything but paint, any connection to Glenmorrow. Turn every question back to Isabel's supposed affair with Callum Reid.",
      composure: 85,
      secrets: [
        { id: "s_jul_gone", on: ["ev_callum_alibi", "ev_phone_records", "ev_last_text"],
          brief: "You concede Isabel was not with Callum Reid. You now say she must have gone to a hotel or a friend with Nora and switched her phone off to make you suffer. You admit there was a row on Sunday night about the concert, but insist it was 'only words'.",
          line: { en: "All right, not with him, then. Somewhere. A hotel. She turned her phone off to make me suffer, and it worked. We had words on Sunday. Words, detective. Every marriage has words.", es: "Está bien, con él no, entonces. En otra parte. Un hotel. Apagó el teléfono para hacerme sufrir, y le resultó. Discutimos el domingo. Palabras, detective. Todo matrimonio tiene palabras." } },
        { id: "s_jul_hand", on: ["ev_bathroom", "ev_receipt", "ev_surgery_log"],
          brief: "You insist any blood in the bathroom is your own, from the hand you cut on Monday morning: you bled into the bath while dressing it, and you bought the bleach because you are a doctor and hate mess. You are sweating now.",
          line: { en: "Blood? Mine! I cut my hand to the bone on that wretched tin and stood over the bath trying to stitch it. Of course I bleached it. I am a doctor, I cannot bear filth.", es: "¿Sangre? ¡Mía! Me corté la mano hasta el hueso con esa maldita lata y me quedé encima de la tina tratando de suturarla. Claro que usé cloro. Soy médico, no soporto la suciedad." } },
        { id: "s_jul_carpets", on: ["ev_carpets", "ev_dot_statement", "ev_stairs"],
          brief: "You claim the decorators spilled stain on the carpets and you gave them to Dot because she is poor and you are generous. When pressed on why you would give away carpets before any decorator had come, you lose your temper and shout about being persecuted.",
          line: { en: "The decorators ruined them, and Dot has nothing, so I gave them to her. That is called kindness! You twist every kind thing I do into something filthy. Everyone does. Everyone always has.", es: "Los pintores las arruinaron, y Dot no tiene nada, así que se las di. ¡Eso se llama bondad! Ustedes tuercen cada cosa buena que hago y la vuelven algo sucio. Todos lo hacen. Siempre lo han hecho." } },
        { id: "s_jul_end", needs: ["s_jul_gone"], on: ["ev_overlay", "ev_anpr", "ev_cyclist", "ev_insect_report"], count: 2,
          brief: "Faced with the identification and the record of your car going north, your composure collapses into tears and self-pity. You do not confess outright. You say you loved Isabel more than anyone could, that she was going to leave you and humiliate you, and that Nora 'should never have come out of her room'. Then you catch yourself, go grey, and demand a lawyer.",
          line: { en: "I loved her more than any man could. She was going to leave me, in front of the whole town. And Nora should never have come out of her room... No. I have said nothing. I want a lawyer.", es: "Yo la amaba más de lo que ningún hombre podría. Me iba a dejar, delante de todo el pueblo. Y Nora nunca debió salir de su pieza... No. No he dicho nada. Quiero un abogado." } }
      ],
      quick: [
        { q: { en: "Where is your wife?", es: "¿Dónde está su esposa?" }, a: { en: "In the city, sulking, with Nora to carry her bags. She does this, detective. She will come home when she has punished me enough.", es: "En la ciudad, enojada, con Nora para cargarle las maletas. Lo hace siempre, detective. Volverá cuando me haya castigado lo suficiente." } },
        { q: { en: "What happened to your hand?", es: "¿Qué le pasó en la mano?" }, a: { en: "A tin of peaches, Monday morning. A surgeon defeated by a tin. Laugh if you like, everyone else has.", es: "Una lata de duraznos, el lunes en la mañana. Un cirujano derrotado por una lata. Ríase si quiere, todos los demás lo hicieron." } },
        { q: { en: "Why was the house scrubbed?", es: "¿Por qué restregaron la casa?" }, a: { en: "Decorators are coming. I like a clean house. Since when is cleanliness a crime?", es: "Vienen los pintores. Me gusta una casa limpia. ¿Desde cuándo la limpieza es un delito?" } },
        { q: { en: "Tell me about Callum Reid.", es: "Hábleme de Callum Reid." }, a: { en: "A schoolteacher who sings tenor and looks at other men's wives. Ask him where Isabel is. Ask him, not me.", es: "Un profesor que canta de tenor y mira a las esposas ajenas. Pregúntele a él dónde está Isabel. A él, no a mí." } }
      ] },
    callum: { ch: 2, img: "callum.jpg", loops: { calm: "callum_calm.mp4", nervous: "callum_nervous.mp4" }, voice: "airy", name: "Callum Reid", age: 34,
      role: { en: "Music teacher, Isabel's friend", es: "Profesor de música, amigo de Isabel" },
      persona: "Callum Reid, 34, music teacher at Halford secondary school and tenor in the town choir. Earnest, soft spoken, careful with words, visibly frightened for Isabel. You are innocent. You and Isabel were close friends through the choir and nothing more.",
      story: "Isabel sang alto in your choir. On Saturday 13th she came to a concert in Saltmere with you and your sister Fiona. Dr Ferro was waiting in the car park afterwards; he shouted at Isabel in front of everyone and grabbed her arm. On Sunday you took the 17:05 train to Corrin for your mother's 70th birthday and stayed the night. At 22:40 Isabel texted you that Julian was raging and Nora was with her. Your calls on Monday went to voicemail. You have been afraid ever since.",
      deny: "You have nothing to hide. If asked where you were, give the train, the taxi and your mother's address. You will not invent an affair that did not happen.",
      composure: 90,
      secrets: [
        { id: "s_callum_text", on: ["ev_phone_records", "ev_missing"], gives: ["ev_last_text"],
          brief: "You show the detective Isabel's last text from 22:40 on Sunday, and say you have been sick with guilt for not calling the police that night because she asked you not to call.",
          line: { en: "That was the last thing she sent me. Here. She said not to call, so I didn't. I keep reading it. I should have called someone.", es: "Eso fue lo último que me mandó. Aquí está. Me dijo que no llamara, y no llamé. Lo leo una y otra vez. Debí haber llamado a alguien." } }
      ],
      quick: [
        { q: { en: "What were you to Isabel?", es: "¿Qué era usted para Isabel?" }, a: { en: "A friend. We sing in the same choir. That is all it ever was, whatever he has told you.", es: "Un amigo. Cantamos en el mismo coro. Eso fue todo, diga lo que diga él." } },
        { q: { en: "What happened on Saturday?", es: "¿Qué pasó el sábado?" }, a: { en: "A concert in Saltmere. He was waiting in the car park. He shouted at her in front of everyone and took her by the arm. Fiona and I drove off thinking we had made it worse.", es: "Un concierto en Saltmere. Él la esperaba en el estacionamiento. Le gritó delante de todos y la tomó del brazo. Fiona y yo nos fuimos pensando que lo habíamos empeorado." } },
        { q: { en: "Where were you on Sunday night?", es: "¿Dónde estuvo el domingo en la noche?" }, a: { en: "Corrin. My mum's seventieth. I took the five past five train and a taxi from the station. Ask anyone on Hawes Close.", es: "En Corrin. Los setenta de mi mamá. Tomé el tren de las cinco y cinco y un taxi desde la estación. Pregúntele a cualquiera en Hawes Close." } }
      ] },
    dot: { ch: 2, hidden: true, img: "dot.jpg", loops: { calm: "dot_calm.mp4", nervous: "dot_nervous.mp4" }, voice: "glassy", name: "Dot Keane", age: 57,
      role: { en: "The Ferros' cleaner", es: "Señora del aseo de los Ferro" },
      persona: "Dot Keane, 57, cleaner, widow, plain spoken, warm, a little proud. You are innocent and only now starting to understand what you scrubbed. You speak in short, practical sentences.",
      story: "You clean for the Ferros twice a week. On Monday 15th at seven the doctor phoned and asked you to do the whole house. He said Isabel had gone to the city with Nora. The bath had a yellow brown stain you could not shift. The stair carpets were rolled up in the yard and he said the decorators had spoiled them; he gave them to you with a suit of his. Your brother took them home in his van; you hosed them and the water ran brown. His right hand was bandaged. The door to the top floor was locked all Monday, which it never is. You never saw any decorators.",
      deny: "You have nothing to hide. You are upset that you may have cleaned away evidence.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What did you see on Monday?", es: "¿Qué vio el lunes?" }, a: { en: "A bath I couldn't get clean and a doctor who wouldn't stop talking. And the top floor locked. Six years, that door's never been locked.", es: "Una tina que no pude dejar limpia y un doctor que no paraba de hablar. Y el piso de arriba con llave. En seis años esa puerta nunca había estado con llave." } },
        { q: { en: "Where are the carpets now?", es: "¿Dónde están las alfombras ahora?" }, a: { en: "In my shed. I scrubbed them, but I couldn't bring myself to put them down. Something about them.", es: "En mi galpón. Las restregué, pero no fui capaz de ponerlas. Algo tenían." } },
        { q: { en: "What is the doctor like?", es: "¿Cómo es el doctor?" }, a: { en: "Generous one day, shouting the next. Throws money about when he's sorry. He was sorry a lot.", es: "Generoso un día, a los gritos al siguiente. Tira la plata cuando se arrepiente. Se arrepentía seguido." } }
      ] },
    margaret: { ch: 3, hidden: true, img: "margaret.jpg", loops: { calm: "margaret_calm.mp4", nervous: "margaret_nervous.mp4" }, voice: "glassy", name: "Margaret Penrose", age: 71,
      role: { en: "Neighbour, retired seamstress", es: "Vecina, costurera jubilada" },
      persona: "Margaret Penrose, 71, retired seamstress who lives across the lane from the Ferros. Precise, unsentimental, proud of her needlework, fond of Nora. A light sleeper.",
      story: "In August you gave Nora your old navy fleece because she was always cold. When the left elbow wore through you patched it with grey cloth from your scrap bag and red wool, in blanket stitch. On Sunday night 14th you heard raised voices from number 9 around ten, mostly his. Later, around two in the morning, you heard the bath running for a long time, which you thought odd. You did not see Nora or Isabel leave on Monday morning, and you were up from six.",
      deny: "You have nothing to hide.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "How do you know this fleece?", es: "¿Cómo reconoce este polar?" }, a: { en: "I patched it. Grey square, red wool, blanket stitch. I would know my own stitching on the moon.", es: "Yo le puse el parche. Cuadrado gris, lana roja, punto de festón. Reconocería mis puntadas hasta en la luna." } },
        { q: { en: "Did you hear anything that Sunday?", es: "¿Oyó algo ese domingo?" }, a: { en: "Shouting about ten, his mostly. Then nothing. Then the bath running at two in the morning, on and on. Who runs a bath at two in the morning?", es: "Gritos como a las diez, de él sobre todo. Después nada. Después la tina corriendo a las dos de la mañana, sin parar. ¿Quién se da un baño a las dos de la mañana?" } },
        { q: { en: "Did you see them leave on Monday?", es: "¿Las vio irse el lunes?" }, a: { en: "I was up at six and at my window till nine. Nobody left that house but him, in his car, to the shops.", es: "Me levanté a las seis y estuve en la ventana hasta las nueve. Nadie salió de esa casa salvo él, en su auto, a las tiendas." } }
      ] }
  },

  dispatch: [
    { id: "d_tip", when: { started: true }, delay: 45, from: "Sgt. Okafor",
      text: { en: "Pathologist rang. Whoever did the cutting had done it before, on a table, with training. Keep that in your pocket. And get the insects to the lab early: bugs keep their own clock and it runs slow.", es: "Llamó el patólogo. Quien hizo los cortes ya lo había hecho antes, en una mesa, con formación. Guárdese eso. Y mande los insectos al laboratorio pronto: los bichos llevan su propio reloj y es lento." } },
    { id: "d_insects", when: { labDone: "ev_larvae" }, delay: 5, from: { en: "Forensic entomologist", es: "Entomóloga forense" }, gives: ["ev_insect_report"],
      text: { en: "Report on the Garrow Glen flies is in your evidence. Short version: the bundles were out in the open from about the 16th or 17th. Whatever happened, happened before that.", es: "El informe de las moscas de la cañada Garrow está en su evidencia. En corto: los bultos estuvieron a la intemperie desde el 16 o 17. Lo que haya pasado, pasó antes." } },
    { id: "d_overlay", when: { labDone: "ev_portraits" }, delay: 5, from: { en: "Forensic anthropology unit", es: "Unidad de antropología forense" }, gives: ["ev_overlay"],
      text: { en: "Superimposition finished. Two strong fits, and the swapped pairs do not fit at all. DNA will take weeks, but I would be surprised. Report attached.", es: "Terminamos la superposición. Dos coincidencias fuertes, y los pares cruzados no calzan para nada. El ADN tardará semanas, pero me sorprendería. Adjunto el informe." } },
    { id: "d_cyclist", when: { ch: 3 }, delay: 30, from: { en: "Mossford Police", es: "Policía de Mossford" }, gives: ["ev_cyclist"],
      text: { en: "Saw your bulletin about Dr Ferro. We had a cyclist clipped on our high street at 06:22 on the 17th. Driver said he was a doctor in a hurry. The plate is his. Log attached.", es: "Vimos su boletín sobre el Dr. Ferro. El 17 a las 06:22 un auto rozó a un ciclista en nuestra calle principal. El conductor dijo que era un médico apurado. La patente es suya. Adjunto el registro." } },
    { id: "d_fiscal", when: { solved: 7 }, delay: 15, from: { en: "Prosecutor's office", es: "Fiscalía" },
      text: { en: "Two names, a date and a car on the road at two in the morning. That is a case. Tell me who, why, where it happened and how they got to the bridge, and I will charge.", es: "Dos nombres, una fecha y un auto en la carretera a las dos de la mañana. Eso es un caso. Dígame quién, por qué, dónde ocurrió y cómo llegaron al puente, y presento cargos." } }
  ],

  deductions: [
    { id: 1, ch: 1, q: { en: "Where did the newspaper come from?", es: "¿De dónde salió el periódico?" },
      concl: { en: "Halford. The insert inside was printed only for Halford and Saltmere, 140 km south. Whoever wrapped these bundles bought a paper there on or after Sunday 14th.", es: "De Halford. El suplemento de adentro se imprimió solo para Halford y Saltmere, a 140 km al sur. Quien envolvió estos bultos compró un diario allá el domingo 14 o después." },
      needs: ["ev_newspaper", "ev_print_record"],
      hints: [
        { en: "A national paper is sold everywhere. Is all of it?", es: "Un diario nacional se vende en todas partes. ¿Todo él?" },
        { en: "Look closer at the newspaper, then ask the print centre where that insert went.", es: "Mire de cerca el periódico y luego pregunte al centro de impresión adónde fue ese suplemento." },
        { en: "Attach the newspaper from the wrappings and the Sunday Ledger distribution record.", es: "Adjunte el periódico de los envoltorios y el registro de distribución del Sunday Ledger." } ] },
    { id: 2, ch: 1, q: { en: "Who could the two women be?", es: "¿Quiénes podrían ser las dos mujeres?" },
      concl: { en: "Isabel Ferro and her housekeeper Nora Blake, both missing from 9 Linden Row, Halford, since Sunday 14th. Their ages and heights match individuals A and B.", es: "Isabel Ferro y su empleada Nora Blake, ambas desaparecidas de Linden Row 9, Halford, desde el domingo 14. Sus edades y estaturas coinciden con los individuos A y B." },
      needs: ["ev_missing", "ev_pm_prelim"],
      hints: [
        { en: "The paper points to a town. Who is missing there?", es: "El papel apunta a un pueblo. ¿Quién falta ahí?" },
        { en: "Ask Halford police for missing women and compare them with the pathologist's ages and heights.", es: "Pida a la policía de Halford las mujeres desaparecidas y compárelas con las edades y estaturas del patólogo." },
        { en: "Attach the Halford missing person reports and the pathologist's preliminary findings.", es: "Adjunte las denuncias de desaparición de Halford y el informe preliminar del patólogo." } ] },
    { id: 3, ch: 2, q: { en: "What happened inside 9 Linden Row?", es: "¿Qué pasó dentro de Linden Row 9?" },
      concl: { en: "Blood was shed in that house and cleaned away. The bathroom was scrubbed and bleached, and the stained stair carpets were given to the cleaner the next morning.", es: "En esa casa se derramó sangre y se limpió. El baño fue restregado con cloro, y las alfombras manchadas de la escalera se le regalaron a la señora del aseo a la mañana siguiente." },
      needs: ["ev_bathroom", "ev_dot_statement", "ev_carpets"],
      hints: [
        { en: "A house that clean is hiding something. So is anything that left it.", es: "Una casa tan limpia esconde algo. También lo que salió de ella." },
        { en: "Search the bathroom, then ask the cleaner what she took home.", es: "Revise el baño y luego pregúntele a la señora del aseo qué se llevó a su casa." },
        { en: "Attach the bathroom, Dot Keane's statement and the stair carpets in her shed.", es: "Adjunte el baño, la declaración de Dot Keane y las alfombras de su galpón." } ] },
    { id: 4, ch: 2, q: { en: "Did Isabel run off with Callum Reid?", es: "¿Isabel se fugó con Callum Reid?" },
      concl: { en: "No. Callum was 260 km away in Corrin all night, and both women's phones went dark at Linden Row before midnight on Sunday and never reconnected. They never left.", es: "No. Callum estuvo a 260 km, en Corrin, toda la noche, y los teléfonos de ambas se apagaron en Linden Row antes de la medianoche del domingo y nunca volvieron a conectarse. Nunca se fueron." },
      needs: ["ev_callum_alibi", "ev_phone_records"],
      hints: [
        { en: "The doctor has an answer ready for everything. Check the one he keeps repeating.", es: "El doctor tiene una respuesta lista para todo. Verifique la que repite una y otra vez." },
        { en: "Check where Callum Reid was on Sunday night, and where the women's phones were.", es: "Verifique dónde estaba Callum Reid el domingo en la noche y dónde estaban los teléfonos de ellas." },
        { en: "Attach Callum Reid's movements and the phone records of Isabel and Nora.", es: "Adjunte los movimientos de Callum Reid y los registros telefónicos de Isabel y Nora." } ] },
    { id: 5, ch: 3, q: { en: "Can we prove who they are?", es: "¿Podemos probar quiénes son?" },
      concl: { en: "Yes. The skulls fit the family photographs at almost every point, and the fleece with the red wool patch was given to Nora by her neighbour. Isabel Ferro and Nora Blake.", es: "Sí. Los cráneos calzan con las fotografías familiares en casi todos los puntos, y el polar del parche de lana roja se lo regaló a Nora su vecina. Isabel Ferro y Nora Blake." },
      needs: ["ev_overlay", "ev_garment", "ev_margaret_statement"],
      hints: [
        { en: "Without faces, use what faces sit on. And what someone else made by hand.", es: "Sin rostros, use lo que hay debajo de ellos. Y lo que alguien hizo a mano." },
        { en: "Send the family photographs to the lab, and show the fleece to the neighbours on Linden Row.", es: "Mande las fotografías familiares al laboratorio y muestre el polar a los vecinos de Linden Row." },
        { en: "Attach the photo superimposition report, the navy fleece jacket and Margaret Penrose's statement.", es: "Adjunte el informe de superposición fotográfica, la chaqueta polar azul marino y la declaración de Margaret Penrose." } ] },
    { id: 6, ch: 3, q: { en: "When did they die, and who had the skill?", es: "¿Cuándo murieron y quién tenía la destreza?" },
      concl: { en: "Between Sunday night and the 17th, before the flies found the bundles. The work needed surgical training. The trained surgeon in that house cancelled every patient at seven the next morning and turned up with a bandaged hand.", es: "Entre el domingo en la noche y el 17, antes de que las moscas llegaran a los bultos. El trabajo requería formación quirúrgica. El cirujano de esa casa canceló a todos sus pacientes a las siete de la mañana siguiente y apareció con la mano vendada." },
      needs: ["ev_insect_report", "ev_pm_prelim", "ev_surgery_log"],
      hints: [
        { en: "The flies have a clock. So does a doctor's appointment book.", es: "Las moscas tienen un reloj. La agenda de un médico también." },
        { en: "Wait for the entomology report, then set it against the pathologist and the practice manager.", es: "Espere el informe de entomología y compárelo con el patólogo y la administradora de la consulta." },
        { en: "Attach the forensic entomology report, the pathologist's preliminary findings and the practice manager's notes.", es: "Adjunte el informe de entomología forense, el informe preliminar del patólogo y las notas de la administradora." } ] },
    { id: 7, ch: 3, q: { en: "How did the remains reach Garrow Glen?", es: "¿Cómo llegaron los restos a la cañada Garrow?" },
      concl: { en: "In Dr Ferro's car. It went north past the Glenmorrow turn-off at 01:56 on the 17th and came back south, clipping a cyclist in Mossford on the way home.", es: "En el auto del Dr. Ferro. Pasó hacia el norte por el desvío a Glenmorrow a las 01:56 del 17 y volvió al sur, rozando a un ciclista en Mossford de regreso." },
      needs: ["ev_anpr", "ev_cyclist"],
      hints: [
        { en: "140 km is a long way to carry anything. Something saw the car.", es: "140 km es mucho para cargar algo. Algo vio el auto." },
        { en: "Read the Mossford incident log, then run the plate through the reader network.", es: "Lea el registro de Mossford y luego busque la patente en la red de lectores." },
        { en: "Attach the plate reader hits and the Mossford incident log.", es: "Adjunte las lecturas de patente y el registro de incidente de Mossford." } ] }
  ],

  accuse: {
    labels: {
      weapon: { en: "Where they were killed", es: "Dónde las mataron" },
      entry: { en: "How the remains reached the ravine", es: "Cómo llegaron los restos a la cañada" } },
    suspects: [
      { id: "julian", name: "Dr. Julian Ferro" }, { id: "callum", name: "Callum Reid" }, { id: "dot", name: "Dot Keane" },
      { id: "stranger", name: { en: "An unknown attacker", es: "Un atacante desconocido" } } ],
    guilty: ["julian"],
    motives: [
      { id: "jealous", ok: true, label: { en: "Jealous rage: he believed Isabel was leaving him, and Nora saw what he did", es: "Furia celosa: creía que Isabel lo dejaba, y Nora vio lo que hizo" } },
      { id: "money", label: { en: "Money: Isabel's family inheritance", es: "Dinero: la herencia de la familia de Isabel" } },
      { id: "reject", label: { en: "Isabel had turned down Callum's advances", es: "Isabel había rechazado las insinuaciones de Callum" } },
      { id: "rob", label: { en: "A burglary that went wrong", es: "Un robo que salió mal" } } ],
    weapon: "ev_bathroom",
    entry: ["ev_anpr", "ev_cyclist"]
  },

  debrief: {
    happened: { en: "Julian Ferro had been jealous of his wife for years, and the concert on Saturday tipped him over. On Sunday night, after Isabel's last message to a friend, he attacked her at home. Nora, who had stayed close to her all evening, saw it, and he killed her too. He spent the night in the bathroom using his surgical training to make both women impossible to recognise. On Monday he cancelled his patients, bought bleach, had his cleaner scrub the house and gave her the stained carpets. On Tuesday night he drove 140 km north and dropped the bundles from Garrow Bridge, wrapped in a newspaper printed only for his own town. He lied to both families, blamed a music teacher who was 260 km away, and was caught by a local insert, a neighbour's red wool patch, the flies, and a cyclist who wrote down his plate.", es: "Julian Ferro llevaba años celoso de su esposa, y el concierto del sábado lo desbordó. El domingo en la noche, después del último mensaje de Isabel a un amigo, la atacó en la casa. Nora, que estuvo junto a ella toda la noche, lo vio, y él la mató también. Pasó la noche en el baño usando su formación quirúrgica para que ninguna de las dos pudiera ser reconocida. El lunes canceló a sus pacientes, compró cloro, hizo que la señora del aseo restregara la casa y le regaló las alfombras manchadas. El martes en la noche manejó 140 km al norte y arrojó los bultos desde el puente Garrow, envueltos en un periódico impreso solo para su propio pueblo. Les mintió a ambas familias, culpó a un profesor de música que estaba a 260 km, y lo atraparon un suplemento local, el parche de lana roja de una vecina, las moscas y un ciclista que anotó su patente." },
    real: { en: "Inspired by a 1935 case in Britain. In September that year, the remains of two women were found in a ravine near Moffat, in southern Scotland, wrapped in clothing and newspaper. One sheet came from a special local slip edition of a national Sunday paper that had been sold only around Lancaster and Morecambe. That led police to Lancaster, where a doctor's wife and the family's young housemaid had disappeared. The doctor said his wife had left him; he was known for violent jealousy. Investigators found signs of heavy cleaning and traces of blood in the house, above all in the bathroom, and carpets he had given away. Some remains were wrapped in a child's romper suit that an acquaintance had given to the housemaid. The victims were identified with methods that were new at the time, including superimposing photographs of the women onto the skulls, and insect evidence helped to date the deaths. The case is often cited as a landmark in forensic science. The doctor was convicted and hanged in 1936.", es: "Inspirado en un caso de 1935 en Gran Bretaña. En septiembre de ese año se hallaron los restos de dos mujeres en una quebrada cerca de Moffat, en el sur de Escocia, envueltos en ropa y periódico. Una hoja provenía de una edición especial local de un diario dominical nacional que solo se había vendido en la zona de Lancaster y Morecambe. Eso llevó a la policía a Lancaster, donde habían desaparecido la esposa de un médico y la joven empleada doméstica de la familia. El médico dijo que su esposa lo había dejado; era conocido por sus celos violentos. Los investigadores hallaron señales de una limpieza intensa y rastros de sangre en la casa, sobre todo en el baño, y alfombras que él había regalado. Algunos restos venían envueltos en un mameluco de niño que una conocida le había regalado a la empleada. Las víctimas fueron identificadas con métodos nuevos para la época, entre ellos superponer fotografías de las mujeres sobre los cráneos, y la evidencia de insectos ayudó a fechar las muertes. El caso suele citarse como un hito de la ciencia forense. El médico fue condenado y ahorcado en 1936." },
    fact: { en: "From the real case: the remains in a ravine across a border, wrapped in clothing and newspaper; the local slip edition that pointed to one town; the doctor's wife and the housemaid missing; his story that his wife had left; his violent jealousy; the heavy cleaning and the bathroom; the carpets given away; a garment traced through someone who had given it to the housemaid; identification by photo superimposition; insect evidence to date the deaths.\n\nInvented for the game: every name and place, the present-day setting, the adult housekeeper (in 1935 the housemaid was very young), the fleece and the neighbour's patch, the music teacher, the phone and rail records, the plate readers and the cyclist in Mossford.", es: "Del caso real: los restos en una quebrada al otro lado de un límite, envueltos en ropa y periódico; la edición especial local que apuntó a un pueblo; la desaparición de la esposa del médico y de la empleada; su versión de que su esposa lo había dejado; sus celos violentos; la limpieza intensa y el baño; las alfombras regaladas; una prenda rastreada gracias a alguien que se la había regalado a la empleada; la identificación por superposición fotográfica; la evidencia de insectos para fechar las muertes.\n\nInventado para el juego: todos los nombres y lugares, la época actual, la empleada adulta (en 1935 la empleada era muy joven), el polar y el parche de la vecina, el profesor de música, los registros telefónicos y de tren, los lectores de patentes y el ciclista de Mossford." }
  }
});
