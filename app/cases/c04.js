/* Cold Files, case 04 "The Third Bride". All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c04", order: 4, media: "media/c04/", chapters: 3,
  length: { en: "30 min", es: "30 min" },
  title: { en: "The Third Bride", es: "La Tercera Novia" },
  tagline: {
    en: "A bride drowns in her bath one week after the wedding. Her husband calls it a tragedy. Somebody else has seen this tragedy before.",
    es: "Una novia se ahoga en la tina una semana después de la boda. Su esposo dice que fue una tragedia. Alguien más ya vio esta tragedia antes."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: { en: ["Death by drowning (not shown)", "Deception in a marriage"], es: ["Muerte por ahogamiento (no se muestra)", "Engaño en un matrimonio"] },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Okafor. Rowan Court, Halford. Clara Shaw, thirty six, a librarian, found drowned in her bath on Saturday. She had been married exactly one week. The husband says she had dizzy spells and he only popped out to the shop. The coroner's officer is ready to call it an accident. I am not. Healthy women do not drown in a bath. Check his times, read the paperwork, and find out who gains.",
    es: "Buenos días, detective. Okafor. Rowan Court, Halford. Clara Shaw, treinta y seis años, bibliotecaria, hallada ahogada en su tina el sábado. Llevaba exactamente una semana casada. El esposo dice que tenía mareos y que él solo salió un momento a la tienda. El oficial forense está listo para llamarlo accidente. Yo no. Una mujer sana no se ahoga en una tina. Revise sus horarios, lea los papeles y averigüe quién gana."
  },
  goodLine: { en: "The man called Adrian Shaw is charged. Case closed.", es: "El hombre llamado Adrian Shaw queda acusado. Caso cerrado." },

  evidence: {
    ev_call: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Emergency call, 10:52", es: "Llamada de emergencia, 10:52" },
      text: { en: "HALFORD EMERGENCY SERVICES · CALL RECORD\nSaturday 8 November, 10:52\nCaller: Adrian Shaw, Flat 3, 12 Rowan Court\n\n\"It's my wife. She's in the bath, she's under the water, she's not breathing. I've just come in from the shop. I pulled her out. Please hurry.\"\n\nParamedics on scene 11:01. Clara Shaw, 36, pronounced dead 11:14.\nFirst officer: husband distressed, sleeves soaked. Bathroom tidy.", es: "SERVICIOS DE EMERGENCIA DE HALFORD · REGISTRO DE LLAMADA\nSábado 8 de noviembre, 10:52\nLlama: Adrian Shaw, depto. 3, Rowan Court 12\n\n\"Es mi esposa. Está en la tina, está bajo el agua, no respira. Acabo de llegar de la tienda. La saqué. Por favor, rápido.\"\n\nParamédicos en el lugar 11:01. Clara Shaw, 36, declarada muerta a las 11:14.\nPrimer agente: esposo alterado, mangas empapadas. Baño ordenado." } },
    ev_account: { ch: 1, start: true, kind: "statement", level: 0,
      name: { en: "The husband's first account", es: "Primer relato del esposo" },
      text: { en: "Adrian Shaw, 44, at the scene, 11:40:\n\n\"I ran Clara a bath at about ten. She'd had one of her headaches. At ten past ten I went out to Patel's on the corner for milk and eggs. I came back at about quarter to eleven and called up to her. No answer. She was under the water. I got her out and phoned you. The doctor warned us about her dizzy spells. I should never have left her.\"", es: "Adrian Shaw, 44, en el lugar, 11:40:\n\n\"Le preparé un baño a Clara como a las diez. Había tenido uno de sus dolores de cabeza. A las diez y diez salí a lo de Patel, en la esquina, por leche y huevos. Volví como a las once menos cuarto y la llamé. No contestó. Estaba bajo el agua. La saqué y los llamé. El médico nos advirtió de sus mareos. Nunca debí dejarla sola.\"" } },
    ev_bathroom: { ch: 1, kind: "image", media: "bathroom.jpg", level: 1,
      name: { en: "The bathroom", es: "El baño" },
      text: { en: "The bath is still full; the water is cold and clear. No water on the floor and the bath mat is dry. Shampoo bottles still stand in a row on the rim. Nothing is knocked over. There is no sign anyone fought for breath here.", es: "La tina sigue llena; el agua está fría y limpia. No hay agua en el piso y el tapete está seco. Las botellas de champú siguen en fila sobre el borde. Nada está volcado. No hay señal de que alguien haya luchado por respirar aquí." },
      hidden: { en: "Inside length of the bath: 1.52 m. Clara was 1.70 m tall. Sitting in it, her feet would rest against the tap end.", es: "Largo interior de la tina: 1.52 m. Clara medía 1.70 m. Sentada, sus pies quedarían apoyados en el extremo de la llave." } },
    ev_receipt: { ch: 1, kind: "doc", level: 0,
      name: { en: "Corner shop receipt", es: "Recibo de la tienda de la esquina" },
      text: { en: "PATEL'S CONVENIENCE · 2 Rowan Parade\nSat 08/11   10:41\n\nMilk 2L\nEggs x6\nBread, white\n\nPaid by card ending 7731 (A. SHAW)\n\nWalk from Rowan Court: 4 minutes.", es: "PATEL'S CONVENIENCE · Rowan Parade 2\nSáb 08/11   10:41\n\nLeche 2L\nHuevos x6\nPan blanco\n\nPagado con tarjeta terminada en 7731 (A. SHAW)\n\nCaminando desde Rowan Court: 4 minutos." },
      hidden: { en: "Mr. Patel's door camera: Adrian Shaw walks in at 10:38, coming from the direction of Rowan Court. If he left at 10:10, where were the other 24 minutes?", es: "Cámara de la puerta del señor Patel: Adrian Shaw entra a las 10:38, viniendo desde Rowan Court. Si salió a las 10:10, ¿dónde estuvieron los otros 24 minutos?" } },
    ev_will: { ch: 1, kind: "doc", level: 0,
      name: { en: "Clara's will", es: "Testamento de Clara" },
      text: { en: "LAST WILL · Clara Anne Shaw (née Whitlow)\nDated: Monday 3 November, two days after the marriage\nPrepared by: QuickWill home visit service, at Rowan Court\n\n\"I leave my entire estate to my husband, Adrian Shaw.\"\n\nEstate noted by the will-writer: her own flat on Mercer Street (no mortgage), savings of about 61,000.\n\nSigned the same morning: a mirror will by Adrian Shaw leaving everything to Clara.\nAssets declared by Adrian Shaw: none. Bank balance: 212.", es: "TESTAMENTO · Clara Anne Shaw (de soltera Whitlow)\nFecha: lunes 3 de noviembre, dos días después de la boda\nRedactado por: servicio a domicilio QuickWill, en Rowan Court\n\n\"Dejo todos mis bienes a mi esposo, Adrian Shaw.\"\n\nBienes anotados por el redactor: su propio departamento en la calle Mercer (sin hipoteca), ahorros de unos 61,000.\n\nFirmado esa misma mañana: un testamento espejo de Adrian Shaw que deja todo a Clara.\nBienes declarados por Adrian Shaw: ninguno. Saldo bancario: 212." } },
    ev_lease: { ch: 1, kind: "doc", level: 0,
      name: { en: "Letting agreement for the flat", es: "Contrato de arriendo del departamento" },
      text: { en: "LETTING AGREEMENT · Flat 3, 12 Rowan Court (furnished)\n\nTenant: Adrian Shaw\nTerm: one month from Friday 31 October\nRent: paid in cash, in advance\nReferences: none provided. Extra deposit taken instead.", es: "CONTRATO DE ARRIENDO · depto. 3, Rowan Court 12 (amueblado)\n\nArrendatario: Adrian Shaw\nPlazo: un mes desde el viernes 31 de octubre\nRenta: pagada en efectivo, por adelantado\nReferencias: ninguna. Se cobró un depósito extra a cambio." },
      hidden: { en: "Agent's note on the file: \"Turned down two cheaper flats because they only had showers. Insisted on a bathtub.\"", es: "Nota del agente en el expediente: \"Rechazó dos departamentos más baratos porque solo tenían ducha. Insistió en que tuviera tina.\"" } },
    ev_planner: { ch: 1, kind: "doc", level: 0,
      name: { en: "Clara's planner", es: "Agenda de Clara" },
      text: { en: "CLARA'S PLANNER · this week\n\nSat 1   WEDDING!! Registry office 11:00\nMon 3   Will-writer here 10:00 (A says \"just sensible\")\nTue 4   Halden Life forms (A filling in)\nWed 5   Dr Feld 16:00. A booked it. Headaches?? I don't get headaches\nFri 7   Library, late shift\nSat 8   A making breakfast. Call Beth\nSun 9   Lunch at Beth's", es: "AGENDA DE CLARA · esta semana\n\nSáb 1   ¡¡BODA!! Registro civil 11:00\nLun 3   Redactor de testamentos aquí 10:00 (A dice \"es lo sensato\")\nMar 4   Formularios de Halden Life (los llena A)\nMié 5   Dr. Feld 16:00. Lo agendó A. ¿¿Dolores de cabeza?? Yo no tengo\nVie 7   Biblioteca, turno tarde\nSáb 8   A hace el desayuno. Llamar a Beth\nDom 9   Almuerzo en lo de Beth" },
      hidden: { en: "Inside the back cover, in pencil: \"new phone code 1708\".", es: "En el interior de la contratapa, a lápiz: \"nuevo código del teléfono 1708\"." } },
    ev_phone: { ch: 1, kind: "device", level: 0,
      name: { en: "Clara's phone", es: "Teléfono de Clara" },
      text: { en: "Found on the bedside table, locked. A magistrate must release it before you can open it.", es: "Hallado en la mesa de noche, bloqueado. Un juez debe autorizarlo antes de que pueda abrirlo." } },
    ev_beth_texts: { ch: 1, kind: "statement", level: 0,
      name: { en: "Clara's last messages to her sister", es: "Últimos mensajes de Clara a su hermana" },
      text: { en: "Beth Whitlow, 33, Clara's sister, shows her phone:\n\nSat 10:19  Beth: How's married life, Mrs Shaw?? x\nSat 10:24  Clara: He's running me a bath and fussing over the temperature haha. Says I need to relax after my \"dizzy spell\". I've never felt better. Call you after x\nSat 10:25  Beth: Lucky you. Call me!!\n\nClara never called.", es: "Beth Whitlow, 33, hermana de Clara, muestra su teléfono:\n\nSáb 10:19  Beth: ¿¿Qué tal la vida de casada, señora Shaw?? x\nSáb 10:24  Clara: Me está preparando la tina y anda muy preocupado por la temperatura jaja. Dice que tengo que relajarme después de mi \"mareo\". Nunca me sentí mejor. Te llamo después x\nSáb 10:25  Beth: Qué suerte. ¡¡Llámame!!\n\nClara nunca llamó." } },
    ev_policy: { ch: 1, kind: "doc", level: 0,
      name: { en: "Life insurance policy", es: "Póliza de seguro de vida" },
      text: { en: "HALDEN LIFE · POLICY SUMMARY\n\nLife insured: Clara Shaw\nSum assured: 250,000\nAccidental death: additional 250,000\nBeneficiary: Adrian Shaw (husband)\n\nApplied online: Tuesday 4 November, 13:22\nCover started: Thursday 6 November\nFirst premium paid from: Clara Shaw's current account\nMedical history declared: none", es: "HALDEN LIFE · RESUMEN DE PÓLIZA\n\nAsegurada: Clara Shaw\nSuma asegurada: 250,000\nMuerte accidental: 250,000 adicionales\nBeneficiario: Adrian Shaw (esposo)\n\nSolicitada en línea: martes 4 de noviembre, 13:22\nCobertura desde: jueves 6 de noviembre\nPrimera prima pagada desde: cuenta corriente de Clara Shaw\nHistorial médico declarado: ninguno" },
      hidden: { en: "All policy documents went to an email address created the day before the wedding, registered to Adrian Shaw. Clara never received a copy.", es: "Todos los documentos de la póliza se enviaron a un correo creado el día antes de la boda, registrado a nombre de Adrian Shaw. Clara nunca recibió una copia." } },
    ev_doctor: { ch: 1, kind: "doc", level: 0,
      name: { en: "GP consultation note", es: "Nota de consulta médica" },
      text: { en: "KESTREL SURGERY · CONSULTATION NOTE\nPatient: Clara Shaw, 36 · Dr. S. Feld\nWednesday 5 November, 16:00\n\nAttended with husband, who did most of the talking.\nHusband reports: headaches; one \"fainting spell\" on the stairs on Sunday.\nPatient: vague, says she feels well, does not recall fainting.\nExam: BP 118/76. Neurological exam normal. No abnormality found.\nAdvice: fluids, rest, return if symptoms recur.\n\nNote: husband asked whether a dizzy spell could be dangerous in a hot bath. Advised to avoid very hot baths if feeling faint.", es: "CONSULTORIO KESTREL · NOTA DE CONSULTA\nPaciente: Clara Shaw, 36 · Dr. S. Feld\nMiércoles 5 de noviembre, 16:00\n\nAsiste con su esposo, quien habló casi todo el tiempo.\nEl esposo refiere: dolores de cabeza; un \"desmayo\" en la escalera el domingo.\nPaciente: imprecisa, dice sentirse bien, no recuerda haberse desmayado.\nExamen: PA 118/76. Examen neurológico normal. Sin hallazgos.\nIndicación: líquidos, reposo, volver si se repiten los síntomas.\n\nNota: el esposo preguntó si un mareo podía ser peligroso en un baño caliente. Se aconsejó evitar baños muy calientes si se siente débil." } },
    ev_callum_shift: { ch: 1, kind: "doc", level: 0,
      name: { en: "Fire station watch log", es: "Bitácora de la estación de bomberos" },
      text: { en: "HALFORD FIRE STATION · WATCH LOG\nSaturday 8 November · Red Watch · 08:00 to 18:00\nFirefighter Daniel Croft: on duty, engine 1\n\n10:12  call-out: car fire, Harrow Bypass\n10:31  on scene (engine GPS)\n11:20  returned to station\n\nHarrow Bypass to Rowan Court: 25 minutes by car.", es: "ESTACIÓN DE BOMBEROS DE HALFORD · BITÁCORA\nSábado 8 de noviembre · Guardia Roja · 08:00 a 18:00\nBombero Daniel Croft: de servicio, carro 1\n\n10:12  salida: auto en llamas, circunvalación Harrow\n10:31  en el lugar (GPS del carro)\n11:20  regreso a la estación\n\nDe la circunvalación Harrow a Rowan Court: 25 minutos en auto." } },
    ev_msgs_adrian: { ch: 1, kind: "clip", level: 0,
      name: { en: "Recovered messages from Adrian", es: "Mensajes recuperados de Adrian" },
      text: { en: "Thu 30 Oct 21:14  Adrian: After the wedding we should both do wills. I'd hate you left with nothing if anything happened to me x\nMon 3 Nov 08:02  Adrian: Will-writer at 10. Don't mention it to Beth, she already thinks I'm after your money\nTue 4 Nov 13:40  Adrian: Did you sign the Halden bit? Just a formality, love. Everyone does it\nWed 5 Nov 15:10  Adrian: Meet you at the surgery. Tell him about your dizzy spell on Sunday\nWed 5 Nov 15:12  Clara: What dizzy spell? I felt fine?\nWed 5 Nov 15:13  Adrian: You went white on the stairs. Trust me. Better safe x\nFri 7 Nov 22:30  Adrian: Tomorrow I'll run you a proper bath. You've earned it x", es: "Jue 30 oct 21:14  Adrian: Después de la boda hagamos testamento los dos. No quiero que te quedes sin nada si me pasa algo x\nLun 3 nov 08:02  Adrian: El de los testamentos viene a las 10. No le digas a Beth, ya cree que ando detrás de tu dinero\nMar 4 nov 13:40  Adrian: ¿Firmaste lo de Halden? Es un trámite, amor. Todo el mundo lo hace\nMié 5 nov 15:10  Adrian: Te veo en el consultorio. Cuéntale del mareo del domingo\nMié 5 nov 15:12  Clara: ¿Qué mareo? ¿Yo estaba bien?\nMié 5 nov 15:13  Adrian: Te pusiste blanca en la escalera. Confía en mí. Mejor prevenir x\nVie 7 nov 22:30  Adrian: Mañana te preparo un buen baño. Te lo mereces x" } },
    ev_activity: { ch: 1, kind: "clip", level: 0,
      name: { en: "Phone activity log", es: "Registro de actividad del teléfono" },
      text: { en: "Clara's phone, Saturday 8 November:\n\n10:24  message sent to Beth\n10:25  screen off\n10:49  unlocked with the passcode\n10:49  thread \"Adrian\" deleted (38 messages)\n10:50  screen off\n\nThe phone never left the flat. At 10:49 Clara was already in the bath. The emergency call came from Adrian's phone at 10:52.", es: "Teléfono de Clara, sábado 8 de noviembre:\n\n10:24  mensaje enviado a Beth\n10:25  pantalla apagada\n10:49  desbloqueado con el código\n10:49  conversación \"Adrian\" eliminada (38 mensajes)\n10:50  pantalla apagada\n\nEl teléfono nunca salió del departamento. A las 10:49 Clara ya estaba en la tina. La llamada de emergencia salió del teléfono de Adrian a las 10:52." } },
    ev_selfie: { ch: 1, kind: "image", media: "selfie.jpg", level: 0,
      name: { en: "Wedding day photo", es: "Foto del día de la boda" },
      text: { en: "On Clara's phone, Saturday 1 November: Clara and Adrian outside Halford registry office, confetti in her hair. He is clean shaven, no glasses.", es: "En el teléfono de Clara, sábado 1 de noviembre: Clara y Adrian afuera del registro civil de Halford, con confeti en el pelo de ella. Él, sin barba ni lentes." },
      hidden: { en: "A thin pale scar cuts through his left eyebrow.", es: "Una cicatriz fina y pálida le cruza la ceja izquierda." } },
    ev_gordon_msg: { ch: 2, kind: "statement", level: 0,
      name: { en: "Message from Gordon Ames", es: "Mensaje de Gordon Ames" },
      text: { en: "Gordon Ames, 66, Bramford, via Bramford Police:\n\n\"This morning I read about a bride found dead in her bath in Halford, a week after her wedding. Two years ago my daughter Rachel died the same way, twenty-three days after she married a man called Neil Barrow. He had her make a will. He took her to a doctor about 'fits' she never had. The inquest said accident. Then he was gone. I have attached the only photo I have of him. Please look at it.\"", es: "Gordon Ames, 66, Bramford, a través de la Policía de Bramford:\n\n\"Esta mañana leí sobre una novia hallada muerta en su tina en Halford, una semana después de su boda. Hace dos años mi hija Rachel murió igual, veintitrés días después de casarse con un hombre llamado Neil Barrow. Le hizo hacer un testamento. La llevó al médico por unas 'convulsiones' que nunca tuvo. La investigación dijo accidente. Y él desapareció. Adjunto la única foto que tengo de él. Por favor, mírela.\"" } },
    ev_barrow_photo: { ch: 2, kind: "image", media: "barrow.jpg", level: 0,
      name: { en: "Rachel's wedding photo", es: "Foto de la boda de Rachel" },
      text: { en: "Sent by Gordon Ames. Bramford registry office, two years ago: Rachel beside her new husband, \"Neil Barrow\", who wears a full beard and glasses.", es: "Enviada por Gordon Ames. Registro civil de Bramford, hace dos años: Rachel junto a su nuevo esposo, \"Neil Barrow\", con barba completa y lentes." },
      hidden: { en: "Above his left eye, a thin pale scar cuts through the eyebrow.", es: "Sobre el ojo izquierdo, una cicatriz fina y pálida le cruza la ceja." } },
    ev_rachel_inquest: { ch: 2, kind: "doc", level: 0,
      name: { en: "Rachel Barrow inquest file", es: "Expediente de la investigación de Rachel Barrow" },
      text: { en: "BRAMFORD CORONER'S COURT · INQUEST SUMMARY\n\nDeceased: Rachel Barrow (née Ames), 31\nDied: two years ago, 23 days after her marriage, in the bath of a rented flat, 4 Kiln Street, Bramford\nFound by: her husband, Neil Barrow, on his return from the chemist\n\nGP saw her 6 days before her death, brought by her husband, who reported \"fits\". She recalled none. No abnormality found.\nNo injuries. No sign of a struggle.\nWill in the husband's favour made 4 days after the wedding.\n\nVerdict: accidental death, probably during a seizure.\nNote on file: husband left the area the week after the funeral. No forwarding address.", es: "TRIBUNAL FORENSE DE BRAMFORD · RESUMEN DE INVESTIGACIÓN\n\nFallecida: Rachel Barrow (de soltera Ames), 31\nMurió: hace dos años, 23 días después de casarse, en la tina de un departamento arrendado, calle Kiln 4, Bramford\nHallada por: su esposo, Neil Barrow, al volver de la farmacia\n\nEl médico la vio 6 días antes de su muerte, llevada por su esposo, que refirió \"convulsiones\". Ella no recordaba ninguna. Sin hallazgos.\nSin lesiones. Sin señales de lucha.\nTestamento a favor del esposo hecho 4 días después de la boda.\n\nVeredicto: muerte accidental, probablemente durante una convulsión.\nNota en el expediente: el esposo dejó la zona la semana después del funeral. Sin dirección de contacto." } },
    ev_registry: { ch: 2, kind: "doc", level: 0,
      name: { en: "Marriage register search", es: "Búsqueda en el registro de matrimonios" },
      text: { en: "GENERAL REGISTER OFFICE · SEARCH\nQuery: grooms giving date of birth 14 March 1982, occupation \"antiques dealer\"\n\n1. Easton Cross, four years ago: LEWIS HART married FIONA GRADY, 39.\n   Death: Fiona Hart, 7 weeks after the marriage. Drowned in the bath of a rented flat. Inquest: accidental.\n2. Bramford, two years ago: NEIL BARROW married RACHEL AMES, 31.\n   Death: Rachel Barrow, 23 days after the marriage. Drowned in the bath. Inquest: accidental.\n3. Halford, 1 November this year: ADRIAN SHAW married CLARA WHITLOW, 36.\n   Death: Clara Shaw, 7 days after the marriage. Inquest pending.\n\nNo birth is registered under any of the three names on that date.", es: "REGISTRO CIVIL GENERAL · BÚSQUEDA\nConsulta: novios con fecha de nacimiento 14 de marzo de 1982, ocupación \"anticuario\"\n\n1. Easton Cross, hace cuatro años: LEWIS HART se casó con FIONA GRADY, 39.\n   Defunción: Fiona Hart, 7 semanas después de la boda. Ahogada en la tina de un departamento arrendado. Investigación: accidental.\n2. Bramford, hace dos años: NEIL BARROW se casó con RACHEL AMES, 31.\n   Defunción: Rachel Barrow, 23 días después de la boda. Ahogada en la tina. Investigación: accidental.\n3. Halford, 1 de noviembre de este año: ADRIAN SHAW se casó con CLARA WHITLOW, 36.\n   Defunción: Clara Shaw, 7 días después de la boda. Investigación pendiente.\n\nNo hay ningún nacimiento registrado con esos tres nombres en esa fecha." } },
    ev_postmortem: { ch: 3, kind: "doc", level: 1,
      name: { en: "Post-mortem report", es: "Informe de autopsia" },
      text: { en: "HALFORD MORTUARY · POST-MORTEM, PRELIMINARY\nDeceased: Clara Shaw, 36. Height 1.70 m.\nPathologist: Dr. R. Halloran\n\nCause of death: drowning.\nHeart, brain, blood vessels: normal. No sign of epilepsy, stroke, heart rhythm disorder or anything that would make her faint.\nToxicology: no alcohol, no drugs.\nInjuries: no defensive injuries. No bruising to the head, neck, arms or hands.\nTwo small fresh bruises: one on the outer side of each ankle.\n\nComment: a healthy adult who slips in a bath this size lifts her head clear. I cannot explain this death by a faint.", es: "MORGUE DE HALFORD · AUTOPSIA, PRELIMINAR\nFallecida: Clara Shaw, 36. Estatura 1.70 m.\nPatóloga: Dra. R. Halloran\n\nCausa de muerte: ahogamiento.\nCorazón, cerebro, vasos sanguíneos: normales. Sin signos de epilepsia, derrame, arritmia ni nada que la hiciera desmayarse.\nToxicología: sin alcohol, sin drogas.\nLesiones: sin lesiones defensivas. Sin moretones en cabeza, cuello, brazos ni manos.\nDos moretones pequeños y recientes: uno en la cara externa de cada tobillo.\n\nComentario: un adulto sano que resbala en una tina de este tamaño saca la cabeza del agua. No puedo explicar esta muerte con un desmayo." } },
    ev_bath_test: { ch: 3, kind: "doc", level: 0,
      name: { en: "Dr. Halloran's bath test", es: "Prueba de la tina de la Dra. Halloran" },
      text: { en: "TEST · Dr. Ruth Halloran, Halford mortuary\nAn identical bath, filled to the same level. Volunteer: a trained swimmer in a swimsuit, paramedics standing by.\n\n1. Pushed down by the head and shoulders: she braces against the sides and comes straight up. Water everywhere.\n2. Feet lifted suddenly at the tap end: her head and body slide under at once. Water rushes into nose and throat. She goes limp within seconds and has to be lifted out and revived.\n\nConclusion: a sudden pull on the ankles can cause rapid loss of consciousness, with no time to struggle and no marks except where the ankles were held. It needs a second person.", es: "PRUEBA · Dra. Ruth Halloran, morgue de Halford\nUna tina idéntica, llena al mismo nivel. Voluntaria: nadadora entrenada, en traje de baño, con paramédicos presentes.\n\n1. Empujada hacia abajo por la cabeza y los hombros: se afirma en los bordes y sale de inmediato. Agua por todas partes.\n2. Pies levantados de golpe en el extremo de la llave: cabeza y cuerpo se hunden al instante. El agua entra a la nariz y la garganta. Pierde el conocimiento en segundos y hay que sacarla y reanimarla.\n\nConclusión: un tirón repentino de los tobillos puede causar una pérdida rápida del conocimiento, sin tiempo para luchar y sin marcas salvo donde se sujetaron los tobillos. Se necesita una segunda persona." } }
  },

  locations: [
    { id: "bathroom", ch: 1, img: "bathroom.jpg", level: 1, name: { en: "Flat 3, the bathroom", es: "Depto. 3, el baño" },
      actions: [
        { label: { en: "Photograph the bathroom", es: "Fotografiar el baño" }, gives: ["ev_bathroom"] },
        { label: { en: "Check the bathroom cabinet", es: "Revisar el gabinete del baño" }, note: { en: "Toothpaste, plasters, a new box of paracetamol, unopened. Nobody here was taking anything for headaches.", es: "Pasta de dientes, curitas, una caja nueva de paracetamol, sin abrir. Aquí nadie tomaba nada para el dolor de cabeza." } } ] },
    { id: "flat", ch: 1, img: "cover.jpg", name: { en: "Flat 3, 12 Rowan Court", es: "Depto. 3, Rowan Court 12" },
      actions: [
        { label: { en: "Check the kitchen", es: "Revisar la cocina" }, gives: ["ev_receipt"] },
        { label: { en: "Search the desk", es: "Registrar el escritorio" }, gives: ["ev_will", "ev_lease"] },
        { label: { en: "Look through Clara's bag", es: "Revisar el bolso de Clara" }, gives: ["ev_planner"] },
        { label: { en: "Bag the phone on the bedside table", es: "Embolsar el teléfono de la mesa de noche" }, gives: ["ev_phone"] } ] },
    { id: "beth", ch: 1, name: { en: "Beth Whitlow's house", es: "Casa de Beth Whitlow" },
      actions: [ { label: { en: "Read Clara's last messages to Beth", es: "Leer los últimos mensajes de Clara a Beth" }, gives: ["ev_beth_texts"] } ] },
    { id: "insurer", ch: 1, name: { en: "Halden Life (records request)", es: "Halden Life (solicitud de registros)" },
      actions: [ { label: { en: "Ask for any policy on Clara", es: "Pedir cualquier póliza a nombre de Clara" }, gives: ["ev_policy"] } ] },
    { id: "surgery", ch: 1, name: { en: "Kestrel Surgery", es: "Consultorio Kestrel" },
      actions: [ { label: { en: "Ask about Clara's last appointment", es: "Preguntar por la última consulta de Clara" }, gives: ["ev_doctor"], needs: ["ev_planner"] } ] },
    { id: "station", ch: 1, name: { en: "Halford fire station", es: "Estación de bomberos de Halford" },
      actions: [ { label: { en: "Check Daniel Croft's Saturday shift", es: "Revisar el turno del sábado de Daniel Croft" }, gives: ["ev_callum_shift"] } ] },
    { id: "coroner", ch: 2, name: { en: "Bramford coroner's office", es: "Oficina forense de Bramford" },
      actions: [ { label: { en: "Request the Rachel Barrow inquest file", es: "Pedir el expediente de Rachel Barrow" }, gives: ["ev_rachel_inquest"], needs: ["ev_gordon_msg"] } ] },
    { id: "register", ch: 2, name: { en: "General Register Office", es: "Registro Civil General" },
      actions: [ { label: { en: "Search marriages for the groom's date of birth", es: "Buscar matrimonios con la fecha de nacimiento del novio" }, gives: ["ev_registry"], needs: ["ev_gordon_msg"] } ] },
    { id: "mortuary", ch: 3, name: { en: "Halford mortuary", es: "Morgue de Halford" },
      actions: [
        { label: { en: "Read the post-mortem report", es: "Leer el informe de autopsia" }, gives: ["ev_postmortem"] },
        { label: { en: "Watch Dr. Halloran's bath test", es: "Presenciar la prueba de la tina de la Dra. Halloran" }, gives: ["ev_bath_test"], needs: ["ev_postmortem"] } ] }
  ],

  people: {
    adrian: { ch: 1, img: "adrian.jpg", loops: { calm: "adrian_calm.mp4", nervous: "adrian_nervous.mp4" }, voice: "rounded", name: "Adrian Shaw", age: 44,
      role: { en: "Clara's husband", es: "Esposo de Clara" },
      persona: "The man calling himself Adrian Shaw, 44, says he deals in antiques online. Soft spoken, charming, tearful at the right moments, always says 'my Clara'. Under pressure he turns clipped and lawyerly. You are guilty: you married Clara under a false name for her money, arranged the will, the insurance and the doctor's visit, ran her bath and drowned her by pulling her feet up sharply. You did the same to two earlier wives as Lewis Hart and Neil Barrow. You will never confess.",
      story: "You met Clara at the library six weeks before the wedding; it was love at first sight. She had headaches and a fainting spell on the stairs, so you took her to the doctor. On Saturday you ran her a bath at about ten, went to Patel's corner shop at ten past ten, came back at a quarter to eleven, found her under the water, pulled her out and called for help.",
      deny: "Deny or deflect: leaving later than 10:10, pushing the will or the policy (say Clara wanted them), any earlier marriage, any other name, deleting anything from her phone, touching her in the bath.",
      composure: 90,
      secrets: [
        { id: "s_adrian_time", on: ["ev_receipt", "ev_beth_texts"],
          brief: "You admit you left later than you said, claiming you were running the bath and testing the water and lost track of time. Grief has muddled your memory.",
          line: { en: "All right. I left later than I said. I was running her bath, testing the water, I lost track of time. Grief does things to your memory, detective.", es: "Está bien. Salí más tarde de lo que dije. Le estaba preparando la tina, probando el agua, perdí la noción del tiempo. El duelo le hace cosas a la memoria, detective." } },
        { id: "s_adrian_money", on: ["ev_will", "ev_policy", "ev_msgs_adrian"],
          brief: "You insist every married couple makes wills and that the policy was Clara's idea as much as yours. You are offended that love is being turned into a business plan.",
          line: { en: "Every couple makes wills. The policy was Clara's idea as much as mine. You are turning a love story into a business plan.", es: "Todas las parejas hacen testamento. La póliza fue tan idea de Clara como mía. Usted está convirtiendo una historia de amor en un plan de negocios." } },
        { id: "s_adrian_name", on: ["ev_barrow_photo", "ev_registry", "ev_rachel_inquest"],
          brief: "You admit you were once Neil Barrow, that your wife Rachel had fits and drowned, and that you changed your name because you could not bear it. You claim you have simply been unlucky twice. You do not mention Fiona unless pressed, and then you call it a terrible coincidence.",
          line: { en: "Yes. I was Neil Barrow once. Rachel had fits. She drowned and I could not bear that name afterwards. Is it a crime to be unlucky twice?", es: "Sí. Una vez fui Neil Barrow. Rachel tenía convulsiones. Se ahogó y después no soporté ese nombre. ¿Es un delito tener mala suerte dos veces?" } },
        { id: "s_adrian_end", needs: ["s_adrian_name"], on: ["ev_bath_test", "ev_activity", "ev_postmortem"],
          brief: "Faced with the bath test, the ankle bruises or the deleted messages, your charm goes. You say coldly that nobody saw what happened in that bathroom, and you ask for a solicitor. You never confess.",
          line: { en: "Nobody saw what happened in that bathroom. Nobody. ... I would like my solicitor now, detective.", es: "Nadie vio lo que pasó en ese baño. Nadie. ... Ahora quiero a mi abogado, detective." } }
      ],
      quick: [
        { q: { en: "Tell me about Saturday morning.", es: "Cuénteme del sábado en la mañana." }, a: { en: "I ran my Clara a bath about ten. Ten past, I nipped to Patel's for milk and eggs. Back by quarter to eleven. She was... under. I got her out. I tried.", es: "Le preparé la tina a mi Clara como a las diez. A las diez y diez fui a lo de Patel por leche y huevos. Volví a las once menos cuarto. Ella estaba... bajo el agua. La saqué. Lo intenté." } },
        { q: { en: "Why did she need a doctor?", es: "¿Por qué necesitaba un médico?" }, a: { en: "Headaches. And she went white on the stairs last Sunday, nearly fell. She'd never have gone on her own. I made her go. Much good it did.", es: "Dolores de cabeza. Y el domingo pasado se puso blanca en la escalera, casi se cae. Sola nunca habría ido. La obligué a ir. Para lo que sirvió." } },
        { q: { en: "How did you two meet?", es: "¿Cómo se conocieron?" }, a: { en: "At her library. I was looking for a book on clocks. Six weeks later we were married. When you know, you know.", es: "En su biblioteca. Buscaba un libro sobre relojes. Seis semanas después nos casamos. Cuando uno sabe, sabe." } },
        { q: { en: "Have you been married before?", es: "¿Había estado casado antes?" }, a: { en: "Never. Clara was the first woman I ever asked.", es: "Nunca. Clara fue la primera mujer a la que se lo pedí." } }
      ] },
    beth: { ch: 1, img: "beth.jpg", loops: { calm: "beth_calm.mp4", nervous: "beth_nervous.mp4" }, voice: "glassy", name: "Beth Whitlow", age: 33,
      role: { en: "Clara's sister", es: "Hermana de Clara" },
      persona: "Beth Whitlow, 33, primary school receptionist, Clara's younger sister. Raw with grief, sharp, protective. She never trusted Adrian and feels guilty she did not stop the wedding.",
      story: "Clara met Adrian at the library six weeks before the wedding. He was charming but vague about his family and his past. Clara was fit and healthy; she ran a half marathon in September and never had headaches. At 10:24 on Saturday Clara texted you that Adrian was running her a bath and fussing over the temperature. She never called back. Clara's ex-fiancé Daniel Croft took the wedding badly.",
      deny: "You have nothing to hide. You did not know about any will or insurance.",
      composure: 90,
      secrets: [
        { id: "s_beth_doctor", on: ["ev_doctor", "ev_policy"],
          brief: "You are stunned. Clara never had headaches or fainting spells, and she never told you about any insurance. You realise Adrian told her to keep it from you.",
          line: { en: "Headaches? Clara ran a half marathon in September. And she never said a word to me about insurance. He told her not to, didn't he?", es: "¿Dolores de cabeza? Clara corrió una media maratón en septiembre. Y nunca me dijo nada de un seguro. Él le dijo que no me contara, ¿cierto?" } }
      ],
      quick: [
        { q: { en: "When did you last hear from Clara?", es: "¿Cuándo supo de Clara por última vez?" }, a: { en: "Twenty-four minutes past ten on Saturday. She said he was running her a bath and fussing over the temperature. She said she'd call me after.", es: "A las diez y veinticuatro del sábado. Me dijo que él le estaba preparando la tina y que andaba preocupado por la temperatura. Dijo que me llamaba después." } },
        { q: { en: "What did you think of Adrian?", es: "¿Qué pensaba de Adrian?" }, a: { en: "Lovely manners. No family at the wedding, no friends, no past you could pin down. Six weeks. I told her to wait. She was so happy.", es: "Muy buenos modales. Ni familia en la boda, ni amigos, ni un pasado concreto. Seis semanas. Le dije que esperara. Estaba tan feliz." } },
        { q: { en: "Was Clara ever ill?", es: "¿Clara estuvo enferma alguna vez?" }, a: { en: "Never. She swam, she ran. I can't remember her taking so much as a paracetamol.", es: "Nunca. Nadaba, corría. No recuerdo que haya tomado ni un paracetamol." } }
      ] },
    callum: { ch: 1, img: "callum.jpg", loops: { calm: "callum_calm.mp4", nervous: "callum_nervous.mp4" }, voice: "buttery", name: "Daniel Croft", age: 38,
      role: { en: "Clara's ex-fiancé, firefighter", es: "Ex prometido de Clara, bombero" },
      persona: "Daniel Croft, 38, firefighter. Blunt, proud, still hurt. You and Clara were engaged until a year ago; she ended it. You are innocent and furious that anyone thinks otherwise, but you are ashamed of the text you sent the night before her wedding.",
      story: "The night before the wedding you sent Clara a drunk message: 'You've known him six weeks. You'll regret this.' She asked you to stop and you did. On Saturday 8 November you were on duty with Red Watch from 08:00 and at 10:12 your engine went out to a car fire on the Harrow Bypass; you were on scene from 10:31 until about 11:10. The watch log and the engine GPS show it.",
      deny: "At first you are defensive about the text. You have nothing else to hide.",
      composure: 80,
      secrets: [
        { id: "s_callum_text", on: ["ev_callum_shift"],
          brief: "You admit you sent the message drunk, out of jealousy, and you are ashamed of it. You point out you were fighting a car fire when she died.",
          line: { en: "I sent that text. I'd had a few and I was jealous. I'm not proud of it. But when she died I was on the bypass with a hose in my hands. It's all in the log.", es: "Mandé ese mensaje. Había tomado y estaba celoso. No me enorgullece. Pero cuando ella murió yo estaba en la circunvalación con una manguera en la mano. Está todo en la bitácora." } }
      ],
      quick: [
        { q: { en: "Where were you on Saturday morning?", es: "¿Dónde estaba el sábado en la mañana?" }, a: { en: "On shift. Red Watch, eight till six. We got a car fire on the Harrow Bypass just after ten. Check the log.", es: "De turno. Guardia Roja, de ocho a seis. Nos llamaron por un auto en llamas en la circunvalación Harrow pasadas las diez. Revise la bitácora." } },
        { q: { en: "Why did you message Clara before her wedding?", es: "¿Por qué le escribió a Clara antes de su boda?" }, a: { en: "Because six weeks isn't long enough to know anyone. I said it badly. I'd say it again.", es: "Porque seis semanas no alcanzan para conocer a nadie. Lo dije mal. Lo volvería a decir." } },
        { q: { en: "Did you ever meet Adrian?", es: "¿Conoció a Adrian alguna vez?" }, a: { en: "Once, outside the library. Firm handshake, big smile, eyes that never stopped working out what you're worth.", es: "Una vez, afuera de la biblioteca. Apretón firme, gran sonrisa y unos ojos que no dejaban de calcular cuánto valías." } }
      ] },
    gordon: { ch: 2, img: "gordon.jpg", loops: { calm: "gordon_calm.mp4", nervous: "gordon_nervous.mp4" }, voice: "rounded", name: "Gordon Ames", age: 66,
      role: { en: "Father of Rachel Ames, Bramford", es: "Padre de Rachel Ames, Bramford" },
      persona: "Gordon Ames, 66, retired railway signalman from Bramford. Quiet, precise, worn down by two years of not being believed. He speaks slowly and does not exaggerate.",
      story: "Your daughter Rachel, 31, married Neil Barrow after a short courtship. Within days he had her make a will in his favour and took her to a doctor about 'fits' she never had. Twenty-three days after the wedding he said he came back from the chemist and found her drowned in the bath of their rented flat. The inquest said accident. Barrow left the week after the funeral. This week you read a newspaper report about Clara Shaw in Halford and recognised every detail. Barrow had a thin scar through his left eyebrow; he wore a beard then.",
      deny: "You have nothing to hide.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What made you contact us?", es: "¿Qué lo hizo contactarnos?" }, a: { en: "The newspaper. A week married, found in the bath, husband out at the shop, a doctor who'd seen her for dizziness. I read it four times. It was Rachel's story with a different name on it.", es: "El periódico. Una semana de casada, hallada en la tina, el esposo en la tienda, un médico que la vio por mareos. Lo leí cuatro veces. Era la historia de Rachel con otro nombre." } },
        { q: { en: "Tell me about Neil Barrow.", es: "Hábleme de Neil Barrow." }, a: { en: "Charming. Said he dealt in antiques. Never met his family. Beard, glasses, a little scar through his left eyebrow. He cried at the funeral. Then he was gone.", es: "Encantador. Decía que era anticuario. Nunca conocí a su familia. Barba, lentes, una pequeña cicatriz en la ceja izquierda. Lloró en el funeral. Después desapareció." } },
        { q: { en: "Did Rachel have fits?", es: "¿Rachel tenía convulsiones?" }, a: { en: "Never in her life. He told the doctor she did. The doctor wrote it down, and the coroner believed the doctor.", es: "Nunca en su vida. Él le dijo al médico que sí. El médico lo anotó, y el forense le creyó al médico." } }
      ] },
    halloran: { ch: 3, img: "halloran.jpg", loops: { calm: "halloran_calm.mp4", nervous: "halloran_nervous.mp4" }, voice: "airy", name: "Dr. Ruth Halloran", age: 52,
      role: { en: "Forensic pathologist", es: "Patóloga forense" },
      persona: "Dr. Ruth Halloran, 52, forensic pathologist. Calm, exact, dry, explains things simply and refuses to go beyond her evidence.",
      story: "Clara Shaw drowned. She was healthy: no sign of epilepsy, heart trouble or anything that would make her faint, no drugs or alcohol, no defensive injuries, only two small fresh bruises on the outer ankles. The bath is 1.52 m long and she was 1.70 m. A person who faints in a short bath slumps with the head up against the sloping end. You tested it with a trained swimmer and paramedics present: pushing on the shoulders failed completely, but lifting the feet suddenly drew the head under, water rushed into the nose and throat and she lost consciousness within seconds. It needs a second person. You cannot say who that person was.",
      deny: "You will not name a killer. You only describe what the body and the test show.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "Could Clara have fainted and slipped under?", es: "¿Pudo Clara desmayarse y hundirse?" }, a: { en: "Not in that bath. It is short for her. A woman who faints there slumps with her head against the sloping end. And I found nothing that would make her faint.", es: "No en esa tina. Es corta para ella. Una mujer que se desmaya ahí queda recostada con la cabeza contra el extremo inclinado. Y no encontré nada que la hiciera desmayarse." } },
        { q: { en: "Then how did she drown without a struggle?", es: "¿Entonces cómo se ahogó sin luchar?" }, a: { en: "Pull her feet up suddenly from the tap end. The head goes under, water floods the nose and throat, and consciousness goes in seconds. My volunteer had to be revived, and she knew it was coming.", es: "Se le levantan los pies de golpe desde el extremo de la llave. La cabeza se hunde, el agua inunda la nariz y la garganta, y el conocimiento se pierde en segundos. A mi voluntaria hubo que reanimarla, y eso que sabía lo que venía." } },
        { q: { en: "What about the bruises on her ankles?", es: "¿Y los moretones en los tobillos?" }, a: { en: "Fresh, small, one on the outside of each ankle. Consistent with a firm grip. Not with a slip.", es: "Recientes, pequeños, uno en la cara externa de cada tobillo. Compatibles con un agarre firme. No con un resbalón." } }
      ] }
  },

  dispatch: [
    { id: "d_start", when: { started: true }, delay: 45, from: "Sgt. Okafor",
      text: { en: "His account is in your file. Do not take the times on trust. Walk them yourself: the flat, the corner shop, the sister she texted.", es: "Su relato está en su expediente. No confíe en los horarios. Recórralos usted: el departamento, la tienda de la esquina, la hermana a la que le escribió." } },
    { id: "d_gordon", when: { ch: 2 }, delay: 15, from: { en: "Bramford Police", es: "Policía de Bramford" }, gives: ["ev_gordon_msg", "ev_barrow_photo"],
      text: { en: "A retired man, Gordon Ames, walked in after reading about your case in the paper. His daughter drowned in her bath two years ago, three weeks after her wedding. His message and a photo of the husband are in your evidence. You will want to see this.", es: "Un jubilado, Gordon Ames, vino tras leer de su caso en el periódico. Su hija se ahogó en la tina hace dos años, tres semanas después de su boda. Su mensaje y una foto del esposo están en su evidencia. Va a querer ver esto." } },
    { id: "d_thread", when: { recovered: true }, delay: 3, from: { en: "Digital forensics", es: "Forense digital" },
      text: { en: "We got the deleted thread back from Clara's phone: 38 messages from Adrian. Check the activity log for when it was deleted. Then check where Clara was at that minute.", es: "Recuperamos la conversación borrada del teléfono de Clara: 38 mensajes de Adrian. Revise en el registro de actividad cuándo se borró. Y luego dónde estaba Clara en ese minuto." } },
    { id: "d_path", when: { ch: 3 }, delay: 15, from: "Dr. Ruth Halloran",
      text: { en: "Detective, I have finished with Clara Shaw and I do not like what I found. Come to the mortuary. I want to show you something in a bath.", es: "Detective, terminé con Clara Shaw y no me gusta lo que encontré. Venga a la morgue. Quiero mostrarle algo en una tina." } },
    { id: "d_cps", when: { solved: 6 }, delay: 20, from: { en: "Prosecutor's office", es: "Fiscalía" },
      text: { en: "Three brides, one man. I will charge for Clara, and ask the court to hear the other two deaths as evidence of a system. Bring me how she died and what shows he planned it.", es: "Tres novias, un hombre. Presentaré cargos por Clara y pediré al tribunal que escuche las otras dos muertes como prueba de un patrón. Tráigame cómo murió y qué demuestra que lo planeó." } }
  ],

  deductions: [
    { id: 1, ch: 1, q: { en: "Does the husband's timeline hold?", es: "¿Se sostiene el horario del esposo?" },
      concl: { en: "No. At 10:24 he was still at home running her bath, and he only reached the shop at 10:38. He had time.", es: "No. A las 10:24 seguía en casa preparándole la tina, y recién llegó a la tienda a las 10:38. Tuvo tiempo." },
      needs: ["ev_receipt", "ev_beth_texts"],
      hints: [
        { en: "He says he left at ten past ten. Who can say otherwise?", es: "Dice que salió a las diez y diez. ¿Quién puede decir lo contrario?" },
        { en: "Check the kitchen for what he bought, look closer at it, and ask the sister what Clara wrote last.", es: "Revise en la cocina lo que compró, mírelo de cerca, y pregúntele a la hermana qué escribió Clara al final." },
        { en: "Attach the corner shop receipt and Clara's last messages to her sister.", es: "Adjunte el recibo de la tienda y los últimos mensajes de Clara a su hermana." } ] },
    { id: 2, ch: 1, q: { en: "Who gains from Clara's death?", es: "¿Quién gana con la muerte de Clara?" },
      concl: { en: "Adrian. Within five days of the wedding Clara left him everything and was insured for up to 500,000. He had nothing.", es: "Adrian. A los cinco días de la boda, Clara le dejó todo y tenía un seguro de hasta 500,000. Él no tenía nada." },
      needs: ["ev_will", "ev_policy"],
      hints: [
        { en: "A week of marriage. Count the paperwork.", es: "Una semana de matrimonio. Cuente los papeles." },
        { en: "Search the desk in the flat, and ask the insurer about any policy on Clara.", es: "Registre el escritorio del departamento y pregunte a la aseguradora por pólizas a nombre de Clara." },
        { en: "Attach Clara's will and the life insurance policy.", es: "Adjunte el testamento de Clara y la póliza de seguro de vida." } ] },
    { id: 3, ch: 2, q: { en: "Who is Adrian Shaw?", es: "¿Quién es Adrian Shaw?" },
      concl: { en: "The same man who married Rachel Ames as Neil Barrow. The beard is gone; the scar is not.", es: "El mismo hombre que se casó con Rachel Ames como Neil Barrow. La barba ya no está; la cicatriz sí." },
      needs: ["ev_selfie", "ev_barrow_photo"],
      hints: [
        { en: "Put two wedding photos side by side.", es: "Ponga dos fotos de boda una al lado de la otra." },
        { en: "Clara's phone holds her wedding photo. Gordon Ames sent you another. Look closer at both faces.", es: "El teléfono de Clara tiene su foto de boda. Gordon Ames le envió otra. Mire de cerca ambas caras." },
        { en: "Attach the wedding day photo from Clara's phone and Rachel's wedding photo.", es: "Adjunte la foto del día de la boda del teléfono de Clara y la foto de la boda de Rachel." } ] },
    { id: 4, ch: 2, q: { en: "Is Clara's death part of a pattern?", es: "¿La muerte de Clara es parte de un patrón?" },
      concl: { en: "Yes. Three brides under three names: a quick wedding, a will, a doctor told about fainting, and weeks later a bath. Clara was the third.", es: "Sí. Tres novias con tres nombres: boda rápida, testamento, un médico al que se le habla de desmayos y, semanas después, una tina. Clara fue la tercera." },
      needs: ["ev_rachel_inquest", "ev_registry", "ev_doctor"],
      hints: [
        { en: "Gordon's story sounds familiar. Make it official, and ask whether there are more.", es: "La historia de Gordon suena conocida. Hágala oficial, y averigüe si hay más." },
        { en: "Request Rachel's inquest file, search the marriage register, and compare with what Clara's doctor wrote.", es: "Pida el expediente de Rachel, busque en el registro de matrimonios y compárelo con lo que anotó el médico de Clara." },
        { en: "Attach the Rachel Barrow inquest file, the marriage register search and the GP consultation note.", es: "Adjunte el expediente de Rachel Barrow, la búsqueda en el registro de matrimonios y la nota de consulta médica." } ] },
    { id: 5, ch: 3, q: { en: "How did Clara drown with no sign of a struggle?", es: "¿Cómo se ahogó Clara sin señales de lucha?" },
      concl: { en: "Someone gripped her ankles and pulled her feet up sharply. Her head went under and she lost consciousness in seconds.", es: "Alguien le tomó los tobillos y le levantó los pies de golpe. Su cabeza se hundió y perdió el conocimiento en segundos." },
      needs: ["ev_postmortem", "ev_bath_test"],
      hints: [
        { en: "A healthy woman, a short bath, no marks. The pathologist has a theory.", es: "Una mujer sana, una tina corta, sin marcas. La patóloga tiene una teoría." },
        { en: "Go to the mortuary: read the post-mortem, then watch Dr. Halloran's test.", es: "Vaya a la morgue: lea la autopsia y luego presencie la prueba de la Dra. Halloran." },
        { en: "Attach the post-mortem report and Dr. Halloran's bath test.", es: "Adjunte el informe de autopsia y la prueba de la tina de la Dra. Halloran." } ] },
    { id: 6, ch: 3, q: { en: "What did Adrian do before he called for help?", es: "¿Qué hizo Adrian antes de pedir ayuda?" },
      concl: { en: "He unlocked his drowned wife's phone and deleted every message showing he pushed the will, the policy and the doctor. Then he called.", es: "Desbloqueó el teléfono de su esposa ahogada y borró todos los mensajes que mostraban que él impulsó el testamento, la póliza y el médico. Después llamó." },
      needs: ["ev_activity", "ev_msgs_adrian"],
      hints: [
        { en: "Clara's phone remembers what happened to it at 10:49.", es: "El teléfono de Clara recuerda qué le pasó a las 10:49." },
        { en: "Get a warrant for the phone. The code is written somewhere Clara kept her plans. Recover the deleted thread and clip the activity log.", es: "Consiga una orden para el teléfono. El código está escrito donde Clara anotaba sus planes. Recupere la conversación borrada y recorte el registro de actividad." },
        { en: "The code is 1708. Attach the phone activity log and the recovered messages from Adrian.", es: "El código es 1708. Adjunte el registro de actividad del teléfono y los mensajes recuperados de Adrian." } ] }
  ],

  phone: {
    owner: "Clara", code: "1708",
    warrantBody: { en: "Ask the magistrate to release Clara's phone. Attach at least two findings that suggest her death may not be an accident.", es: "Pide al juez que libere el teléfono de Clara. Adjunta al menos dos hallazgos que sugieran que su muerte quizás no fue un accidente." },
    warrantNeeds: 2,
    warrantFrom: ["ev_receipt", "ev_beth_texts", "ev_will", "ev_policy", "ev_doctor", "ev_lease", "ev_bathroom"],
    threads: [
      { name: "Beth", lines: [
        { en: "Sat 10:19  Beth: How's married life, Mrs Shaw?? x", es: "Sáb 10:19  Beth: ¿¿Qué tal la vida de casada, señora Shaw?? x" },
        { en: "Sat 10:24  Clara: He's running me a bath and fussing over the temperature haha. Call you after x", es: "Sáb 10:24  Clara: Me está preparando la tina y anda muy preocupado por la temperatura jaja. Te llamo después x" },
        { en: "Sat 10:25  Beth: Lucky you. Call me!!", es: "Sáb 10:25  Beth: Qué suerte. ¡¡Llámame!!" } ] },
      { name: "Daniel", lines: [
        { en: "Fri 31 Oct 23:48  Daniel: You've known him six weeks. You'll regret this.", es: "Vie 31 oct 23:48  Daniel: Lo conoces hace seis semanas. Te vas a arrepentir." },
        { en: "Sat 1 Nov 08:15  Clara: Please stop, Daniel. I mean it.", es: "Sáb 1 nov 08:15  Clara: Por favor para, Daniel. Lo digo en serio." },
        { en: "Sat 1 Nov 08:40  Daniel: Sorry. Be happy.", es: "Sáb 1 nov 08:40  Daniel: Perdón. Sé feliz." } ] },
      { name: "Adrian", deleted: true, recoverSecs: 30, clip: "ev_msgs_adrian" }
    ],
    photos: [ { clip: "ev_selfie" } ],
    browser: [
      { en: "halden life cancel policy within 30 days", es: "halden life cancelar póliza dentro de 30 días" },
      { en: "is it normal not to remember fainting", es: "es normal no recordar un desmayo" },
      { en: "husband wants to handle all my paperwork", es: "mi esposo quiere manejar todos mis papeles" } ],
    activity: { clip: "ev_activity" }
  },

  accuse: {
    labels: {
      weapon: { en: "How Clara was drowned", es: "Cómo ahogaron a Clara" },
      entry: { en: "What shows it was planned", es: "Qué demuestra que fue planeado" } },
    suspects: [
      { id: "adrian", name: "Adrian Shaw" }, { id: "callum", name: "Daniel Croft" }, { id: "beth", name: "Beth Whitlow" },
      { id: "accident", name: { en: "Nobody. It was an accident", es: "Nadie. Fue un accidente" } } ],
    guilty: ["adrian"],
    motives: [
      { id: "money", ok: true, label: { en: "Her money: the will and the insurance, as with the brides before her", es: "Su dinero: el testamento y el seguro, como con las novias anteriores" } },
      { id: "jealous", label: { en: "Jealousy over her ex-fiancé", es: "Celos por su ex prometido" } },
      { id: "row", label: { en: "A row that got out of hand", es: "Una discusión que se salió de control" } },
      { id: "debt", label: { en: "To hide a debt from her family", es: "Ocultar una deuda a su familia" } } ],
    weapon: "ev_bath_test",
    entry: ["ev_registry", "ev_will", "ev_policy", "ev_doctor", "ev_lease"]
  },

  debrief: {
    happened: { en: "The man who called himself Adrian Shaw had done this twice before, as Lewis Hart and as Neil Barrow. Each time: a whirlwind wedding, a rented flat with a bathtub, a will and money in his favour, a doctor told about fainting, and within weeks a bath. On Saturday he ran Clara's bath himself. When she lay back, he took her by the ankles and pulled her feet up sharply; her head went under and she lost consciousness in seconds, without a struggle. He walked to the corner shop for an alibi, came home, deleted his messages from her phone, and only then called for help. A grieving father reading a newspaper saw what three inquests had missed: the pattern.", es: "El hombre que se hacía llamar Adrian Shaw ya lo había hecho dos veces, como Lewis Hart y como Neil Barrow. Siempre igual: una boda relámpago, un departamento arrendado con tina, un testamento y dinero a su favor, un médico al que se le habla de desmayos y, en pocas semanas, una tina. El sábado él mismo le preparó el baño a Clara. Cuando ella se recostó, la tomó de los tobillos y le levantó los pies de golpe; su cabeza se hundió y perdió el conocimiento en segundos, sin luchar. Caminó a la tienda de la esquina para tener coartada, volvió, borró sus mensajes del teléfono de ella y solo entonces pidió ayuda. Un padre en duelo que leía el periódico vio lo que tres investigaciones no vieron: el patrón." },
    real: { en: "Inspired by a case in England between 1912 and 1915. A man married several women under different names. Each time the new wife made a will or took out insurance in his favour and was taken to a doctor for minor complaints, and within weeks she was found drowned in the bath, with no sign of a struggle; the early deaths were recorded as accidents. The father of one bride read a newspaper report of another bride's death in a bath, recognised the pattern and went to the police. A leading pathologist showed that suddenly pulling up the feet of a woman sitting in a bath plunges her head under water and can cause almost immediate loss of consciousness, which explained the lack of struggle marks. The man was tried in 1915 for one of the murders, with the other deaths admitted as evidence of a system. He was convicted and hanged.", es: "Inspirado en un caso de Inglaterra entre 1912 y 1915. Un hombre se casó con varias mujeres usando nombres distintos. Cada vez, la nueva esposa hacía un testamento o contrataba un seguro a su favor y era llevada al médico por molestias menores; a las pocas semanas la hallaban ahogada en la tina, sin señales de lucha, y las primeras muertes se registraron como accidentes. El padre de una de las novias leyó en el periódico la muerte de otra novia en una tina, reconoció el patrón y fue a la policía. Un destacado patólogo demostró que levantar de golpe los pies de una mujer sentada en la tina le hunde la cabeza y puede causar una pérdida de conciencia casi inmediata, lo que explicaba la ausencia de marcas de lucha. El hombre fue juzgado en 1915 por uno de los asesinatos, y las otras muertes se admitieron como prueba de un patrón. Fue condenado y ahorcado." },
    fact: { en: "From the real case: the marriages under false names, the wills and insurance, the doctor visits for minor complaints, the brides drowned in baths without a struggle, the father who read the newspaper and went to the police, the pathologist's explanation of the pulled-up feet, and the other deaths heard as evidence of a system.\n\nInvented for the game: every name, the towns, the phone and its deleted messages, the corner shop, Beth, Daniel, the ankle bruises, the scar, the letting agent's note and the register search.", es: "Del caso real: los matrimonios con nombres falsos, los testamentos y seguros, las visitas al médico por molestias menores, las novias ahogadas en la tina sin luchar, el padre que leyó el periódico y fue a la policía, la explicación del patólogo sobre los pies levantados, y las otras muertes admitidas como prueba de un patrón.\n\nInventado para el juego: todos los nombres, los pueblos, el teléfono y sus mensajes borrados, la tienda de la esquina, Beth, Daniel, los moretones en los tobillos, la cicatriz, la nota del agente inmobiliario y la búsqueda en el registro." }
  }
});
