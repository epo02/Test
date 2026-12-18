/* Cold Files, case 08 "The Moat". A cold case: three chapters, a seized phone. All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c08", order: 8, media: "media/c08/", chapters: 3,
  length: { en: "40 min", es: "40 min" },
  title: { en: "The Moat", es: "El Foso" },
  tagline: {
    en: "For four years she has been travelling, writing home and signing cheques. Her bank has just noticed her handwriting has changed.",
    es: "Lleva cuatro años de viaje, escribiendo a casa y firmando cheques. Su banco acaba de notar que su letra cambió."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Violence", "Firearms", "Human remains (described, not shown)", "Infidelity"],
    es: ["Violencia", "Armas de fuego", "Restos humanos (descritos, no mostrados)", "Infidelidad"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Okafor. This one is cold. Four years ago Rosalind Ashcombe, fifty six and wealthy, bought Clayhithe Farm outside Little Ansford with a younger man, Callum Rees, ex-army. Within weeks she was 'travelling'. Nobody reported her missing, because she kept writing. Now her private bank says the signatures on her letters are wrong. Start with the paper, then the people. And detective: that farm has a moat.",
    es: "Buenos días, detective. Okafor. Este caso es frío. Hace cuatro años Rosalind Ashcombe, cincuenta y seis años y adinerada, compró la granja Clayhithe, a las afueras de Little Ansford, con un hombre más joven, Callum Rees, exmilitar. A las pocas semanas ella estaba \"de viaje\". Nadie denunció su desaparición, porque seguía escribiendo. Ahora su banco privado dice que las firmas de sus cartas no cuadran. Empiece por los papeles, luego por la gente. Y, detective: esa granja tiene un foso."
  },
  goodLine: { en: "Callum Rees charged with murder, four years late.", es: "Callum Rees acusado de asesinato, con cuatro años de retraso." },

  /* ---------- evidence ---------- */
  evidence: {
    ev_bank_flag: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Bank fraud referral", es: "Denuncia de fraude del banco" },
      text: { en: "HALLOWAY & CO, PRIVATE BANKERS, FRAUD REFERRAL\n\nClient: Ms Rosalind M. Ashcombe\nConcern: nine signed letters of instruction over four years, moving 1,260,000 to Clayhithe Farm Ltd.\n\nThe client has not been seen or heard on the phone by any member of staff in four years. Annual review missed four times.\n\nThe latest letter scored 41% against her specimen signature on our new verification system and was stopped.\n\nContact on file: Mr Callum Rees (partner).", es: "HALLOWAY & CO, BANQUEROS PRIVADOS, DENUNCIA DE FRAUDE\n\nClienta: Sra. Rosalind M. Ashcombe\nMotivo: nueve cartas de instrucción firmadas en cuatro años, que transfieren 1.260.000 a Clayhithe Farm Ltd.\n\nNingún empleado ha visto a la clienta ni ha hablado con ella por teléfono en cuatro años. No asistió a cuatro revisiones anuales.\n\nLa última carta obtuvo un 41% frente a su firma registrada en nuestro nuevo sistema de verificación y fue detenida.\n\nContacto registrado: Sr. Callum Rees (pareja)." } },
    ev_callum_reply: { ch: 1, start: true, kind: "statement", level: 0,
      name: { en: "Callum Rees's email to the bank", es: "Correo de Callum Rees al banco" },
      text: { en: "From: Callum Rees\nTo: Halloway & Co\n\n\"I'm sorry for the confusion. Rosalind has been travelling in South America and is now on a long retreat in Peru with no phones. She is a very private person. She signs her letters there and posts them to me in batches, and I forward them on. Her hand has been shaky lately, she's not getting any younger. Please release the transfer, the farm has bills.\"", es: "De: Callum Rees\nPara: Halloway & Co\n\n\"Disculpen la confusión. Rosalind ha estado viajando por Sudamérica y ahora está en un retiro largo en Perú, sin teléfonos. Es una persona muy reservada. Firma sus cartas allá y me las envía por lotes, y yo las reenvío. Últimamente le tiembla la mano, ya no es tan joven. Por favor liberen la transferencia, la granja tiene cuentas que pagar.\"" } },
    ev_signatures: { ch: 1, kind: "doc", level: 0,
      name: { en: "Handwriting examiner's report", es: "Informe del perito calígrafo" },
      text: { en: "QUESTIONED DOCUMENTS REPORT\n\nKnown: 14 signatures by R. M. Ashcombe from before March, four years ago.\nQuestioned: 9 signed letters of instruction since June, four years ago.\n\nFindings: the questioned signatures are slow, with blunt starts, pen lifts mid-word and a tremor that is not in the known samples. Three of them overlay almost exactly, as if copied from one model.\n\nOpinion: very strong support that the questioned signatures were not written by R. M. Ashcombe.", es: "INFORME DE DOCUMENTOS CUESTIONADOS\n\nIndubitadas: 14 firmas de R. M. Ashcombe anteriores a marzo, hace cuatro años.\nDubitadas: 9 cartas de instrucción firmadas desde junio, hace cuatro años.\n\nHallazgos: las firmas dubitadas son lentas, con inicios romos, levantamientos de pluma a mitad de palabra y un temblor que no aparece en las indubitadas. Tres de ellas se superponen casi exactamente, como copiadas de un solo modelo.\n\nOpinión: apoyo muy fuerte a que las firmas dubitadas no fueron escritas por R. M. Ashcombe." } },
    ev_postmarks: { ch: 1, kind: "doc", level: 0,
      name: { en: "The envelopes", es: "Los sobres" },
      text: { en: "HALLOWAY & CO kept the envelopes of all nine letters.\n\nStamps: domestic, first class.\nPostmarks: all nine, Brayford sorting office, 6 km from Clayhithe Farm.\n\nNo foreign stamps. No forwarding envelopes. Nothing from Peru.", es: "HALLOWAY & CO guardó los sobres de las nueve cartas.\n\nEstampillas: nacionales, de primera clase.\nMatasellos: las nueve, oficina de correos de Brayford, a 6 km de la granja Clayhithe.\n\nNinguna estampilla extranjera. Ningún sobre de reenvío. Nada desde Perú." } },
    ev_travel: { ch: 1, kind: "doc", level: 0,
      name: { en: "Border and card records", es: "Registros de fronteras y tarjetas" },
      text: { en: "Search: Rosalind Mary Ashcombe, last five years.\n\nExits from the country: none.\nPassport: expired two years ago, never renewed.\nFlights booked: none.\nHer own bank cards: last used 16 May, four years ago, at Brayford garden centre. Never again.", es: "Búsqueda: Rosalind Mary Ashcombe, últimos cinco años.\n\nSalidas del país: ninguna.\nPasaporte: vencido hace dos años, nunca renovado.\nVuelos reservados: ninguno.\nSus propias tarjetas: último uso el 16 de mayo, hace cuatro años, en el vivero de Brayford. Nunca más." } },
    ev_company: { ch: 1, kind: "doc", level: 0,
      name: { en: "Clayhithe Farm Ltd", es: "Clayhithe Farm Ltd" },
      text: { en: "COMPANIES REGISTER: Clayhithe Farm Ltd\nIncorporated: 4 June, four years ago\nSole director and shareholder: Callum Rees\n\nBANK STATEMENTS (summary): received 1,260,000 from R. Ashcombe's Halloway account. Spent on: two horses, a new pickup, a sports car, holidays for two (second traveller T. Doyle), cash withdrawals.\n\nFarm income in four years: 11,400.", es: "REGISTRO DE EMPRESAS: Clayhithe Farm Ltd\nConstituida: 4 de junio, hace cuatro años\nDirector y accionista único: Callum Rees\n\nESTADOS DE CUENTA (resumen): recibió 1.260.000 de la cuenta Halloway de R. Ashcombe. Gastado en: dos caballos, una camioneta nueva, un auto deportivo, vacaciones para dos (segunda viajera T. Doyle), retiros en efectivo.\n\nIngresos agrícolas en cuatro años: 11.400." } },
    ev_harriet_statement: { ch: 1, kind: "statement", level: 0,
      name: { en: "Harriet's statement", es: "Declaración de Harriet" },
      text: { en: "Harriet Lowe, 63, Rosalind's older sister:\n\"She has not once picked up when I call. Four years. Only messages, and they don't sound like her. Ros is a retired headmistress; she writes in full sentences with full stops. She has called me Harriet since we were children, never anything else. And she would never go anywhere without telling me where. Every code she ever had was Mum's birthday, nineteenth of June, 1906, so she'd never forget it. I asked Callum to have her ring me. He said the retreat doesn't allow it.\"", es: "Harriet Lowe, 63, hermana mayor de Rosalind:\n\"Ni una vez ha contestado cuando la llamo. Cuatro años. Solo mensajes, y no suenan a ella. Ros es directora de escuela jubilada; escribe con oraciones completas y puntos. Me ha llamado Harriet desde que éramos niñas, nunca de otra forma. Y jamás iría a ninguna parte sin decirme adónde. Todas sus claves eran el cumpleaños de mamá, diecinueve de junio, 1906, para no olvidarlas. Le pedí a Callum que me llamara. Dijo que en el retiro no se permite.\"" } },
    ev_msgs_harriet: { ch: 1, kind: "doc", level: 0,
      name: { en: "Messages Harriet received", es: "Mensajes que recibió Harriet" },
      text: { en: "From \"Ros\" to Harriet, as shown on Harriet's phone:\n\n2 Jun: hey hattie!! all good here, signal is rubbish cant call x\n19 Jun: happy birthday to mum up there. miss u\n3 Sep: peru is amazing. retreat says no phones lol. callum is sorting everything dont worry\n12 Dec: merry xmas hattie, still here, still happy x\n\nHarriet: \"Hattie. Lol. Callum is sorting everything. That is not my sister.\"", es: "De \"Ros\" a Harriet, como aparecen en el teléfono de Harriet:\n\n2 jun: hola hattie!! todo bien aca, la señal es pesima no puedo llamar x\n19 jun: feliz cumple a mama alla arriba. te extraño\n3 sep: peru es increible. en el retiro no dejan telefonos jaja. callum se encarga de todo no te preocupes\n12 dic: feliz navidad hattie, sigo aca, sigo feliz x\n\nHarriet: \"Hattie. Jaja. Callum se encarga de todo. Esa no es mi hermana.\"" } },
    ev_dale_dispute: { ch: 1, kind: "doc", level: 0,
      name: { en: "Letter from Dale Haskins's solicitor", es: "Carta del abogado de Dale Haskins" },
      text: { en: "Handed over by Callum Rees: \"She was scared of him.\"\n\nMOSS & PARTNERS, for Mr D. Haskins, Lower Fen Farm\nTo: Ms R. Ashcombe, Clayhithe Farm\nDated: 29 April, four years ago\n\n\"Our client has used the track along the east ditch for twenty years. Your partner has blocked it. Unless access is restored within 14 days our client will issue proceedings. Our client also repeats his offer to buy the east strip.\"", es: "Entregada por Callum Rees: \"Ella le tenía miedo.\"\n\nMOSS & PARTNERS, en representación del Sr. D. Haskins, granja Lower Fen\nPara: Sra. R. Ashcombe, granja Clayhithe\nFecha: 29 de abril, hace cuatro años\n\n\"Nuestro cliente ha usado el camino junto a la zanja este durante veinte años. Su pareja lo bloqueó. Si no se restablece el acceso en 14 días, nuestro cliente iniciará acciones legales. Nuestro cliente reitera además su oferta de compra de la franja este.\"" } },
    ev_dale_alibi: { ch: 1, kind: "doc", level: 0,
      name: { en: "Hospital record, Dale Haskins", es: "Registro hospitalario, Dale Haskins" },
      text: { en: "BRAYFORD GENERAL HOSPITAL, ORTHOPAEDICS\nPatient: Dale Haskins\n\nAdmitted: 16 May, four years ago\nSurgery: right knee replacement, 17 May, 09:00\nWard: post-operative, nurse observations every two hours, 17 May through 19 May\nDischarged: 20 May, on a walking frame", es: "HOSPITAL GENERAL DE BRAYFORD, ORTOPEDIA\nPaciente: Dale Haskins\n\nIngreso: 16 de mayo, hace cuatro años\nCirugía: reemplazo de rodilla derecha, 17 de mayo, 09:00\nSala: postoperatorio, controles de enfermería cada dos horas, del 17 al 19 de mayo\nAlta: 20 de mayo, con andador" } },

    ev_phone: { ch: 2, kind: "device", level: 0,
      name: { en: "Rosalind's phone", es: "Teléfono de Rosalind" },
      text: { en: "Found charged and switched on in the locked drawer of Callum Rees's desk. You need a warrant to open it.", es: "Hallado cargado y encendido en el cajón con llave del escritorio de Callum Rees. Necesita una orden judicial para abrirlo." } },
    ev_belongings: { ch: 2, kind: "doc", level: 0,
      name: { en: "Boxes in the attic", es: "Cajas en el ático" },
      text: { en: "Three cardboard boxes marked \"R - charity\" in Callum's handwriting.\n\nInside: her handbag with purse and bank cards; reading glasses; her passport; a diary that stops on 17 May, four years ago; two unopened boxes of thyroid tablets; her wristwatch.\n\nWhoever went travelling took none of it.", es: "Tres cajas de cartón rotuladas \"R - caridad\" con la letra de Callum.\n\nDentro: su bolso con billetera y tarjetas; lentes de lectura; su pasaporte; una agenda que se detiene el 17 de mayo, hace cuatro años; dos cajas sin abrir de pastillas para la tiroides; su reloj de pulsera.\n\nQuien se fue de viaje no se llevó nada de esto." } },
    ev_pharmacy: { ch: 2, kind: "doc", level: 0,
      name: { en: "Pharmacy record", es: "Registro de la farmacia" },
      text: { en: "LITTLE ANSFORD PHARMACY, repeat prescriptions\nPatient: R. M. Ashcombe\nItem: levothyroxine 100 mcg, daily, for life\n\nCollected: 4 March, 2 April, 3 May (four years ago)\nAfter that: never collected. No transfer to any other pharmacy, here or abroad.\n\nPharmacist: \"Without these she would be very ill within months.\"", es: "FARMACIA DE LITTLE ANSFORD, recetas permanentes\nPaciente: R. M. Ashcombe\nMedicamento: levotiroxina 100 mcg, diaria, de por vida\n\nRetirada: 4 de marzo, 2 de abril, 3 de mayo (hace cuatro años)\nDespués: nunca más retirada. Ningún traslado a otra farmacia, aquí ni en el extranjero.\n\nFarmacéutico: \"Sin esto estaría muy enferma en cuestión de meses.\"" } },
    ev_title: { ch: 2, kind: "doc", level: 0,
      name: { en: "Title deeds and will", es: "Escritura y testamento" },
      text: { en: "LAND REGISTRY: Clayhithe Farm, Little Ansford\nRegistered owner: Rosalind Mary Ashcombe, sole proprietor\nPrice paid: 1,100,000, from her own account. No mortgage. No other owner.\n\nFENN & CO, SOLICITORS: will of R. M. Ashcombe, signed 10 May, four years ago. Everything to her sister Harriet. Nothing to Callum Rees.\n\nMr Fenn's note: \"She asked how quickly she could make him leave.\"", es: "REGISTRO DE LA PROPIEDAD: granja Clayhithe, Little Ansford\nPropietaria registrada: Rosalind Mary Ashcombe, titular única\nPrecio pagado: 1.100.000, de su propia cuenta. Sin hipoteca. Sin otro propietario.\n\nFENN & CO, ABOGADOS: testamento de R. M. Ashcombe, firmado el 10 de mayo, hace cuatro años. Todo para su hermana Harriet. Nada para Callum Rees.\n\nNota del Sr. Fenn: \"Preguntó qué tan rápido podía hacer que él se fuera.\"" } },
    ev_nell_statement: { ch: 2, kind: "statement", level: 0,
      name: { en: "Nell Garside's statement", es: "Declaración de Nell Garside" },
      text: { en: "Nell Garside, housekeeper at Clayhithe Farm for seven weeks:\n\"Friday the seventeenth of May he sent me home at six, with a pie still in the oven. I was walking down the lane at half past eight when I heard one shot from the farm. Just the one. Next morning he said it was a fox. A little digger came on a trailer that same morning, and by evening the old ditch on the east side, by the moat, was filled in flat. He said Miss Ashcombe had gone to London in a temper. I gave my notice three weeks later. The house felt wrong.\"", es: "Nell Garside, ama de llaves de la granja Clayhithe durante siete semanas:\n\"El viernes diecisiete de mayo me mandó a casa a las seis, con un pastel todavía en el horno. A las ocho y media iba caminando por el camino cuando oí un disparo desde la granja. Uno solo. A la mañana siguiente dijo que era un zorro. Esa misma mañana llegó una excavadora pequeña en un remolque, y para la tarde la zanja vieja del lado este, junto al foso, estaba rellena y pareja. Dijo que la señorita Ashcombe se había ido a Londres enojada. Renuncié tres semanas después. La casa se sentía mal.\"" } },
    ev_digger_hire: { ch: 2, kind: "doc", level: 0,
      name: { en: "Plant hire agreement", es: "Contrato de alquiler de maquinaria" },
      text: { en: "BRAYFORD PLANT HIRE\nAgreement 4471\n\nHirer: C. Rees, Clayhithe Farm\nMachine: 1.5 tonne mini excavator, with trailer\nOut: Saturday 18 May, 07:30 (booked by phone Friday 17 May, 21:05)\nIn: Sunday 19 May, 17:00\nPurpose given: \"Filling an old ditch.\"\nPaid: cash.", es: "BRAYFORD PLANT HIRE\nContrato 4471\n\nCliente: C. Rees, granja Clayhithe\nMáquina: miniexcavadora de 1,5 toneladas, con remolque\nSalida: sábado 18 de mayo, 07:30 (reservada por teléfono el viernes 17 de mayo, 21:05)\nDevolución: domingo 19 de mayo, 17:00\nPropósito declarado: \"Rellenar una zanja vieja.\"\nPagado: en efectivo." } },
    ev_deleted: { ch: 2, kind: "clip", level: 0,
      name: { en: "Recovered thread: Callum", es: "Conversación recuperada: Callum" },
      text: { en: "14 May 21:40 Rosalind: I have seen Mr Fenn. The farm is in my name and it stays in my name. I will not sign your company papers.\n15 May 08:02 Callum: Ros you're being dramatic. We're a team.\n16 May 19:15 Rosalind: I know about the girl from the riding school. I want you out of my house by the end of the month.\n17 May 17:31 Callum: Fine. Let's talk tonight. Just us. I'll send Nell home.\n17 May 17:33 Rosalind: Very well.", es: "14 may 21:40 Rosalind: Vi al señor Fenn. La granja está a mi nombre y seguirá a mi nombre. No voy a firmar tus papeles de la empresa.\n15 may 08:02 Callum: Ros estás exagerando. Somos un equipo.\n16 may 19:15 Rosalind: Sé lo de la muchacha de la escuela de equitación. Te quiero fuera de mi casa a fin de mes.\n17 may 17:31 Callum: Está bien. Hablemos esta noche. Solo nosotros. Mando a Nell a su casa.\n17 may 17:33 Rosalind: Muy bien." } },
    ev_declined: { ch: 2, kind: "clip", level: 0,
      name: { en: "Phone call history", es: "Historial de llamadas" },
      text: { en: "Last outgoing voice call: 17 May, four years ago, 17:58, to Pell & Daughter, bootmakers, 2 minutes.\n\nSince then: no outgoing calls at all. 214 incoming calls, every one declined or unanswered. 61 of them from Harriet.", es: "Última llamada de voz saliente: 17 de mayo, hace cuatro años, 17:58, a Pell & Daughter, zapateros, 2 minutos.\n\nDesde entonces: ninguna llamada saliente. 214 llamadas entrantes, todas rechazadas o sin respuesta. 61 de ellas de Harriet." } },
    ev_phone_wifi: { ch: 2, kind: "clip", level: 0,
      name: { en: "Phone location history", es: "Historial de ubicación del teléfono" },
      text: { en: "Since 17 May four years ago the phone has never left the country and almost never left Clayhithe Farm.\n\nEvery message sent to Harriet was sent while connected to the farm wifi, \"Clayhithe_Office\".\nNine short trips to Brayford, each on a day a signed letter was posted at Brayford sorting office.", es: "Desde el 17 de mayo de hace cuatro años el teléfono nunca salió del país y casi nunca salió de la granja Clayhithe.\n\nCada mensaje enviado a Harriet se envió conectado al wifi de la granja, \"Clayhithe_Office\".\nNueve viajes cortos a Brayford, cada uno en un día en que se envió una carta firmada desde la oficina de correos de Brayford." } },
    ev_lastphoto: { ch: 2, kind: "image", media: "lastphoto.jpg", level: 0,
      name: { en: "Last photo on her phone", es: "Última foto en su teléfono" },
      text: { en: "17 May, four years ago, 18:12. Rosalind on the little bridge over the moat, smiling, in a green waxed jacket and new brown lace-up boots. It is the last photo the phone ever took of her.", es: "17 de mayo, hace cuatro años, 18:12. Rosalind en el puentecito sobre el foso, sonriendo, con una chaqueta encerada verde y botas nuevas de cordones color café. Es la última foto que el teléfono tomó de ella." },
      hidden: { en: "Behind her, along the east side of the moat, the old ditch is still open, with a row of marker stakes beside it. Nell says it was filled in the next day.", es: "Detrás de ella, por el lado este del foso, la zanja vieja todavía está abierta, con una fila de estacas al lado. Nell dice que la rellenaron al día siguiente." } },

    ev_dig: { ch: 3, kind: "image", media: "dig.jpg", level: 1,
      name: { en: "The east ditch", es: "La zanja este" },
      text: { en: "Pumps lower the moat and forensic archaeologists open the filled ditch along its east side. At 1.4 metres they find human remains: an adult, lying face down, wrapped in what is left of a green waxed jacket, brown leather boots still on the feet. The remains go to the pathologist.", es: "Las bombas bajan el nivel del foso y los arqueólogos forenses abren la zanja rellena del lado este. A 1,4 metros encuentran restos humanos: un adulto, boca abajo, envuelto en lo que queda de una chaqueta encerada verde, con botas de cuero café todavía puestas. Los restos van al patólogo." },
      lab: { secs: 50, result: { en: "PATHOLOGIST: adult female, 50 to 60 years, about 1.63 m. Healed fracture of the left wrist. Cause of death: a single gunshot wound to the back of the head. A .38 bullet recovered from the skull. She was shot from behind.", es: "PATÓLOGO: mujer adulta, de 50 a 60 años, cerca de 1,63 m. Fractura consolidada de la muñeca izquierda. Causa de muerte: una sola herida de bala en la parte posterior de la cabeza. Se recuperó una bala .38 del cráneo. Le dispararon por la espalda." } } },
    ev_boots: { ch: 3, kind: "image", media: "boots.jpg", level: 0,
      name: { en: "The boots from the ditch", es: "Las botas de la zanja" },
      text: { en: "Ladies' brown calf lace-up boots, hand-stitched welt, cleaned by the lab. The left boot has been built up inside to fit a high instep and a bunion. Pencilled inside the shank: a maker's number, P-1187.", es: "Botas de dama de cuero de becerro café, de cordones, con vira cosida a mano, limpiadas por el laboratorio. La bota izquierda tiene un relleno interior para un empeine alto y un juanete. Escrito a lápiz dentro del cambrillón: un número de fabricante, P-1187." } },
    ev_bootmaker: { ch: 3, kind: "statement", level: 0,
      name: { en: "The bootmaker's identification", es: "Identificación del zapatero" },
      text: { en: "Josiah Pell, Pell & Daughter, bootmakers, Brayford:\n\"P-1187 is in my last book. Mrs Rosalind Ashcombe, Clayhithe Farm. I made those on her own lasts: high instep, bunion on the left foot, so I built the left one up for it. My stitching, my number. She collected them on the fifteenth of May and rang me two days later to say she'd never take them off. These are my boots, and they were made for her foot and nobody else's.\"", es: "Josiah Pell, Pell & Daughter, zapateros, Brayford:\n\"P-1187 está en mi libro de hormas. Señora Rosalind Ashcombe, granja Clayhithe. Las hice sobre sus propias hormas: empeine alto, juanete en el pie izquierdo, así que le puse relleno a la izquierda. Mis costuras, mi número. Las retiró el quince de mayo y me llamó dos días después para decirme que nunca se las iba a quitar. Son mis botas, y se hicieron para su pie y el de nadie más.\"" } },
    ev_tamsin_statement: { ch: 3, kind: "statement", level: 0,
      name: { en: "Tamsin Doyle's statement", es: "Declaración de Tamsin Doyle" },
      text: { en: "Tamsin Doyle, 31:\n\"He told me she was an older cousin who'd moved abroad. He keeps something wrapped in oilcloth up in the barn roof, over the tack room. He told me never to go up there. He also never let anyone plant or park on the east side of the moat. Not ever.\"", es: "Tamsin Doyle, 31:\n\"Me dijo que ella era una prima mayor que se había ido al extranjero. Guarda algo envuelto en hule arriba, en el techo del granero, sobre el cuarto de monturas. Me dijo que nunca subiera. Tampoco dejaba que nadie plantara ni estacionara del lado este del foso. Nunca.\"" } },
    ev_revolver: { ch: 3, kind: "doc", level: 0,
      name: { en: "Revolver from the barn roof", es: "Revólver del techo del granero" },
      text: { en: "EXHIBIT CR/7\n\nWrapped in oilcloth in the roof void above the tack room: a .38 service-pattern revolver, unregistered. Five rounds loaded, one chamber empty. A part-used box of .38 ammunition.\n\nCallum Rees's fingerprints on the oilcloth and the ammunition box.", es: "PRUEBA CR/7\n\nEnvuelto en hule en el entretecho sobre el cuarto de monturas: un revólver .38 de modelo militar, sin registro. Cinco balas cargadas, una recámara vacía. Una caja de balas .38 usada en parte.\n\nHuellas de Callum Rees en el hule y en la caja de balas." },
      lab: { secs: 40, result: { en: "BALLISTICS: test-fired bullets from this revolver match the rifling marks on the bullet recovered from the skull.", es: "BALÍSTICA: las balas de prueba disparadas con este revólver coinciden con las marcas de estriado de la bala recuperada del cráneo." } } }
  },

  /* ---------- places ---------- */
  locations: [
    { id: "bank", ch: 1, name: { en: "Halloway & Co, private bankers", es: "Halloway & Co, banqueros privados" },
      actions: [
        { label: { en: "Ask for the handwriting report", es: "Pedir el informe caligráfico" }, gives: ["ev_signatures"] },
        { label: { en: "Ask for the envelopes", es: "Pedir los sobres" }, gives: ["ev_postmarks"] } ] },
    { id: "records", ch: 1, name: { en: "Border and card records", es: "Registros de fronteras y tarjetas" },
      actions: [ { label: { en: "Search for Rosalind's travels", es: "Buscar los viajes de Rosalind" }, gives: ["ev_travel"] } ] },
    { id: "companies", ch: 1, name: { en: "Companies register", es: "Registro de empresas" },
      actions: [ { label: { en: "Look up Clayhithe Farm Ltd", es: "Consultar Clayhithe Farm Ltd" }, gives: ["ev_company"] } ] },
    { id: "harriet", ch: 1, name: { en: "Harriet Lowe's house", es: "Casa de Harriet Lowe" },
      actions: [
        { label: { en: "Take Harriet's statement", es: "Tomar la declaración de Harriet" }, gives: ["ev_harriet_statement"] },
        { label: { en: "Read the messages on her phone", es: "Leer los mensajes en su teléfono" }, gives: ["ev_msgs_harriet"] } ] },
    { id: "gate", ch: 1, img: "cover.jpg", name: { en: "Clayhithe Farm, the front door", es: "Granja Clayhithe, la puerta principal" },
      note: { en: "Callum Rees meets you on the bridge over the moat and does not invite you in.", es: "Callum Rees lo recibe en el puente sobre el foso y no lo invita a pasar." },
      actions: [ { label: { en: "Take the papers he offers", es: "Recibir los papeles que ofrece" }, gives: ["ev_dale_dispute"] } ] },
    { id: "hospital", ch: 1, name: { en: "Brayford General Hospital, records", es: "Hospital General de Brayford, archivo" },
      actions: [ { label: { en: "Check Dale Haskins's admission", es: "Verificar el ingreso de Dale Haskins" }, gives: ["ev_dale_alibi"] } ] },

    { id: "farmhouse", ch: 2, img: "cover.jpg", name: { en: "Clayhithe Farm, with a search warrant", es: "Granja Clayhithe, con orden de registro" },
      note: { en: "Low beams, horse tack in the hall, nothing of hers on show.", es: "Vigas bajas, arreos en el vestíbulo, nada de ella a la vista." },
      actions: [
        { label: { en: "Open Callum's desk drawer", es: "Abrir el cajón del escritorio de Callum" }, gives: ["ev_phone"] },
        { label: { en: "Search the attic", es: "Registrar el ático" }, gives: ["ev_belongings"] },
        { label: { en: "Speak to the woman in the stable yard", es: "Hablar con la mujer del patio de caballos" }, meet: "tamsin", note: { en: "Tamsin Doyle lives here now. She looks nervous.", es: "Tamsin Doyle vive aquí ahora. Se ve nerviosa." } } ] },
    { id: "nell", ch: 2, name: { en: "Nell Garside's cottage, Little Ansford", es: "Casa de Nell Garside, Little Ansford" },
      actions: [ { label: { en: "Ask about her weeks at the farm", es: "Preguntar por sus semanas en la granja" }, gives: ["ev_nell_statement"], meet: "nell" } ] },
    { id: "plant", ch: 2, name: { en: "Brayford Plant Hire", es: "Brayford Plant Hire" },
      actions: [ { label: { en: "Search hires to Clayhithe Farm", es: "Buscar alquileres a la granja Clayhithe" }, gives: ["ev_digger_hire"] } ] },
    { id: "fenn", ch: 2, name: { en: "Fenn & Co, solicitors", es: "Fenn & Co, abogados" },
      actions: [ { label: { en: "Ask who owns the farm", es: "Preguntar quién es dueño de la granja" }, gives: ["ev_title"] } ] },

    { id: "ditch", ch: 3, img: "dig.jpg", level: 1, name: { en: "The east side of the moat", es: "El lado este del foso" },
      note: { en: "Smooth grass where Nell says a ditch used to be.", es: "Pasto parejo donde Nell dice que antes había una zanja." },
      actions: [
        { label: { en: "Pump the moat and open the filled ditch", es: "Bombear el foso y abrir la zanja rellena" }, gives: ["ev_dig"], needs: ["ev_nell_statement", "ev_digger_hire"] },
        { label: { en: "Examine the boots", es: "Examinar las botas" }, gives: ["ev_boots"], needs: ["ev_dig"] } ] },
    { id: "pell", ch: 3, name: { en: "Pell & Daughter, bootmakers, Brayford", es: "Pell & Daughter, zapateros, Brayford" },
      actions: [ { label: { en: "Show him the boots", es: "Mostrarle las botas" }, gives: ["ev_bootmaker"], needs: ["ev_boots"] } ] },
    { id: "barn", ch: 3, name: { en: "The barn, above the tack room", es: "El granero, sobre el cuarto de monturas" },
      note: { en: "A dusty roof void. You would need a reason to climb up.", es: "Un entretecho polvoriento. Necesitaría un motivo para subir." },
      actions: [ { label: { en: "Climb into the roof", es: "Subir al entretecho" }, gives: ["ev_revolver"], needs: ["ev_tamsin_statement"] } ] }
  ],

  /* ---------- people ---------- */
  people: {
    callum: { ch: 1, img: "callum.jpg", loops: { calm: "callum_calm.mp4", nervous: "callum_nervous.mp4" }, voice: "rounded", name: "Callum Rees", age: 42,
      role: { en: "Rosalind's partner, former soldier", es: "Pareja de Rosalind, exmilitar" },
      persona: "Callum Rees, 42, former army sergeant, now 'running' Clayhithe Farm. Tall, weathered, short hair, clipped and polite, calls the detective 'detective' with exaggerated courtesy. Speaks in short, practical sentences and likes to sound reasonable. When pressed he turns wounded and self-pitying, then hard. You are guilty: on the evening of 17 May four years ago you shot Rosalind Ashcombe in the back of the head after she told you to leave her farm, buried her in the east ditch by the moat and filled it in with a hired digger. Since then you have lived on her money by forging her signature and sending messages from her phone. You will never volunteer any of this.",
      story: "Rosalind went travelling at the end of May four years ago, first around South America and now on a long retreat in Peru where phones are not allowed. She is private and hates fuss. She signs letters to the bank and posts them to you in batches; you forward them. You run the farm for both of you. Dale Haskins, the neighbour, bullied her about a track and a ditch and frightened her. Tamsin is your partner now; you and Rosalind were 'more friends than anything by the end'.",
      deny: "Deny or deflect: that Rosalind never left the country, writing any message or signing any letter, keeping her phone, any quarrel, owning a gun, the digger, anything in the ditch. Point the detective at Dale Haskins.",
      composure: 85,
      secrets: [
        { id: "s_callum_trip", on: ["ev_travel", "ev_postmarks", "ev_belongings"],
          brief: "You admit Rosalind never went to South America. You now claim she left you in May for a man she met online, told you to tell people she was travelling, and asked you to look after the farm and her money and keep Harriet calm. You say you have no address for her.",
          line: { en: "Fine. She never went to Peru. She left me for some man she met online. She asked me to tell people she was travelling and to keep the place running. I did what she asked. That's all.", es: "Está bien. Nunca fue a Perú. Me dejó por un hombre que conoció por internet. Me pidió que dijera que estaba de viaje y que mantuviera la granja andando. Hice lo que me pidió. Eso es todo." } },
        { id: "s_callum_writer", needs: ["s_callum_trip"], on: ["ev_phone_wifi", "ev_signatures", "ev_deleted"],
          brief: "You admit you have her phone, wrote the messages to Harriet and signed the bank letters, but insist it was 'with her blessing' and that she wanted the money used for the farm. You are sweating and getting angry.",
          line: { en: "Yes, I wrote them. Yes, I signed. She told me to. She said use the money for the farm. Everybody wants a crime. Sometimes a woman just leaves.", es: "Sí, los escribí. Sí, firmé. Ella me lo dijo. Dijo que usara el dinero para la granja. Todos quieren un crimen. A veces una mujer simplemente se va." } },
        { id: "s_callum_ditch", needs: ["s_callum_writer"], on: ["ev_dig", "ev_bootmaker", "ev_revolver"],
          brief: "Faced with the body, you claim it was an accident: you argued, she grabbed your old service revolver from the drawer, it went off as you struggled for it, and you panicked and buried her. You do not explain how she was shot in the back of the head.",
          line: { en: "It was an accident. We argued, she got hold of my old revolver, I tried to take it off her and it went off. I panicked. Who would have believed a man like me?", es: "Fue un accidente. Discutimos, ella agarró mi revólver viejo, traté de quitárselo y se disparó. Entré en pánico. ¿Quién le iba a creer a un hombre como yo?" } }
      ],
      quick: [
        { q: { en: "Where is Rosalind?", es: "¿Dónde está Rosalind?" }, a: { en: "Peru, last I heard. A retreat in the mountains. No phones, no internet. She wanted peace. I respect that.", es: "En Perú, según lo último que supe. Un retiro en las montañas. Sin teléfonos, sin internet. Quería paz. Lo respeto." } },
        { q: { en: "Why has nobody spoken to her in four years?", es: "¿Por qué nadie ha hablado con ella en cuatro años?" }, a: { en: "Because she doesn't want to be spoken to, detective. She writes. That should be enough for anyone.", es: "Porque no quiere que le hablen, detective. Escribe. Eso debería bastarle a cualquiera." } },
        { q: { en: "Who would want to hurt her?", es: "¿Quién querría hacerle daño?" }, a: { en: "Dale Haskins next door. He threatened her over a track and a ditch. Had his lawyer write. She was frightened of him. Ask him.", es: "Dale Haskins, el vecino. La amenazó por un camino y una zanja. Hizo que su abogado le escribiera. Ella le tenía miedo. Pregúntele a él." } },
        { q: { en: "Who is Tamsin Doyle?", es: "¿Quién es Tamsin Doyle?" }, a: { en: "My partner. She used to work with the horses. Ros and I were more friends than anything by the end.", es: "Mi pareja. Trabajaba con los caballos. Ros y yo éramos más amigos que otra cosa al final." } }
      ] },

    dale: { ch: 1, img: "dale.jpg", loops: { calm: "dale_calm.mp4", nervous: "dale_nervous.mp4" }, voice: "buttery", name: "Dale Haskins", age: 52,
      role: { en: "Neighbouring farmer", es: "Granjero vecino" },
      persona: "Dale Haskins, 52, farms Lower Fen Farm next to Clayhithe. Big, slow, plain spoken, quick to bristle when accused, honest to a fault. You are innocent.",
      story: "Your family has used the track along Clayhithe's east ditch for twenty years. That spring Callum Rees blocked it, and you had your solicitor write to Rosalind and offered to buy the east strip. You met her once at the gate and raised your voice; you think now that it was him, not her, who blocked the track. On 16 May four years ago you went into Brayford General for a knee replacement, had the operation on the 17th and came home on the 20th on a walking frame. When you came home the east ditch had been filled in, which annoyed you because it drained your field. Rees told you she had gone to London.",
      deny: "You have nothing to hide. You did shout at her once and you regret it.",
      composure: 75,
      secrets: [
        { id: "s_dale_shout", on: ["ev_dale_dispute"],
          brief: "You admit you shouted at Rosalind at the gate about the track, and that you were wrong to. You say it was Rees who blocked the track and Rees who stood behind her grinning. You point out you were in hospital the week she vanished.",
          line: { en: "Aye, I shouted at her. At the gate. I'm not proud of it. But it was him blocked that track, and him standing behind her grinning. And the week she went, I was flat on my back in Brayford General with a new knee.", es: "Sí, le grité. En el portón. No estoy orgulloso. Pero fue él quien bloqueó el camino, y él estaba detrás de ella sonriendo. Y la semana que ella desapareció, yo estaba en cama en el Hospital de Brayford con una rodilla nueva." } }
      ],
      quick: [
        { q: { en: "What was the quarrel about?", es: "¿Por qué fue la pelea?" }, a: { en: "A track my dad and I have used for twenty years, along their east ditch. He blocked it. I had my solicitor write. That's how farmers argue round here.", es: "Un camino que mi papá y yo hemos usado veinte años, junto a su zanja este. Él lo bloqueó. Hice que mi abogado escribiera. Así discuten los granjeros por aquí." } },
        { q: { en: "Where were you in mid May, four years ago?", es: "¿Dónde estaba a mediados de mayo, hace cuatro años?" }, a: { en: "Brayford General. New knee. Went in on the sixteenth, came out on the twentieth on a frame. Ask the nurses, they'll remember my language.", es: "En el Hospital General de Brayford. Rodilla nueva. Entré el dieciséis, salí el veinte con andador. Pregúntele a las enfermeras, se van a acordar de mis groserías." } },
        { q: { en: "Did anything change at Clayhithe that spring?", es: "¿Cambió algo en Clayhithe esa primavera?" }, a: { en: "When I got home from hospital, that east ditch was filled in flat. It used to drain my bottom field. Rees said he was tidying. Funny time to tidy.", es: "Cuando volví del hospital, esa zanja este estaba rellena y pareja. Antes drenaba mi potrero de abajo. Rees dijo que estaba ordenando. Raro momento para ordenar." } }
      ] },

    harriet: { ch: 1, img: "harriet.jpg", loops: { calm: "harriet_calm.mp4", nervous: "harriet_nervous.mp4" }, voice: "glassy", name: "Harriet Lowe", age: 63,
      role: { en: "Rosalind's sister", es: "Hermana de Rosalind" },
      persona: "Harriet Lowe, 63, Rosalind's older sister, a retired magistrates' clerk. Precise, dry, controlled; the worry shows only in how tightly she holds her phone. She has blamed herself for four years for believing the messages.",
      story: "Rosalind, a retired headmistress, came into money from your late father's engineering firm. That spring she bought Clayhithe Farm with Callum Rees, a younger ex-soldier, and you did not like him. Since late May four years ago you have only had messages, never a call. They call you 'Hattie', which she never did, and use words like 'lol'. Every code Rosalind ever had was your mother's birthday, 19 June, written 1906. Rosalind broke her left wrist skiing in her thirties. Her will, as far as you know, left things to you.",
      deny: "You have nothing to hide.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "Why didn't you report her missing?", es: "¿Por qué no denunció su desaparición?" }, a: { en: "Because she kept writing. Every few weeks, a message. I told myself she was finally doing something reckless and happy. I wanted to believe it.", es: "Porque seguía escribiendo. Cada pocas semanas, un mensaje. Me dije que por fin estaba haciendo algo alocado y feliz. Quería creerlo." } },
        { q: { en: "What is wrong with the messages?", es: "¿Qué tienen de raro los mensajes?" }, a: { en: "Hattie. Lol. No full stops. My sister ran a school for twenty years. She would sooner die than write 'lol'.", es: "Hattie. Jaja. Sin puntos. Mi hermana dirigió una escuela veinte años. Antes muerta que escribir \"jaja\"." } },
        { q: { en: "Would you know her phone code?", es: "¿Sabría la clave de su teléfono?" }, a: { en: "Mum's birthday. The nineteenth of June: one nine, oh six. She used it for everything so she would never forget it.", es: "El cumpleaños de mamá. Diecinueve de junio: uno nueve, cero seis. La usaba para todo para no olvidarla." } }
      ] },

    nell: { ch: 2, hidden: true, img: "nell.jpg", loops: { calm: "nell_calm.mp4", nervous: "nell_nervous.mp4" }, voice: "airy", name: "Nell Garside", age: 61,
      role: { en: "Former housekeeper at Clayhithe", es: "Exama de llaves de Clayhithe" },
      persona: "Nell Garside, 61, cleaner and cook in Little Ansford, housekeeper at Clayhithe Farm for seven weeks four years ago. Warm, chatty, a born worrier, has carried this for four years and is relieved someone finally asked.",
      story: "You worked at Clayhithe from April. Miss Ashcombe was kind and particular. On Friday 17 May Mr Rees sent you home at six with a pie still in the oven. At about half past eight, walking down the lane, you heard one shot from the farm. Next morning he said it was a fox. That same morning a small digger came on a trailer and by evening the old ditch on the east side by the moat was filled in. He said she had gone to London in a temper, leaving everything. You gave notice three weeks later. You also knew he was seeing a young woman from the riding school.",
      deny: "You did not see what happened. You did not go near the ditch.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What happened on the seventeenth of May?", es: "¿Qué pasó el diecisiete de mayo?" }, a: { en: "He sent me home at six, pie still in the oven. Half past eight, down the lane, I heard one shot from the farm. Just the one. Next morning he said, a fox.", es: "Me mandó a casa a las seis, con el pastel en el horno. A las ocho y media, en el camino, oí un disparo desde la granja. Uno solo. A la mañana siguiente me dijo: un zorro." } },
        { q: { en: "What happened to the ditch?", es: "¿Qué pasó con la zanja?" }, a: { en: "A little digger turned up on the Saturday morning. By teatime that old ditch by the moat was filled in flat. He'd never once talked about filling it before.", es: "El sábado por la mañana llegó una excavadora pequeña. Para la hora del té esa zanja vieja junto al foso estaba rellena y pareja. Nunca antes había hablado de rellenarla." } },
        { q: { en: "Why did you leave?", es: "¿Por qué se fue?" }, a: { en: "The house felt wrong. Her reading glasses on the table for a fortnight, her tablets in the bathroom. A woman doesn't go to London without her glasses.", es: "La casa se sentía mal. Sus lentes de lectura en la mesa durante dos semanas, sus pastillas en el baño. Una mujer no se va a Londres sin sus lentes." } }
      ] },

    tamsin: { ch: 2, hidden: true, img: "tamsin.jpg", loops: { calm: "tamsin_calm.mp4", nervous: "tamsin_nervous.mp4" }, voice: "airy", name: "Tamsin Doyle", age: 31,
      role: { en: "Callum's partner", es: "Pareja de Callum" },
      persona: "Tamsin Doyle, 31, former stable hand at a riding school near Brayford, now lives with Callum Rees at Clayhithe. Guarded, loyal at first, increasingly frightened as she understands what she has been living next to. She knew nothing of the killing.",
      story: "You met Callum four years ago when he came to the riding school to buy a horse. He told you Rosalind was an older cousin who had moved abroad and left him to run the farm. He has paid for holidays and a horse for you. He keeps something wrapped in oilcloth up in the barn roof above the tack room and told you never to go up there. He never lets anyone plant or park on the east side of the moat.",
      deny: "At first defend Callum and say he is a good man. You know nothing about any letters or any phone.",
      composure: 65,
      secrets: [
        { id: "s_tamsin_barn", on: ["ev_dig", "ev_boots"], gives: ["ev_tamsin_statement"],
          brief: "You learn a body has been found in the ditch. You are horrified and tell the detective about the oilcloth bundle in the barn roof that Callum told you never to touch, and that he never let anyone use the east side of the moat.",
          line: { en: "He said she was his cousin. He said she lived abroad. There's something up in the barn roof, over the tack room, wrapped in oilcloth. He told me never to touch it.", es: "Me dijo que era su prima. Que vivía en el extranjero. Hay algo arriba en el techo del granero, sobre el cuarto de monturas, envuelto en hule. Me dijo que nunca lo tocara." } }
      ],
      quick: [
        { q: { en: "How did you meet Callum?", es: "¿Cómo conoció a Callum?" }, a: { en: "At the riding school. He came to buy a horse, four years ago this summer. He was kind. He still is, mostly.", es: "En la escuela de equitación. Vino a comprar un caballo, hace cuatro años este verano. Era amable. Todavía lo es, casi siempre." } },
        { q: { en: "Who did he say Rosalind was?", es: "¿Quién le dijo que era Rosalind?" }, a: { en: "An older cousin. She'd put money into the farm and gone abroad. He didn't like talking about her.", es: "Una prima mayor. Había puesto dinero en la granja y se había ido al extranjero. No le gustaba hablar de ella." } }
      ] }
  },

  /* ---------- dispatch ---------- */
  dispatch: [
    { id: "d_bank", when: { started: true }, delay: 40, from: { en: "Halloway & Co fraud team", es: "Equipo antifraude de Halloway & Co" },
      text: { en: "Detective, Mr Rees rang this morning to ask why the transfer was stopped. Very calm. He offered to 'get Rosalind to sign again'. We kept the envelopes of every letter, if that helps.", es: "Detective, el señor Rees llamó esta mañana para preguntar por qué se detuvo la transferencia. Muy tranquilo. Se ofreció a \"conseguir que Rosalind firme otra vez\". Guardamos los sobres de todas las cartas, por si sirve." } },
    { id: "d_okafor", when: { found: "ev_harriet_statement" }, delay: 30, from: "Sgt. Okafor",
      text: { en: "Four years, and her own sister has not heard her voice once. Whoever is writing those messages has her phone. Get me enough for a warrant on that farm.", es: "Cuatro años, y su propia hermana no ha oído su voz ni una vez. Quien escribe esos mensajes tiene su teléfono. Consígame lo suficiente para una orden sobre esa granja." } },
    { id: "d_pharmacy", when: { ch: 2 }, delay: 40, from: { en: "Little Ansford Pharmacy", es: "Farmacia de Little Ansford" }, gives: ["ev_pharmacy"],
      text: { en: "You asked about Ms Ashcombe. Her thyroid prescription was collected every month that spring, then never again. That is not something a person can stop. Record attached.", es: "Preguntó por la señora Ashcombe. Su receta para la tiroides se retiró todos los meses esa primavera, y después nunca más. No es algo que una persona pueda dejar. Adjunto el registro." } },
    { id: "d_search", when: { secret: "s_callum_writer" }, delay: 25, from: "Sgt. Okafor",
      text: { en: "Rees has just offered, through his solicitor, to pay for a private search in Peru. Generous, with her money. He keeps looking out of the window towards the moat. Find out what is on the east side.", es: "Rees acaba de ofrecer, a través de su abogado, pagar una búsqueda privada en Perú. Generoso, con el dinero de ella. No deja de mirar por la ventana hacia el foso. Averigüe qué hay del lado este." } },
    { id: "d_path", when: { labDone: "ev_dig" }, delay: 5, from: { en: "Home Office pathologist", es: "Patólogo forense" },
      text: { en: "My report is with you. A woman in her fifties, an old wrist fracture, and a single shot to the back of the head. Whoever did this was standing behind her. The bullet is a .38.", es: "Mi informe ya está en sus manos. Una mujer de cincuenta y tantos, una fractura antigua de muñeca y un solo disparo en la parte posterior de la cabeza. Quien lo hizo estaba detrás de ella. La bala es calibre .38." } }
  ],

  /* ---------- deductions ---------- */
  deductions: [
    { id: 1, ch: 1, q: { en: "Is Rosalind really travelling?", es: "¿Rosalind está realmente de viaje?" },
      concl: { en: "No. She never left the country, her cards stopped in May four years ago, and every 'letter from Peru' was posted 6 km from the farm.", es: "No. Nunca salió del país, sus tarjetas se detuvieron en mayo hace cuatro años, y cada \"carta desde Perú\" se envió a 6 km de la granja." },
      needs: ["ev_travel", "ev_postmarks"],
      hints: [
        { en: "People who travel leave a trail.", es: "La gente que viaja deja rastro." },
        { en: "Check border and card records, and ask the bank for the envelopes.", es: "Revise los registros de fronteras y tarjetas, y pida al banco los sobres." },
        { en: "Attach the border and card records and the envelopes.", es: "Adjunte los registros de fronteras y tarjetas y los sobres." } ] },
    { id: 2, ch: 1, q: { en: "Who is spending her money?", es: "¿Quién está gastando su dinero?" },
      concl: { en: "Callum Rees. Forged letters move her money into a company he alone controls.", es: "Callum Rees. Cartas falsificadas mueven su dinero a una empresa que solo él controla." },
      needs: ["ev_bank_flag", "ev_signatures", "ev_company"],
      hints: [
        { en: "Follow the money from her account.", es: "Siga el dinero desde su cuenta." },
        { en: "Get the handwriting report and look up the company that receives the transfers.", es: "Consiga el informe caligráfico y consulte la empresa que recibe las transferencias." },
        { en: "Attach the bank fraud referral, the handwriting examiner's report and Clayhithe Farm Ltd.", es: "Adjunte la denuncia de fraude del banco, el informe del perito calígrafo y Clayhithe Farm Ltd." } ] },
    { id: 3, ch: 1, q: { en: "Do the messages sound like Rosalind?", es: "¿Los mensajes suenan a Rosalind?" },
      concl: { en: "No. Rosalind writes formally and has always called her sister Harriet. Someone else is writing as her.", es: "No. Rosalind escribe de manera formal y siempre ha llamado Harriet a su hermana. Otra persona escribe haciéndose pasar por ella." },
      needs: ["ev_harriet_statement", "ev_msgs_harriet"],
      hints: [
        { en: "Who knows how Rosalind writes?", es: "¿Quién sabe cómo escribe Rosalind?" },
        { en: "Visit her sister, take her statement and read what she was sent.", es: "Visite a su hermana, tome su declaración y lea lo que le enviaron." },
        { en: "Attach Harriet's statement and the messages Harriet received.", es: "Adjunte la declaración de Harriet y los mensajes que recibió Harriet." } ] },

    { id: 4, ch: 2, q: { en: "Who has been writing as Rosalind?", es: "¿Quién ha estado escribiendo como Rosalind?" },
      concl: { en: "Someone at Clayhithe Farm. Every message was sent from her phone on the farm wifi, and the phone was in Callum's locked drawer.", es: "Alguien en la granja Clayhithe. Cada mensaje salió de su teléfono conectado al wifi de la granja, y el teléfono estaba en el cajón con llave de Callum." },
      needs: ["ev_msgs_harriet", "ev_phone_wifi"],
      hints: [
        { en: "Where were those messages sent from?", es: "¿Desde dónde se enviaron esos mensajes?" },
        { en: "Search Callum's desk, get a warrant for the phone, and open its location history. The code is a date in Harriet's statement.", es: "Registre el escritorio de Callum, pida una orden para el teléfono y abra su historial de ubicación. La clave es una fecha en la declaración de Harriet." },
        { en: "The code is 1906. Clip the phone location history, then attach it with the messages Harriet received.", es: "La clave es 1906. Recorte el historial de ubicación del teléfono y adjúntelo con los mensajes que recibió Harriet." } ] },
    { id: 5, ch: 2, q: { en: "When did Rosalind's life stop?", es: "¿Cuándo se detuvo la vida de Rosalind?" },
      concl: { en: "On the evening of 17 May, four years ago. Her last photo, her last call and her diary all end that day, and she never collected her tablets again.", es: "La tarde del 17 de mayo, hace cuatro años. Su última foto, su última llamada y su agenda terminan ese día, y nunca volvió a retirar sus pastillas." },
      needs: ["ev_lastphoto", "ev_pharmacy", "ev_belongings"],
      hints: [
        { en: "Find the last day anyone can prove she was alive.", es: "Busque el último día en que se puede probar que estaba viva." },
        { en: "Look at the photos on her phone, wait for the pharmacy, and search the attic.", es: "Mire las fotos de su teléfono, espere a la farmacia y registre el ático." },
        { en: "Attach the last photo on her phone, the pharmacy record and the boxes in the attic.", es: "Adjunte la última foto de su teléfono, el registro de la farmacia y las cajas del ático." } ] },
    { id: 6, ch: 2, q: { en: "Why would Callum want her gone?", es: "¿Por qué querría Callum deshacerse de ella?" },
      concl: { en: "She had found out about his affair and was throwing him out. The farm and the money were hers alone, and her new will left him nothing.", es: "Había descubierto su aventura y lo estaba echando. La granja y el dinero eran solo de ella, y su nuevo testamento no le dejaba nada." },
      needs: ["ev_deleted", "ev_title"],
      hints: [
        { en: "What did Rosalind and Callum say to each other that last week?", es: "¿Qué se dijeron Rosalind y Callum esa última semana?" },
        { en: "Recover the deleted thread on her phone, and ask her solicitor who owns the farm.", es: "Recupere la conversación borrada de su teléfono y pregunte a su abogado quién es dueño de la granja." },
        { en: "Attach the recovered thread with Callum and the title deeds and will.", es: "Adjunte la conversación recuperada con Callum y la escritura y testamento." } ] },
    { id: 7, ch: 2, q: { en: "Could Dale Haskins have done it?", es: "¿Pudo haberlo hecho Dale Haskins?" },
      concl: { en: "No. On the evening of 17 May, when Nell heard the shot, Dale was a day out of knee surgery in a hospital ward.", es: "No. La tarde del 17 de mayo, cuando Nell oyó el disparo, Dale llevaba un día operado de la rodilla en una sala de hospital." },
      needs: ["ev_dale_alibi", "ev_nell_statement"],
      hints: [
        { en: "Callum is very keen for you to look at the neighbour. Where was he that night?", es: "Callum tiene mucho interés en que mire al vecino. ¿Dónde estaba esa noche?" },
        { en: "Check Dale's hospital record and ask the old housekeeper what she heard and when.", es: "Revise el registro hospitalario de Dale y pregunte a la antigua ama de llaves qué oyó y cuándo." },
        { en: "Attach the hospital record and Nell Garside's statement.", es: "Adjunte el registro hospitalario y la declaración de Nell Garside." } ] },

    { id: 8, ch: 3, q: { en: "Is the woman in the ditch Rosalind?", es: "¿La mujer de la zanja es Rosalind?" },
      concl: { en: "Yes. She was found in the jacket from the last photo, and the bootmaker identified the boots on her feet as the pair he made for Rosalind's own feet.", es: "Sí. La hallaron con la chaqueta de la última foto, y el zapatero identificó las botas en sus pies como el par que hizo para los pies de Rosalind." },
      needs: ["ev_dig", "ev_bootmaker", "ev_lastphoto"],
      hints: [
        { en: "Four years in wet clay. What would still say her name?", es: "Cuatro años en arcilla húmeda. ¿Qué podría seguir diciendo su nombre?" },
        { en: "Open the ditch, examine the boots, and take them to the man who made them. Compare with her last photo.", es: "Abra la zanja, examine las botas y llévelas al hombre que las hizo. Compare con su última foto." },
        { en: "Attach the east ditch, the bootmaker's identification and the last photo on her phone.", es: "Adjunte la zanja este, la identificación del zapatero y la última foto de su teléfono." } ] },
    { id: 9, ch: 3, q: { en: "How was she killed, and with what?", es: "¿Cómo la mataron, y con qué?" },
      concl: { en: "Shot once in the back of the head with the .38 revolver Callum hid in the barn roof. No struggle puts a bullet there.", es: "De un disparo en la parte posterior de la cabeza con el revólver .38 que Callum escondió en el techo del granero. Ningún forcejeo pone una bala ahí." },
      needs: ["ev_dig", "ev_revolver"],
      hints: [
        { en: "The pathologist has a bullet. Someone has the gun.", es: "El patólogo tiene una bala. Alguien tiene el arma." },
        { en: "Wait for the pathologist, then ask the woman who lives with Callum what he keeps hidden.", es: "Espere al patólogo y luego pregunte a la mujer que vive con Callum qué esconde él." },
        { en: "Attach the east ditch and the revolver from the barn roof.", es: "Adjunte la zanja este y el revólver del techo del granero." } ] }
  ],

  /* ---------- the seized phone ---------- */
  phone: {
    owner: "Rosalind", code: "1906",
    warrantBody: { en: "Show the judge probable cause. Attach at least two findings that contradict Callum's story that Rosalind is travelling.", es: "Muestre causa probable al juez. Adjunte al menos dos hallazgos que contradigan la versión de Callum de que Rosalind está de viaje." },
    warrantNeeds: 2,
    warrantFrom: ["ev_travel", "ev_postmarks", "ev_signatures", "ev_company", "ev_msgs_harriet", "ev_harriet_statement", "ev_belongings", "ev_bank_flag"],
    threads: [
      { name: "Harriet", lines: [
        { en: "17 May 16:20  Rosalind: Harriet, the boots arrived and they are perfect. I shall wear them to the bluebell wood on Sunday. Love, R.", es: "17 may 16:20  Rosalind: Harriet, llegaron las botas y son perfectas. Me las pondré el domingo para ir al bosque de campanillas. Cariños, R." },
        { en: "2 Jun 22:47  Rosalind: hey hattie!! all good here, signal is rubbish cant call x", es: "2 jun 22:47  Rosalind: hola hattie!! todo bien aca, la señal es pesima no puedo llamar x" },
        { en: "3 Sep 23:10  Rosalind: peru is amazing. retreat says no phones lol", es: "3 sep 23:10  Rosalind: peru es increible. en el retiro no dejan telefonos jaja" } ] },
      { name: "Pell & Daughter", lines: [
        { en: "14 May 10:02  Pell & Daughter: Your boots are ready for collection, Mrs Ashcombe. P-1187.", es: "14 may 10:02  Pell & Daughter: Sus botas están listas para retirar, señora Ashcombe. P-1187." } ] },
      { name: "Callum", deleted: true, recoverSecs: 30, clip: "ev_deleted" }
    ],
    calls: {
      rows: [
        { en: "Pell & Daughter   17 May 17:58   out   2 min", es: "Pell & Daughter   17 may 17:58   saliente   2 min" },
        { en: "Harriet           61 calls       in    declined", es: "Harriet           61 llamadas    entrantes   rechazadas" },
        { en: "Halloway & Co     23 calls       in    declined", es: "Halloway & Co     23 llamadas    entrantes   rechazadas" } ],
      note: { en: "Nothing outgoing after the evening of 17 May, four years ago.", es: "Nada saliente después de la tarde del 17 de mayo, hace cuatro años." },
      clip: "ev_declined", clipLabel: { en: "Clip the call history", es: "Recortar el historial de llamadas" } },
    photos: [ { clip: "ev_lastphoto" } ],
    browser: [
      { en: "how to copy a signature so it looks natural", es: "cómo copiar una firma para que se vea natural" },
      { en: "how long before a missing person is declared dead", es: "cuánto tiempo antes de declarar muerta a una persona desaparecida" },
      { en: "can ground penetrating radar see through clay", es: "el radar de penetración terrestre puede ver a través de la arcilla" } ],
    activity: { clip: "ev_phone_wifi" }
  },

  /* ---------- accusation ---------- */
  accuse: {
    labels: {
      weapon: { en: "How she was killed", es: "Cómo la mataron" },
      entry: { en: "Where she was hidden", es: "Dónde la escondieron" } },
    suspects: [
      { id: "callum", name: "Callum Rees" }, { id: "dale", name: "Dale Haskins" },
      { id: "tamsin", name: "Tamsin Doyle" }, { id: "nell", name: "Nell Garside" },
      { id: "none", name: { en: "Nobody. She is in Peru", es: "Nadie. Está en Perú" } } ],
    guilty: ["callum"],
    motives: [
      { id: "money", ok: true, label: { en: "She was throwing him out, and 'alive' on paper she was worth a fortune to him", es: "Lo estaba echando, y \"viva\" en el papel ella valía una fortuna para él" } },
      { id: "inherit", label: { en: "To inherit the farm under her will", es: "Para heredar la granja según su testamento" } },
      { id: "ditch", label: { en: "A boundary quarrel over the east ditch", es: "Una disputa de linderos por la zanja este" } },
      { id: "jealous", label: { en: "Jealousy over another man", es: "Celos por otro hombre" } } ],
    weapon: "ev_revolver",
    entry: ["ev_dig", "ev_digger_hire"]
  },

  /* ---------- debrief ---------- */
  debrief: {
    happened: { en: "Rosalind Ashcombe bought Clayhithe Farm with Callum Rees and within weeks saw him clearly: the affair, the company papers, the plans for her money. She made a will in her sister's favour and told him to leave. On 17 May he sent the housekeeper home, walked Rosalind out to the moat, and shot her once in the back of the head. That night he booked a digger; by the next evening the east ditch was filled in over her. For four years he kept her alive on paper: messages from her phone on the farm wifi, letters posted in Brayford with a signature he practised from one model. He bought horses, cars and holidays with her money and moved a girlfriend into her house. It took a bank's software to notice what her sister had felt all along.", es: "Rosalind Ashcombe compró la granja Clayhithe con Callum Rees y en pocas semanas lo vio con claridad: la aventura, los papeles de la empresa, los planes para su dinero. Hizo un testamento a favor de su hermana y le dijo que se fuera. El 17 de mayo él mandó a casa al ama de llaves, llevó a Rosalind hasta el foso y le disparó una vez en la nuca. Esa noche reservó una excavadora; para la tarde siguiente la zanja este estaba rellena sobre ella. Durante cuatro años la mantuvo viva en el papel: mensajes desde su teléfono con el wifi de la granja, cartas enviadas desde Brayford con una firma que practicó a partir de un solo modelo. Compró caballos, autos y viajes con su dinero y llevó a una novia a vivir en su casa. Hizo falta el programa de un banco para notar lo que su hermana sintió desde el principio." },
    real: { en: "Inspired by the 'Moat Farm' murder in Essex, England. In 1899 a wealthy woman in her fifties bought a remote moated farmhouse with a younger man, a former soldier, and vanished within weeks; he said she had gone away on a trip. He stayed on the farm for about four years, had affairs with women who worked there, and lived on her money by forging her signature on cheques. In 1903 her bank questioned the signatures, and police searched the farm. They drained the moat and then dug out a filled-in drainage ditch, where they found her body; she had been shot in the head. She was identified partly by her clothing and by her boots, which her bootmaker recognised as his own work. He was convicted of her murder and hanged in 1903.", es: "Inspirado en el asesinato de 'Moat Farm' en Essex, Inglaterra. En 1899 una mujer adinerada de cincuenta y tantos años compró una granja aislada rodeada por un foso con un hombre más joven, un exsoldado, y desapareció a las pocas semanas; él dijo que se había ido de viaje. Se quedó en la granja unos cuatro años, tuvo amoríos con mujeres que trabajaban allí y vivió de su dinero falsificando su firma en cheques. En 1903 el banco cuestionó las firmas y la policía registró la granja. Drenaron el foso y luego excavaron una zanja de drenaje rellena, donde encontraron su cuerpo; le habían disparado en la cabeza. Fue identificada en parte por su ropa y por sus botas, que su zapatero reconoció como su propio trabajo. Él fue condenado por el asesinato y ahorcado en 1903." },
    fact: { en: "From the real case: the remote moated farmhouse, the wealthy older woman and the younger former soldier, her disappearance within weeks, the story of a trip, four years living on her money, the forged signatures, his affairs with women working on the farm, the bank questioning the signatures, the draining of the moat, the filled-in ditch, the gunshot to the head, and the boots identified by her bootmaker.\n\nInvented for the game: every name, the towns, the phone and its messages, the sister, the housekeeper's account, the neighbour and his hospital stay, the pharmacy record, the hired digger, Tamsin, and the revolver in the barn roof.", es: "Del caso real: la granja aislada con foso, la mujer mayor adinerada y el exsoldado más joven, su desaparición a las pocas semanas, la historia del viaje, los cuatro años viviendo de su dinero, las firmas falsificadas, sus amoríos con mujeres que trabajaban en la granja, el banco que cuestionó las firmas, el drenaje del foso, la zanja rellena, el disparo en la cabeza y las botas identificadas por su zapatero.\n\nInventado para el juego: todos los nombres, los pueblos, el teléfono y sus mensajes, la hermana, el relato del ama de llaves, el vecino y su estadía en el hospital, el registro de la farmacia, la excavadora alquilada, Tamsin y el revólver en el techo del granero." }
  }
});
