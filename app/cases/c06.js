/* Cold Files, case 06 "The Burning Car". All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c06", order: 6, media: "media/c06/", chapters: 3, gates: { 2: [1, 2], 3: [3, 4, 5] },
  length: { en: "40 min", es: "40 min" },
  title: { en: "The Burning Car", es: "El Auto en Llamas" },
  tagline: {
    en: "A car burns on a country lane on bonfire night, with someone inside. Everyone agrees whose car it is.",
    es: "Un auto arde en un camino rural la noche de las fogatas, con alguien adentro. Todos coinciden en de quién es el auto."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Fire", "Human remains (described, not shown)", "Infidelity", "Fraud"],
    es: ["Fuego", "Restos humanos (descritos, no mostrados)", "Infidelidad", "Fraude"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Detective. Pike Hollow Road, Brantwood County, two kilometres out of Netherby. A hatchback burned down to the shell last night while half the village watched fireworks in the next field. There was one person inside. The plate belongs to Dermot Vale, thirty eight, sales rep, and his wife has already identified a ring from the scene. So everybody in this station has written his name on the body. Do not write anything on that body until somebody proves it.",
    es: "Detective. Pike Hollow Road, condado de Brantwood, a dos kilómetros de Netherby. Anoche un hatchback se quemó hasta el chasis mientras medio pueblo veía los fuegos artificiales en el campo de al lado. Había una persona adentro. La placa pertenece a Dermot Vale, treinta y ocho años, vendedor, y su esposa ya identificó un anillo hallado en la escena. Así que todos en esta comisaría ya le pusieron su nombre al cuerpo. No le ponga nada a ese cuerpo hasta que alguien lo pruebe."
  },
  officer: {
    en: "Fire officer at the cordon: Detective. We knocked it down about half nine, too late to save anything. Seat of the fire is low and forward, engine bay rather than cabin, which is not where a cigarette starts. The vehicle examiner wants the fuel system lifted before anybody moves that shell.",
    es: "Oficial de bomberos en el cordón: Detective. Lo apagamos como a las nueve y media, demasiado tarde para salvar algo. El foco del incendio está bajo y adelante, en el compartimiento del motor y no en la cabina, que no es donde empieza un cigarrillo. El perito de vehículos quiere levantar el sistema de combustible antes de que alguien mueva ese chasis."
  },
  goodLine: { en: "Dermot Vale charged with murder. Case closed.", es: "Dermot Vale acusado de asesinato. Caso cerrado." },

  /* ---------- evidence ---------- */
  evidence: {
    ev_999: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Emergency call, 21:06", es: "Llamada de emergencia, 21:06" },
      text: { en: "CALLER: Brendan Oyelaran, Hollow Farm, Pike Hollow Road.\n\n\"There's a car well alight on the lane below my gate. No, nobody's near it, I can't get close. It's going up like the bonfire. ... There's no shouting. That's what's wrong with it. If somebody's walked away from that they'd be shouting.\"\n\nFire service on scene 21:19. Extinguished 21:34.\nFirst officer on scene 21:26: \"Vehicle burnt out. One deceased inside. Lane closed both ends.\"",
        es: "LLAMA: Brendan Oyelaran, Granja Hollow, Pike Hollow Road.\n\n\"Hay un auto ardiendo fuerte en el camino, debajo de mi portón. No, no hay nadie cerca, no me puedo acercar. Arde como la fogata. ... No se oyen gritos. Eso es lo raro. Si alguien se salió de ahí, estaría gritando.\"\n\nBomberos en la escena 21:19. Extinguido 21:34.\nPrimer agente en la escena 21:26: \"Vehículo calcinado. Una persona fallecida adentro. Camino cerrado en ambos extremos.\"" } },
    ev_car: { ch: 1, kind: "image", media: "cover.jpg", level: 1,
      name: { en: "The car shell", es: "El chasis del auto" },
      text: { en: "A five door hatchback burned to bare metal on the verge of a single track lane, nose into the hedge, all glass gone. The occupant was recovered and removed before these photographs were taken; no remains are shown. Scene notes record that the body was lying across the rear of the cabin rather than at the wheel, and that the driver's door was found unlatched.", es: "Un hatchback de cinco puertas quemado hasta el metal en la banquina de un camino de una sola vía, con el frente contra el seto y sin un solo vidrio. El ocupante fue retirado antes de tomar estas fotografías; no se muestran restos. Las notas de la escena registran que el cuerpo estaba tendido en la parte trasera de la cabina y no al volante, y que la puerta del conductor se halló sin trabar." },
      hidden: { en: "Two things in the scene notes do not fit a crash or a breakdown fire. There is no braking or skidding on the lane surface, and the fuel filler cap is on the ground 1.5 m behind the car, unscrewed, not blown off.", es: "Dos cosas de las notas de la escena no encajan con un choque ni con un incendio por avería. No hay frenada ni derrape en la superficie del camino, y la tapa del tanque está en el piso, a 1,5 m detrás del auto, desenroscada, no reventada." } },
    ev_plate: { ch: 1, kind: "doc", level: 0,
      name: { en: "Vehicle registration", es: "Registro del vehículo" },
      text: { en: "BRANTWOOD COUNTY VEHICLE REGISTRY\n\nPlate recovered from the rear of the shell, legible.\n\nRegistered keeper: Dermot J. Vale, 38\nAddress: 6 Saltmere Close, Netherby\nOccupation on file: sales representative, agricultural equipment\nVehicle: grey five door hatchback, 11 years old\nInsurance: third party only, lapsed 6 weeks ago\n\nNo report of theft. No report of breakdown. Keeper not answering his phone.",
        es: "REGISTRO DE VEHÍCULOS DEL CONDADO DE BRANTWOOD\n\nPlaca recuperada de la parte trasera del chasis, legible.\n\nTitular registrado: Dermot J. Vale, 38\nDomicilio: Saltmere Close 6, Netherby\nOcupación registrada: representante de ventas, maquinaria agrícola\nVehículo: hatchback gris de cinco puertas, 11 años\nSeguro: solo contra terceros, vencido hace 6 semanas\n\nSin denuncia de robo. Sin aviso de avería. El titular no contesta el teléfono." } },
    ev_nadia_id: { ch: 1, kind: "statement", level: 0,
      name: { en: "Identification of effects", es: "Reconocimiento de efectos" },
      text: { en: "Nadia Vale was shown items recovered from the lane, not from the body: a scorched signet ring found on the verge, a bunch of keys, and a melted plastic sample case of the kind her husband carried for work.\n\nNadia Vale: \"That's his ring. He never has it off. Those are his van keys and his sample case. That's Dermot.\"\n\nOfficer's note: identification is of objects only. No visual identification of the deceased has been possible or attempted.",
        es: "A Nadia Vale se le mostraron objetos recuperados del camino, no del cuerpo: un anillo de sello chamuscado hallado en la banquina, un manojo de llaves y un maletín de muestras de plástico derretido, del tipo que su esposo usaba para el trabajo.\n\nNadia Vale: \"Ese es su anillo. Nunca se lo quita. Esas son sus llaves y su maletín de muestras. Ese es Dermot.\"\n\nNota del agente: el reconocimiento es solo de objetos. No ha sido posible ni se ha intentado un reconocimiento visual del fallecido." } },
    ev_pm: { ch: 1, kind: "doc", level: 0,
      name: { en: "Post-mortem, preliminary", es: "Autopsia, preliminar" },
      text: { en: "BRANTWOOD COUNTY MORTUARY, preliminary findings\nDeceased: unidentified adult male, estimated 25 to 45\n\nThe remains are burned beyond any visual recognition. Findings are reported in summary only.\n\n1. Airway: no soot below the larynx. Carboxyhaemoglobin 4 per cent.\n   The deceased was not breathing during the fire.\n2. Blunt force injury to the back of the head, two impacts, inflicted before the fire.\n3. Dentition: extensive restorative work, unusual pattern, would be identifiable from records.\n4. No dental records on file for D. J. Vale. Reference sample taken from a toothbrush at 6 Saltmere Close.\n\nIdentification pending DNA comparison.",
        es: "MORGUE DEL CONDADO DE BRANTWOOD, hallazgos preliminares\nFallecido: varón adulto no identificado, entre 25 y 45 años aprox.\n\nLos restos están quemados más allá de todo reconocimiento visual. Los hallazgos se informan solo en resumen.\n\n1. Vía aérea: sin hollín por debajo de la laringe. Carboxihemoglobina 4 por ciento.\n   El fallecido no respiraba durante el incendio.\n2. Traumatismo contuso en la parte posterior de la cabeza, dos impactos, producidos antes del incendio.\n3. Dentadura: trabajo restaurativo extenso, patrón inusual, sería identificable con fichas dentales.\n4. No hay fichas dentales de D. J. Vale. Se tomó muestra de referencia de un cepillo de dientes en Saltmere Close 6.\n\nIdentificación pendiente de comparación de ADN." },
      lab: { secs: 60, result: { en: "LAB: the DNA profile from the remains does NOT match the reference sample from 6 Saltmere Close. The deceased is not Dermot Vale. The profile matches no person on any database, no missing person report in the region and no familial search result. The dead man has no name.", es: "LAB: el perfil de ADN de los restos NO coincide con la muestra de referencia de Saltmere Close 6. El fallecido no es Dermot Vale. El perfil no coincide con ninguna persona en ninguna base de datos, ni con denuncias de desaparición de la región, ni con búsquedas familiares. El muerto no tiene nombre." } } },
    ev_insurance: { ch: 1, kind: "doc", level: 0,
      name: { en: "Life policy", es: "Póliza de vida" },
      text: { en: "FENWELL MUTUAL\n\nLife assured: Dermot J. Vale\nBeneficiary: Nadia Vale, spouse\nSum assured: 400,000\nTaken out: 10 weeks before the fire\nMedical: self-declared, no examination\nPremiums: paid in cash at a branch counter, three months in advance\n\nApplication signed by: D. J. Vale\nSpouse's signature on the beneficiary nomination: present. Branch note, \"brought in by the applicant, spouse not attending.\"\n\nNo claim has been made.",
        es: "FENWELL MUTUAL\n\nAsegurado: Dermot J. Vale\nBeneficiaria: Nadia Vale, cónyuge\nSuma asegurada: 400,000\nContratada: 10 semanas antes del incendio\nExamen médico: autodeclaración, sin revisión\nPrimas: pagadas en efectivo en ventanilla, tres meses por adelantado\n\nSolicitud firmada por: D. J. Vale\nFirma del cónyuge en la designación de beneficiaria: presente. Nota de sucursal: \"la trajo el solicitante, el cónyuge no se presentó.\"\n\nNo se ha presentado ningún reclamo." } },
    ev_debts: { ch: 1, kind: "doc", level: 0,
      name: { en: "Debt file", es: "Expediente de deudas" },
      text: { en: "COUNTY COURT AND CREDIT SEARCH, D. J. VALE\n\nJudgments outstanding ................ 61,400\nDissolved company, Vale Agri Supply, struck off 14 months ago with unpaid trade creditors.\nAttachment of earnings order served 5 weeks ago on his employer.\nRepossession notice on the family home, 6 Saltmere Close, hearing in 3 weeks.\n\nLargest single creditor: H. Pike Plant Hire, 18,700, unsecured.\nFile note: \"Creditor Pike has attended the debtor's home twice. Civil matter, advice given to both parties.\"",
        es: "TRIBUNAL DE CONDADO Y BÚSQUEDA DE CRÉDITO, D. J. VALE\n\nSentencias pendientes ................ 61,400\nEmpresa disuelta, Vale Agri Supply, dada de baja hace 14 meses con proveedores impagos.\nOrden de embargo de salario notificada hace 5 semanas a su empleador.\nAviso de ejecución sobre la casa familiar, Saltmere Close 6, audiencia en 3 semanas.\n\nMayor acreedor individual: H. Pike Alquiler de Maquinaria, 18,700, sin garantía.\nNota del expediente: \"El acreedor Pike se presentó dos veces en el domicilio del deudor. Asunto civil, se asesoró a ambas partes.\"" } },
    ev_witness_teo: { ch: 2, kind: "statement", level: 0,
      name: { en: "The two walkers", es: "Los dos caminantes" },
      text: { en: "Teo Brandt, 22, and Jules Mwangi, 21, walking home from the Netherby display along Pike Hollow Road.\n\nTeo Brandt: \"We came round the bend about nine and the car was burning, properly burning. And a man climbed up out of the ditch on our side, maybe forty metres back from it. Not running. He came up onto the lane, brushed his trousers off, looked at the fire and said, 'Looks like somebody's having a bonfire.' Then he walked off towards the main road.\"\n\n\"No coat, on a night like that. He had a flat case under his arm. He was out of breath. And he smelled of petrol, you could smell it as he went past.\"\n\nJules Mwangi's account agrees on the time, the ditch, the sentence about the bonfire and the case. He adds that the man \"did not once look back at the car\".",
        es: "Teo Brandt, 22, y Jules Mwangi, 21, volviendo a pie del espectáculo de Netherby por Pike Hollow Road.\n\nTeo Brandt: \"Doblamos la curva como a las nueve y el auto estaba ardiendo, ardiendo en serio. Y un hombre salió trepando de la zanja de nuestro lado, como a cuarenta metros más atrás. Sin correr. Subió al camino, se sacudió el pantalón, miró el fuego y dijo: 'Parece que alguien está haciendo una fogata'. Después se fue caminando hacia la carretera.\"\n\n\"Sin abrigo, en una noche así. Llevaba un maletín plano bajo el brazo. Estaba agitado. Y olía a gasolina, se le sentía al pasar.\"\n\nEl relato de Jules Mwangi coincide en la hora, la zanja, la frase sobre la fogata y el maletín. Agrega que el hombre \"ni una sola vez miró hacia el auto\"." } },
    ev_ditch: { ch: 2, kind: "image", media: "ditch.jpg", level: 0,
      name: { en: "The roadside ditch", es: "La zanja del camino" },
      text: { en: "Forty one metres back from the car, on the opposite verge. A flattened hollow in the long grass the length of a lying man, two heel scrapes up the bank, and the nettles crushed in a line towards the lane. Dry, sheltered, and completely out of sight of the road.", es: "A cuarenta y un metros del auto, en la banquina opuesta. Un hueco aplastado en el pasto alto, del largo de un hombre acostado, dos marcas de talón subiendo el terraplén y las ortigas aplastadas en línea hacia el camino. Seco, resguardado y totalmente fuera de la vista del camino." },
      hidden: { en: "In the bottom of the hollow, under the flattened grass: a disposable lighter, and a screw-top jerry can cap with fresh petrol residue on the thread. Whoever lay here lay down before the fire, not after it.", es: "En el fondo del hueco, bajo el pasto aplastado: un encendedor descartable y la tapa a rosca de un bidón con residuo fresco de gasolina en la rosca. Quien se acostó aquí lo hizo antes del incendio, no después." } },
    ev_cctv: { ch: 2, kind: "image", media: "cctv.jpg", level: 0,
      name: { en: "Coach station camera, 23:40", es: "Cámara de la terminal, 23:40" },
      text: { en: "Brantwood coach station, 25 km from Pike Hollow Road. A man in a jumper and no coat, carrying a flat sample case, at the overnight ticket window at 23:40. Height and build match the walkers' description. He pays cash for a single to Carrow Bay and sits with the case on his knees until the 00:15 departure.", es: "Terminal de ómnibus de Brantwood, a 25 km de Pike Hollow Road. Un hombre con suéter y sin abrigo, con un maletín plano, en la ventanilla nocturna a las 23:40. Estatura y complexión coinciden con la descripción de los caminantes. Paga en efectivo un pasaje sencillo a Carrow Bay y se sienta con el maletín sobre las rodillas hasta la salida de las 00:15." } },
    ev_alive: { ch: 2, kind: "statement", level: 0,
      name: { en: "Dermot Vale, found alive", es: "Dermot Vale, hallado con vida" },
      text: { en: "CARROW BAY POLICE, arrest and first account\n\nDermot J. Vale was detained at a guest house in Carrow Bay, 90 km from the fire, three days after it. He was registered under the name K. Harland and paid in cash. He had 2,100 in notes and no identification of his own.\n\nFirst account, before caution was completed: \"I know what it looks like. I picked up a hitchhiker on the Netherby road. I pulled over and walked up the lane to be sick, I'd been drinking, and I looked back and the car was on fire. The man must have been smoking near the petrol. I panicked. I have debts and I thought nobody would believe me. So I let it be me.\"\n\nHe will not give the hitchhiker's name, where he picked him up, or any description beyond \"a man, about my size\".",
        es: "POLICÍA DE CARROW BAY, detención y primera versión\n\nDermot J. Vale fue detenido en una casa de huéspedes de Carrow Bay, a 90 km del incendio, tres días después. Estaba registrado con el nombre K. Harland y pagaba en efectivo. Llevaba 2,100 en billetes y ninguna identificación propia.\n\nPrimera versión, antes de completar la lectura de derechos: \"Sé cómo se ve esto. Levanté a un autoestopista en el camino de Netherby. Me detuve y caminé por el camino para vomitar, había estado bebiendo, y cuando miré atrás el auto estaba en llamas. El hombre debió estar fumando cerca de la gasolina. Entré en pánico. Tengo deudas y pensé que nadie me iba a creer. Así que dejé que el muerto fuera yo.\"\n\nNo quiere dar el nombre del autoestopista, dónde lo levantó, ni ninguna descripción más allá de \"un hombre, más o menos de mi tamaño\"." } },
    ev_hollis_alibi: { ch: 2, kind: "doc", level: 0,
      name: { en: "Marshal roster and stream", es: "Planilla de marshals y transmisión" },
      text: { en: "NETHERBY BONFIRE COMMITTEE\n\nMarshal: H. Pike, high visibility vest number 7, cordon post B (the field gate on Pike Hollow Road).\nSigned on: 19:50. Signed off: 01:05.\n\nThe committee streamed the display live from a fixed camera on the stage scaffold. Vest 7 is in frame, at post B, continuously from 20:41 to 21:52, including the whole period of the fire. Two other marshals and the first aid team place him there.\n\nHe is also the man who ran down the lane with an extinguisher at 21:22 and was turned back by the heat.",
        es: "COMITÉ DE LA FOGATA DE NETHERBY\n\nMarshal: H. Pike, chaleco reflectante número 7, puesto de cordón B (el portón del campo sobre Pike Hollow Road).\nEntrada: 19:50. Salida: 01:05.\n\nEl comité transmitió el espectáculo en vivo desde una cámara fija en el andamio del escenario. El chaleco 7 aparece en cuadro, en el puesto B, de forma continua de 20:41 a 21:52, lo que cubre todo el período del incendio. Otros dos marshals y el equipo de primeros auxilios lo ubican ahí.\n\nTambién es el hombre que bajó corriendo por el camino con un extintor a las 21:22 y tuvo que retroceder por el calor." } },
    ev_flat: { ch: 2, kind: "doc", level: 0,
      name: { en: "The second address", es: "La segunda dirección" },
      text: { en: "ASHBURY CROSS, flat 2, 14 Lowther Walk\n\nTenancy in the name D. Vale, 19 months, rent paid weekly in cash.\nOccupied by: Shelby Cain, 29, and the tenant \"two or three nights a week\".\nUtility and delivery records in both names.\n\nFound in the flat: a greetings card in his hand, unsent, \"eleven months tomorrow. 11/04. Soon, I promise.\"\n\nA third address: standing cash withdrawals of 300 a week in Carrow Bay for the last two years, and a statement from Marguerite Doyle, 41, of Carrow Bay, who says the same man has lived with her since the spring and told her he worked away on the rigs.\n\nNone of the three women knew of the other two.",
        es: "ASHBURY CROSS, departamento 2, Lowther Walk 14\n\nContrato de alquiler a nombre de D. Vale, 19 meses, renta pagada semanalmente en efectivo.\nOcupantes: Shelby Cain, 29, y el inquilino \"dos o tres noches por semana\".\nServicios y entregas registrados a ambos nombres.\n\nHallado en el departamento: una tarjeta con su letra, sin enviar: \"mañana once meses. 11/04. Pronto, te lo prometo.\"\n\nUna tercera dirección: retiros fijos de 300 por semana en efectivo en Carrow Bay durante los últimos dos años, y la declaración de Marguerite Doyle, 41, de Carrow Bay, quien dice que el mismo hombre vive con ella desde la primavera y le dijo que trabajaba afuera en plataformas petroleras.\n\nNinguna de las tres mujeres sabía de las otras dos." } },
    ev_phone: { ch: 2, kind: "device", level: 0,
      name: { en: "Dermot Vale's phone", es: "Teléfono de Dermot Vale" },
      text: { en: "Taken from him at the guest house in Carrow Bay. Four digit code. You need a warrant to open it.", es: "Incautado en la casa de huéspedes de Carrow Bay. Código de cuatro dígitos. Necesita una orden judicial para abrirlo." } },
    ev_msgs_scrap: { ch: 2, kind: "clip", level: 0,
      name: { en: "Recovered thread, \"K\"", es: "Conversación recuperada, \"K\"" },
      text: { en: "Deleted 19 days before the fire, recovered from the handset.\n\nD: Need the full set in the name we said. Birth, licence, national insurance.\nK: Full set is 3,500. Half up front. It has to be a name with no paper on it.\nD: It will be clean. Nobody is looking for him.\nK: Nobody is looking for who?\nD: Forget it. 11th. Cash.\nK: After the 11th I'm gone. Don't message this number again.",
        es: "Borrada 19 días antes del incendio, recuperada del aparato.\n\nD: Necesito el juego completo con el nombre que dijimos. Nacimiento, licencia, seguro social.\nK: El juego completo son 3,500. La mitad por adelantado. Tiene que ser un nombre sin papeles encima.\nD: Va a estar limpio. Nadie lo está buscando.\nK: ¿Nadie está buscando a quién?\nD: Olvídalo. El 11. En efectivo.\nK: Después del 11 yo desaparezco. No vuelvas a escribir a este número." } },
    ev_call_hitch: { ch: 2, kind: "clip", level: 0,
      name: { en: "The unknown number", es: "El número desconocido" },
      text: { en: "Carrier lookup on the number that called him twice on the day of the fire, at 14:12 and 17:50.\n\nPay as you go handset, activated with cash at a motorway services nine days earlier. No subscriber details. Used for eleven calls in total, nine of them to Dermot Vale.\n\nThe handset's last location before it went dead for good: the lay-by at the top of Pike Hollow Road, 20:04 on the night of the fire.\n\nThe handset was never recovered. Dermot Vale says he does not know the number.",
        es: "Consulta a la operadora del número que lo llamó dos veces el día del incendio, a las 14:12 y a las 17:50.\n\nAparato de prepago, activado con efectivo en una estación de servicio de autopista nueve días antes. Sin datos de titular. Usado para once llamadas en total, nueve de ellas a Dermot Vale.\n\nÚltima ubicación del aparato antes de apagarse para siempre: el apartadero en lo alto de Pike Hollow Road, 20:04 la noche del incendio.\n\nEl aparato nunca fue recuperado. Dermot Vale dice que no conoce el número." } },
    ev_phone_activity: { ch: 2, kind: "clip", level: 0,
      name: { en: "Handset activity log", es: "Registro de actividad del aparato" },
      text: { en: "His own handset, the night of the fire.\n\n20:12  powered off, last mast: Pike Hollow Road\n       (no activity for three hours and nineteen minutes)\n23:31  powered on, mast: Brantwood town centre, 400 m from the coach station\n23:33  airplane mode on\n00:20  airplane mode off, mast: coach route south\n\nIn the previous 60 days the handset was never once powered off.",
        es: "Su propio aparato, la noche del incendio.\n\n20:12  apagado, última antena: Pike Hollow Road\n       (sin actividad durante tres horas y diecinueve minutos)\n23:31  encendido, antena: centro de Brantwood, a 400 m de la terminal\n23:33  modo avión activado\n00:20  modo avión desactivado, antena: ruta del ómnibus hacia el sur\n\nEn los 60 días anteriores el aparato no se apagó ni una sola vez." } },
    ev_plan: { ch: 3, kind: "doc", level: 0,
      name: { en: "The holdall", es: "El bolso" },
      text: { en: "SEIZED, storage locker 118, Ashbury Cross, rented in cash by \"K. Harland\"\n\nContents:\n  - a birth certificate and driving licence in the name Kenneth Harland, both genuine blanks, photograph is Dermot Vale\n  - 4,300 in used notes\n  - a one way ferry ticket, Carrow Bay to the continent, open date\n  - a printed page, \"declaring a missing person dead: seven years, or earlier where death is near certain\"\n  - a printed page, Fenwell Mutual claims timetable\n  - his real passport, his real licence, and his signet ring box, empty\n\nThe ring box is empty. The ring was on the verge at Pike Hollow Road.",
        es: "INCAUTADO, casillero 118, Ashbury Cross, alquilado en efectivo por \"K. Harland\"\n\nContenido:\n  - un certificado de nacimiento y una licencia de conducir a nombre de Kenneth Harland, ambos formularios auténticos en blanco, con la fotografía de Dermot Vale\n  - 4,300 en billetes usados\n  - un pasaje de ferry de ida, de Carrow Bay al continente, con fecha abierta\n  - una hoja impresa: \"declarar muerta a una persona desaparecida: siete años, o antes cuando la muerte es casi segura\"\n  - una hoja impresa con el calendario de reclamos de Fenwell Mutual\n  - su pasaporte real, su licencia real y el estuche de su anillo de sello, vacío\n\nEl estuche está vacío. El anillo estaba en la banquina de Pike Hollow Road." } },
    ev_fuelline: { ch: 3, kind: "image", media: "fuelline.jpg", level: 0,
      name: { en: "The fuel feed joint", es: "La unión de alimentación de combustible" },
      text: { en: "Lifted from the engine bay with the surrounding bracket intact. The union nut on the fuel feed pipe stands two and a half turns proud of its seat. The exposed thread is bright and clean where the rest of the assembly is scaled black, so it was backed off and the fire burned around it in that position. There are fresh spanner flats on two corners of the nut.", es: "Levantada del compartimiento del motor con el soporte circundante intacto. La tuerca de unión del tubo de alimentación está dos vueltas y media fuera de su asiento. La rosca expuesta está brillante y limpia mientras el resto del conjunto está negro y escamado, de modo que fue aflojada y el fuego ardió a su alrededor en esa posición. Hay marcas frescas de llave en dos caras de la tuerca." },
      lab: { secs: 40, result: { en: "LAB, vehicle examiner: this joint cannot loosen by vibration, heat or impact. The thread is undamaged and the nut was backed off by hand with a spanner. With the engine off the line still holds pressure from the tank, so a slackened joint drips fuel steadily onto the exhaust manifold and the sump. The seat of the fire is exactly there. This fire was started deliberately and it was meant to look like a fault.", es: "LAB, perito de vehículos: esta unión no se puede aflojar por vibración, calor ni impacto. La rosca está intacta y la tuerca fue aflojada a mano con una llave. Con el motor apagado la línea igual mantiene presión desde el tanque, así que una unión floja gotea combustible de forma constante sobre el múltiple de escape y el cárter. El foco del incendio está exactamente ahí. Este fuego fue provocado y se lo hizo parecer una falla." } } },
    ev_mallet: { ch: 3, kind: "image", media: "mallet.jpg", level: 0,
      name: { en: "Mallet in the hedge", es: "Mazo en el seto" },
      text: { en: "Twelve metres from the car, thrown into the base of the blackthorn hedge on the far side. A hardwood mallet of the kind used to drive fence posts, its head scorched along one face and the shaft unburned. It was thrown there, not dropped: it is a metre inside the hedge line.", es: "A doce metros del auto, arrojado a la base del seto de endrino del lado opuesto. Un mazo de madera dura del tipo usado para clavar postes de alambrado, con la cabeza chamuscada de una cara y el mango sin quemar. Fue lanzado ahí, no se cayó: está un metro dentro de la línea del seto." },
      lab: { secs: 35, result: { en: "LAB: blood and tissue in the grain of the unburned face. The DNA profile matches the unidentified man recovered from the car, and the two impact sites on the back of his head are consistent with this head. One partial fingerprint in the scorch on the shaft: Dermot Vale.", es: "LAB: sangre y tejido en la veta de la cara no quemada. El perfil de ADN coincide con el hombre no identificado recuperado del auto, y los dos puntos de impacto en la parte posterior de su cabeza son compatibles con esta cabeza. Una huella parcial en la zona chamuscada del mango: Dermot Vale." } } }
  },

  /* ---------- places to search ---------- */
  locations: [
    { id: "lane", ch: 1, img: "cover.jpg", level: 1, name: { en: "Pike Hollow Road, the scene", es: "Pike Hollow Road, la escena" },
      note: { en: "Single track, high hedges, the bonfire field one gate away. The deceased was removed before first light.", es: "Una sola vía, setos altos, el campo de la fogata a un portón de distancia. El fallecido fue retirado antes del amanecer." },
      actions: [
        { label: { en: "Photograph the shell", es: "Fotografiar el chasis" }, gives: ["ev_car"] },
        { label: { en: "Recover and run the plate", es: "Recuperar y consultar la placa" }, gives: ["ev_plate"] } ] },
    { id: "mortuary", ch: 1, name: { en: "Brantwood County mortuary", es: "Morgue del condado de Brantwood" },
      actions: [ { label: { en: "Collect the preliminary findings", es: "Retirar los hallazgos preliminares" }, gives: ["ev_pm"] } ] },
    { id: "netherby", ch: 1, name: { en: "6 Saltmere Close, Netherby", es: "Saltmere Close 6, Netherby" },
      actions: [
        { label: { en: "Have the effects identified", es: "Hacer reconocer los efectos" }, gives: ["ev_nadia_id"] },
        { label: { en: "Go through his paperwork", es: "Revisar sus papeles" }, gives: ["ev_debts"] } ] },
    { id: "insurer", ch: 1, name: { en: "Fenwell Mutual (records request)", es: "Fenwell Mutual (solicitud de registros)" },
      actions: [ { label: { en: "Ask for any policy on Dermot Vale", es: "Pedir cualquier póliza sobre Dermot Vale" }, gives: ["ev_insurance"] } ] },
    { id: "verge", ch: 2, img: "ditch.jpg", name: { en: "The verge and the ditch", es: "La banquina y la zanja" },
      actions: [
        { label: { en: "Find the two walkers", es: "Ubicar a los dos caminantes" }, gives: ["ev_witness_teo"], meet: "teo" },
        { label: { en: "Work the ditch they pointed to", es: "Trabajar la zanja que señalaron" }, gives: ["ev_ditch"], needs: ["ev_witness_teo"] } ] },
    { id: "coach", ch: 2, img: "cctv.jpg", hideImg: true, name: { en: "Brantwood coach station", es: "Terminal de Brantwood" },
      actions: [ { label: { en: "Pull the overnight camera", es: "Pedir la cámara nocturna" }, gives: ["ev_cctv"], needs: ["ev_witness_teo"] } ] },
    { id: "marshals", ch: 2, name: { en: "Netherby bonfire committee", es: "Comité de la fogata de Netherby" },
      actions: [ { label: { en: "Check the marshal roster and the stream", es: "Revisar la planilla y la transmisión" }, gives: ["ev_hollis_alibi"], meet: "hollis" } ] },
    { id: "ashbury", ch: 2, name: { en: "Ashbury Cross, 14 Lowther Walk", es: "Ashbury Cross, Lowther Walk 14" },
      actions: [ { label: { en: "Search the flat", es: "Registrar el departamento" }, gives: ["ev_flat"], meet: "shelby" } ] },
    { id: "evidence_room", ch: 2, name: { en: "Evidence room", es: "Sala de evidencias" },
      actions: [ { label: { en: "Sign out the seized phone", es: "Retirar el teléfono incautado" }, gives: ["ev_phone"] } ] },
    { id: "bay", ch: 3, name: { en: "Vehicle examination bay", es: "Taller de peritaje vehicular" },
      actions: [ { label: { en: "Lift the fuel system", es: "Levantar el sistema de combustible" }, gives: ["ev_fuelline"] } ] },
    { id: "hedge", ch: 3, name: { en: "Fingertip search, Pike Hollow Road", es: "Rastrillaje, Pike Hollow Road" },
      needsLab: "ev_fuelline",
      lockedNote: { en: "Thirty officers for a hedge line is a lot to ask on a maybe. Get the examiner's finding first.", es: "Treinta agentes para un seto es mucho pedir por un quizá. Consiga primero el dictamen del perito." },
      actions: [ { label: { en: "Search the hedge line", es: "Registrar la línea del seto" }, gives: ["ev_mallet"] } ] },
    { id: "locker", ch: 3, name: { en: "Storage locker 118, Ashbury Cross", es: "Casillero 118, Ashbury Cross" },
      actions: [ { label: { en: "Open the locker", es: "Abrir el casillero" }, gives: ["ev_plan"], needs: ["ev_flat"] } ] }
  ],

  /* ---------- people ---------- */
  people: {
    dermot: { ch: 2, img: "dermot.jpg", loops: { calm: "dermot_calm.mp4", nervous: "dermot_nervous.mp4" }, voice: "buttery", name: "Dermot Vale", age: 38,
      role: { en: "The car's owner, sales representative", es: "Dueño del auto, representante de ventas" },
      persona: "Dermot Vale, 38, a travelling sales rep who has talked his way out of everything for twenty years. Warm, quick, likeable; he uses the detective's rank a lot, makes small jokes at the wrong moments, and answers a question with a story. Under pressure the warmth drops away and he gets flat and hard. You are guilty: you lured a stranger into your car, struck him, slackened the fuel union and burned the car with him in it so that the dead man would be you. You will never volunteer any of that.",
      story: "You picked up a hitchhiker on the Netherby road on bonfire night. You had been drinking, you pulled over on Pike Hollow Road and walked up the lane to be sick. You looked back and the car was alight; the man must have been smoking near a petrol can you carried for the mower. You panicked, because of your debts and because you thought no one would believe you, and you let the world think the dead man was you. You cannot describe the hitchhiker beyond 'a man, about my size'.",
      deny: "Deny or deflect: that you ever touched the fuel system, that you have ever owned or thrown a mallet, that you arranged papers in another name, that you knew the number that called you twice that day, that there is more than one household, that the life policy was anything but ordinary.",
      composure: 90,
      secrets: [
        { id: "s_dermot_money", on: ["ev_insurance", "ev_debts"],
          brief: "You admit the scale of the debts, the attachment of earnings and the repossession hearing, and that you took the life policy out yourself ten weeks ago and paid the premiums in cash at a counter. You call it looking after your family.",
          line: { en: "Sixty one thousand, yes. They were taking it out of my wages and they were taking the house in three weeks. So I put a policy on my own life, in cash, like a man is supposed to. That is called responsibility, detective.", es: "Sesenta y un mil, sí. Me lo estaban descontando del sueldo y en tres semanas se llevaban la casa. Así que puse una póliza sobre mi propia vida, en efectivo, como se supone que hace un hombre. A eso se le llama responsabilidad, detective." } },
        { id: "s_dermot_women", on: ["ev_flat"],
          brief: "You admit the flat in Ashbury Cross with Shelby Cain and the house in Carrow Bay with Marguerite Doyle, and that none of the three women knew about the others. You are embarrassed, not frightened, and you insist it has nothing to do with a fire.",
          line: { en: "All right. Shelby. And Rita in Carrow Bay. Nadia at home. I am not proud of it and I am not going to pretend. But a man with three women to keep is a man who needs to stay alive, not dead.", es: "Está bien. Shelby. Y Rita en Carrow Bay. Nadia en la casa. No estoy orgulloso y no lo voy a negar. Pero un hombre con tres mujeres que mantener es un hombre que necesita estar vivo, no muerto." } },
        { id: "s_dermot_plan", needs: ["s_dermot_money"], on: ["ev_plan", "ev_msgs_scrap", "ev_phone_activity", "ev_cctv"], count: 2,
          brief: "You admit you had bought documents in the name Kenneth Harland, that the holdall and the ferry ticket were yours, and that you had been planning for weeks to walk away and be declared dead. You insist that walking away from debt is a fraud at worst, not a killing.",
          line: { en: "Yes. Harland. The papers, the ticket, the locker, all of it mine. I was going to walk away and let them say I was dead. That is fraud. Write it down, I will sign it. Fraud is not what you are trying to put on me.", es: "Sí. Harland. Los papeles, el pasaje, el casillero, todo mío. Me iba a ir y dejar que dijeran que estaba muerto. Eso es fraude. Anótelo, lo firmo. El fraude no es lo que me está queriendo colgar." } },
        { id: "s_dermot_end", needs: ["s_dermot_plan"], on: ["ev_fuelline", "ev_mallet", "ev_ditch"], count: 2,
          brief: "Faced with the slackened fuel union, the mallet with the dead man's blood and your print, and the hollow in the ditch where someone lay down before the fire, the charm goes completely. You do not confess. You say the man came at you, that it was him or you, and you ask for a solicitor.",
          line: { en: "He came at me. In my own car, on a black lane, he came at me and I had something in my hand. You were not there. You were not... I am not saying another word without a solicitor.", es: "Se me vino encima. En mi propio auto, en un camino negro, se me vino encima y yo tenía algo en la mano. Usted no estaba ahí. Usted no... No digo una palabra más sin un abogado." } }
      ],
      quick: [
        { q: { en: "Why let everyone think you were dead?", es: "¿Por qué dejar que todos lo creyeran muerto?" }, a: { en: "Because I panicked, detective. A man burns in my car and I have sixty thousand of judgments against me. Who exactly was going to believe me that night?", es: "Porque entré en pánico, detective. Un hombre se quema en mi auto y yo tengo sesenta mil en sentencias en contra. ¿Quién me iba a creer esa noche?" } },
        { q: { en: "Describe the hitchhiker.", es: "Describa al autoestopista." }, a: { en: "A man. About my size. It was dark and I had a drink in me. I did not interview him, I gave him a lift.", es: "Un hombre. Más o menos de mi tamaño. Estaba oscuro y yo había tomado. No lo entrevisté, le di un aventón." } },
        { q: { en: "Two walkers saw a man climb out of the ditch.", es: "Dos caminantes vieron a un hombre salir de la zanja." }, a: { en: "Then they saw me being sick in a ditch, which is not a crime in this county last time I checked.", es: "Entonces me vieron vomitando en una zanja, que hasta donde sé no es delito en este condado." } },
        { q: { en: "Who registered at the guest house as K. Harland?", es: "¿Quién se registró en la casa de huéspedes como K. Harland?" }, a: { en: "I did. I was a dead man, detective. Dead men do not sign their own names in a visitors' book.", es: "Yo. Yo era un muerto, detective. Los muertos no firman su propio nombre en un libro de visitas." } }
      ] },
    nadia: { ch: 1, img: "nadia.jpg", loops: { calm: "nadia_calm.mp4", nervous: "nadia_nervous.mp4" }, voice: "glassy", name: "Nadia Vale", age: 36,
      role: { en: "Dermot's wife", es: "Esposa de Dermot" },
      persona: "Nadia Vale, 36, a school kitchen supervisor. Quiet, exact, holding herself together with routine; she answers in short true sentences and goes very still when something hurts. She has been a widow for three days and then stopped being one. She did not know about the policy, the flat or the other houses.",
      story: "Dermot left the house at about six on bonfire night and said he had a late call to make. You identified his ring, his keys and his sample case the next morning. You were told he was dead and then, three days later, that he was alive and under arrest in Carrow Bay. You knew the business had failed and that men came to the door, but not how much was owed.",
      deny: "Deny or deflect at first: that you knew about any life policy, that you ever signed anything for an insurer, that you suspected another woman. You will not speculate about your husband in front of the police.",
      composure: 70,
      secrets: [
        { id: "s_nadia_policy", on: ["ev_insurance"],
          brief: "You state flatly that you never signed the beneficiary nomination and never heard of the policy. You remember him taking an envelope to the bank in cash and telling you it was for the van.",
          line: { en: "That is not my signature. I have never been in that branch in my life. He took cash in an envelope and told me it was the van. ... Four hundred thousand. On himself.", es: "Esa no es mi firma. Nunca en mi vida entré a esa sucursal. Él llevó efectivo en un sobre y me dijo que era por la camioneta. ... Cuatrocientos mil. Sobre sí mismo." } },
        { id: "s_nadia_other", needs: ["s_nadia_policy"], on: ["ev_flat"],
          brief: "You admit you found a weekly rent receipt in his coat eight months ago for an address you did not know, put it back, and said nothing, because asking would have ended everything.",
          line: { en: "Eight months ago there was a rent receipt in his coat for an address in Ashbury Cross. I read it, I put it back in the pocket, and I never said one word. Because if I asked, it was over, and then what.", es: "Hace ocho meses había un recibo de alquiler en su abrigo, de una dirección en Ashbury Cross. Lo leí, lo volví a guardar en el bolsillo y nunca dije una palabra. Porque si preguntaba, se acababa todo, ¿y después qué." } }
      ],
      quick: [
        { q: { en: "What did he say when he left that evening?", es: "¿Qué dijo cuando salió esa noche?" }, a: { en: "That he had a late call and not to wait up. He took the sample case. He always took the sample case.", es: "Que tenía una visita tarde y que no lo esperara. Se llevó el maletín de muestras. Siempre se llevaba el maletín." } },
        { q: { en: "How certain were you about the ring?", es: "¿Qué tan segura estaba del anillo?" }, a: { en: "It was his ring. I bought it. They showed it to me on a tray and I said yes, and that was all anybody asked me.", es: "Era su anillo. Yo lo compré. Me lo mostraron en una bandeja y dije que sí, y eso fue todo lo que alguien me preguntó." } },
        { q: { en: "Did you know how much he owed?", es: "¿Sabía cuánto debía?" }, a: { en: "I knew men came to the door and I knew not to open it. I did not know they were taking the house.", es: "Sabía que venían hombres a la puerta y sabía que no había que abrir. No sabía que nos quitaban la casa." } }
      ] },
    shelby: { ch: 2, hidden: true, img: "shelby.jpg", loops: { calm: "shelby_calm.mp4", nervous: "shelby_nervous.mp4" }, voice: "airy", name: "Shelby Cain", age: 29,
      role: { en: "Partner, Ashbury Cross", es: "Pareja, Ashbury Cross" },
      persona: "Shelby Cain, 29, a veterinary nurse. Bright, fast, trusting, and very badly hurt; she talks over the question and then stops dead when the answer arrives. She thought she was going abroad with him next month. She knew nothing about any fire and nothing about a wife.",
      story: "You have lived at the flat in Ashbury Cross for nineteen months. 'Dermot Vale' stayed two or three nights a week and said the rest of his time was on the road for work. He told you he was single, that his money was tied up in a dissolved company, and that in the new year the two of you were leaving the country for good. He said he had 'sorted all of it'.",
      deny: "You are not hiding anything and you will answer everything, but you will not accept that he is married until you are shown it in writing.",
      composure: 55,
      secrets: [
        { id: "s_shelby_leaving", on: ["ev_flat", "ev_plan"],
          brief: "You admit he told you the two of you were leaving the country, that he had 'sorted the money', and that he asked you three weeks ago whether you would mind living under a different surname abroad. You are devastated to learn there were two other households.",
          line: { en: "We were leaving in the new year. He had it all sorted, he said. Three weeks ago he asked me, in the kitchen, would I mind using a different surname out there. I laughed. I thought it was tax. Three weeks ago.", es: "Nos íbamos en el año nuevo. Decía que lo tenía todo arreglado. Hace tres semanas me preguntó, en la cocina, si me molestaría usar otro apellido allá. Me reí. Pensé que era por impuestos. Hace tres semanas." } }
      ],
      quick: [
        { q: { en: "Where was he on bonfire night?", es: "¿Dónde estuvo la noche de la fogata?" }, a: { en: "Working. He said a late call in the county and he would be back Thursday. He always said Thursday.", es: "Trabajando. Dijo que tenía una visita tarde en el condado y que volvía el jueves. Siempre decía el jueves." } },
        { q: { en: "Did he ever mention money trouble?", es: "¿Alguna vez habló de problemas de dinero?" }, a: { en: "The opposite. He said there was money coming and we would not have to think about it again. I never asked from where.", es: "Al contrario. Decía que venía dinero y que no íbamos a tener que pensar más en eso. Nunca pregunté de dónde." } },
        { q: { en: "Do you know a woman called Nadia?", es: "¿Conoce a una mujer llamada Nadia?" }, a: { en: "No. Who is... no. You are going to have to show me that on paper, detective, because I will not take it from you spoken.", es: "No. ¿Quién es... no. Me va a tener que mostrar eso por escrito, detective, porque hablado no se lo acepto." } }
      ] },
    hollis: { ch: 2, hidden: true, img: "hollis.jpg", loops: { calm: "hollis_calm.mp4", nervous: "hollis_nervous.mp4" }, voice: "rounded", name: "Hollis Pike", age: 44,
      role: { en: "Plant hire owner, creditor", es: "Dueño de alquiler de maquinaria, acreedor" },
      persona: "Hollis Pike, 44, runs a plant hire yard. Big, loud, blunt and completely unbothered about how any of it sounds. He is owed 18,700 he will never see, he said something stupid in public about it, and he knows exactly how that looks. He is innocent and he is in no doubt that he can prove it.",
      story: "Dermot Vale owed you 18,700 for hire on a job that never got paid. You went to his house twice and shouted in his garden, and three weeks ago in the Netherby pub you told him in front of a room that he would be better off dead than owing you. On bonfire night you were marshalling the display, vest number 7, from ten to eight until gone one. You ran down the lane with an extinguisher when you saw the glow and the heat turned you back.",
      deny: "You have nothing to hide. You freely admit the row and the threat and you will put the committee roster and the livestream in front of anyone.",
      composure: 85,
      secrets: [
        { id: "s_hollis_threat", on: ["ev_debts", "ev_hollis_alibi"],
          brief: "You freely admit the two visits to his house and the sentence you said in the pub in front of twenty people, and you hand over the marshal roster and the livestream without being pushed.",
          line: { en: "I said he'd be better off dead than owing me, in the Netherby, in front of about twenty people. I meant it as an insult and it was a stupid thing to say. I was also stood at a gate in a yellow vest on a live stream while that car burned, so take your pick.", es: "Dije que estaría mejor muerto que debiéndome, en el Netherby, delante de unas veinte personas. Lo dije como insulto y fue una estupidez decirlo. También estaba parado en un portón con chaleco amarillo, en una transmisión en vivo, mientras ese auto ardía. Así que elija." } }
      ],
      quick: [
        { q: { en: "You threatened him in public.", es: "Usted lo amenazó en público." }, a: { en: "I insulted him in public. There's a difference, and about twenty witnesses to which one it was.", es: "Lo insulté en público. Hay una diferencia, y unos veinte testigos de cuál de las dos fue." } },
        { q: { en: "Where were you at nine?", es: "¿Dónde estaba a las nueve?" }, a: { en: "Post B, the field gate, vest seven, on the committee's own camera. Then running down that lane with an extinguisher like an idiot.", es: "Puesto B, el portón del campo, chaleco siete, en la cámara del propio comité. Y después bajando ese camino con un extintor como un tonto." } },
        { q: { en: "Will you see your money now?", es: "¿Va a ver su dinero ahora?" }, a: { en: "Not a penny, alive or dead. I'd rather he was in a cell than in that car, if you want the truth of it.", es: "Ni un centavo, vivo o muerto. Prefiero que esté en una celda y no en ese auto, si quiere la verdad." } }
      ] },
    teo: { ch: 2, hidden: true, img: "teo.jpg", loops: { calm: "teo_calm.mp4", nervous: "teo_nervous.mp4" }, voice: "airy", name: "Teo Brandt", age: 22,
      role: { en: "Witness on the lane", es: "Testigo en el camino" },
      persona: "Teo Brandt, 22, an apprentice electrician. Polite, careful, keen to get it right and anxious about getting it wrong; he corrects himself a lot and will not guess. He saw a man climb out of a ditch beside a burning car and say something about a bonfire.",
      story: "You and your friend Jules Mwangi walked home from the Netherby display along Pike Hollow Road at about nine. The car was already well alight. A man climbed out of the ditch about forty metres back from it, brushed himself off, said 'Looks like somebody's having a bonfire' and walked away towards the main road without looking back. He wore no coat, carried a flat case, was out of breath, and smelled of petrol.",
      deny: "You will not identify anyone from a photograph and you will not guess at a face. It was dark and you only saw him from the side.",
      composure: 90,
      secrets: [
        { id: "s_teo_detail", on: ["ev_ditch", "ev_cctv"],
          brief: "Shown the hollow in the ditch, you remember two more things and are sure of both: he came up from inside it, not along the lane, and when he said the line about the bonfire he was laughing, slightly, out of breath.",
          line: { en: "That's the spot. He came up out of there, not along the road. And... he was laughing when he said it. Not a big laugh. Out of breath, like he'd been running, and laughing. That's what I kept thinking about after.", es: "Ese es el lugar. Salió de ahí, no venía por el camino. Y... se estaba riendo cuando lo dijo. No una risa grande. Agitado, como si hubiera corrido, y riéndose. Eso es lo que me quedó dando vueltas después." } }
      ],
      quick: [
        { q: { en: "What exactly did he say?", es: "¿Qué dijo exactamente?" }, a: { en: "\"Looks like somebody's having a bonfire.\" Those words. I've said them over in my head about four hundred times since.", es: "\"Parece que alguien está haciendo una fogata.\" Esas palabras. Las he repetido en mi cabeza como cuatrocientas veces desde entonces." } },
        { q: { en: "Did he seem hurt or frightened?", es: "¿Parecía herido o asustado?" }, a: { en: "No. That's the thing. He brushed his trousers down. Who brushes their trousers down next to that?", es: "No. Eso es lo raro. Se sacudió el pantalón. ¿Quién se sacude el pantalón al lado de eso?" } },
        { q: { en: "Could you pick him out again?", es: "¿Podría reconocerlo otra vez?" }, a: { en: "No, and I'm not going to say I could. Side on, in the dark, in firelight. I can tell you his size and his voice, not his face.", es: "No, y no voy a decir que sí. De costado, a oscuras, con la luz del fuego. Le puedo decir su tamaño y su voz, no su cara." } }
      ] }
  },

  /* ---------- dispatch ---------- */
  dispatch: [
    { id: "d_start", when: { started: true }, delay: 45, from: "Sgt. Okafor",
      text: { en: "Before you go any further. Everything we have saying that is Dermot Vale in there is a plate, a ring and a widow who was shown a tray. That is a car being identified, detective, not a man. Get the mortuary to give you something that is actually his.", es: "Antes de seguir. Todo lo que tenemos para decir que ahí dentro está Dermot Vale es una placa, un anillo y una viuda a la que le mostraron una bandeja. Eso es identificar un auto, detective, no a un hombre. Pida a la morgue algo que de verdad sea de él." } },
    { id: "d_alive", when: { ch: 2 }, delay: 80, from: { en: "Carrow Bay Police", es: "Policía de Carrow Bay" }, gives: ["ev_alive"],
      text: { en: "Detective, sit down for this one. We have Dermot Vale. Alive. Guest house on the seafront, registered as K. Harland, cash, no ID on him and two thousand in his jacket. He has been here three days. He is already telling us about a hitchhiker. Your body is somebody else.", es: "Detective, siéntese para esto. Tenemos a Dermot Vale. Vivo. Casa de huéspedes en el malecón, registrado como K. Harland, en efectivo, sin identificación encima y con dos mil en la chaqueta. Lleva aquí tres días. Ya nos está hablando de un autoestopista. Su cadáver es otra persona." } },
    { id: "d_dna", when: { labDone: "ev_pm" }, delay: 3, from: { en: "Forensic lab", es: "Laboratorio forense" },
      text: { en: "Comparison is done. The remains are not Dermot Vale, and that is the easy half. The hard half is that the profile matches nothing and nobody. No database, no missing person, no family. Whoever is on that table, nobody has reported him gone.", es: "La comparación está lista. Los restos no son de Dermot Vale, y esa es la parte fácil. La difícil es que el perfil no coincide con nada ni con nadie. Ninguna base, ninguna denuncia de desaparición, ninguna familia. Quienquiera que esté en esa mesa, nadie lo ha reportado como ausente." } },
    { id: "d_examiner", when: { labDone: "ev_fuelline" }, delay: 3, from: { en: "Vehicle examiner", es: "Perito de vehículos" },
      text: { en: "That union did not shake loose, detective. Somebody put a spanner on it and backed it off two and a half turns, and the fire started exactly where the fuel landed. If he swung something at that man, it is still near that lane. Hedges hold things.", es: "Esa unión no se aflojó sola, detective. Alguien le puso una llave y la sacó dos vueltas y media, y el fuego empezó exactamente donde caía el combustible. Si le pegó a ese hombre con algo, todavía está cerca de ese camino. Los setos guardan cosas." } },
    { id: "d_da", when: { solved: 6 }, delay: 25, from: { en: "District Attorney's office", es: "Fiscalía" },
      text: { en: "Deliberate fire and a man who was unconscious before it. Now show me the plan, so a jury hears why a stranger had to be in that seat. Then I charge murder.", es: "Incendio provocado y un hombre inconsciente antes de que empezara. Ahora muéstreme el plan, para que un jurado entienda por qué tenía que haber un desconocido en ese asiento. Después presento cargos por asesinato." } }
  ],

  /* ---------- deductions ---------- */
  deductions: [
    { id: 1, ch: 1, q: { en: "On what is the dead man being called Dermot Vale?", es: "¿En qué se basan para llamar Dermot Vale al muerto?" },
      concl: { en: "On a legible plate and a scorched ring shown to his wife on a tray. The car has been identified. The man in it has not.", es: "En una placa legible y un anillo chamuscado que le mostraron a su esposa en una bandeja. Se identificó el auto. Al hombre que iba dentro, no." },
      needs: ["ev_plate", "ev_nadia_id"],
      hints: [
        { en: "Separate what was identified from what was assumed.", es: "Separe lo que se identificó de lo que se dio por supuesto." },
        { en: "Run the plate, then read exactly what Nadia Vale was shown and what she was asked.", es: "Consulte la placa y luego lea exactamente qué le mostraron a Nadia Vale y qué le preguntaron." },
        { en: "Attach the vehicle registration and the identification of effects.", es: "Adjunte el registro del vehículo y el reconocimiento de efectos." } ] },
    { id: 2, ch: 1, q: { en: "What does Dermot Vale's death pay for?", es: "¿Qué paga la muerte de Dermot Vale?" },
      concl: { en: "A policy of 400,000 taken out ten weeks ago in cash, and the end of 61,400 of judgments, an earnings order and a repossession hearing. His debts die with him.", es: "Una póliza de 400,000 contratada hace diez semanas en efectivo, y el fin de 61,400 en sentencias, un embargo de salario y una audiencia de ejecución. Sus deudas mueren con él." },
      needs: ["ev_insurance", "ev_debts"],
      hints: [
        { en: "Ten weeks is a very short time between a new policy and a fire.", es: "Diez semanas es muy poco tiempo entre una póliza nueva y un incendio." },
        { en: "Ask the insurer for any policy on him, then go through his paperwork at the house.", es: "Pida a la aseguradora cualquier póliza sobre él y luego revise sus papeles en la casa." },
        { en: "Attach the life policy and the debt file.", es: "Adjunte la póliza de vida y el expediente de deudas." } ] },
    { id: 3, ch: 2, q: { en: "Who was the man seen beside the burning car?", es: "¿Quién era el hombre visto junto al auto en llamas?" },
      concl: { en: "A man who climbed out of a ditch forty metres back, said it looked as if someone was having a bonfire, and walked off without looking back. At 23:40 a man of the same build bought a cash ticket to Carrow Bay, 25 km away.", es: "Un hombre que salió de una zanja cuarenta metros más atrás, dijo que parecía que alguien estaba haciendo una fogata y se fue caminando sin mirar atrás. A las 23:40 un hombre de la misma complexión compró en efectivo un pasaje a Carrow Bay, a 25 km." },
      needs: ["ev_witness_teo", "ev_cctv"],
      hints: [
        { en: "Two people walked past that fire. Find them.", es: "Dos personas pasaron junto a ese fuego. Ubíquelas." },
        { en: "Take the walkers' statement, then ask where a man with no coat and a flat case went that night.", es: "Tome la declaración de los caminantes y luego pregunte adónde fue esa noche un hombre sin abrigo y con un maletín plano." },
        { en: "Attach the two walkers and the coach station camera.", es: "Adjunte a los dos caminantes y la cámara de la terminal." } ] },
    { id: 4, ch: 2, q: { en: "Is the body in the car Dermot Vale?", es: "¿El cuerpo del auto es Dermot Vale?" },
      concl: { en: "No. There is no soot below his larynx, so he was not breathing during the fire, and his DNA does not match the reference from Saltmere Close. Dermot Vale was arrested alive in Carrow Bay. The dead man is a stranger.", es: "No. No hay hollín bajo la laringe, así que no respiraba durante el incendio, y su ADN no coincide con la referencia de Saltmere Close. Dermot Vale fue detenido con vida en Carrow Bay. El muerto es un desconocido." },
      needs: ["ev_pm", "ev_alive"],
      hints: [
        { en: "The mortuary and Carrow Bay are each holding half of this answer.", es: "La morgue y Carrow Bay tienen cada una la mitad de esta respuesta." },
        { en: "Collect the preliminary findings and send the reference sample to the lab, then read what came in from the coast.", es: "Retire los hallazgos preliminares y mande la muestra de referencia al laboratorio, y luego lea lo que llegó de la costa." },
        { en: "Attach the preliminary post-mortem and the Carrow Bay arrest.", es: "Adjunte la autopsia preliminar y la detención en Carrow Bay." } ] },
    { id: 5, ch: 2, q: { en: "Could Hollis Pike have done this?", es: "¿Pudo haber hecho esto Hollis Pike?" },
      concl: { en: "No. He threatened Dermot Vale in a crowded pub, but he was standing at the field gate in marshal's vest 7, on the committee's own livestream, from 20:41 to 21:52, and he was the man who ran at the fire with an extinguisher.", es: "No. Amenazó a Dermot Vale en un bar lleno, pero estuvo parado en el portón del campo con el chaleco de marshal número 7, en la transmisión en vivo del propio comité, de 20:41 a 21:52, y fue el hombre que corrió hacia el fuego con un extintor." },
      needs: ["ev_debts", "ev_hollis_alibi"],
      hints: [
        { en: "The loudest man in the debt file is not automatically the one in the lane.", es: "El hombre más ruidoso del expediente de deudas no es automáticamente el del camino." },
        { en: "Find the largest creditor in the paperwork, then check where he was all evening.", es: "Ubique al mayor acreedor en los papeles y luego verifique dónde estuvo toda la noche." },
        { en: "Attach the debt file and the marshal roster and stream.", es: "Adjunte el expediente de deudas y la planilla de marshals y la transmisión." } ] },
    { id: 6, ch: 3, q: { en: "Was the fire an accident?", es: "¿El incendio fue un accidente?" },
      concl: { en: "No. The fuel union was backed off two and a half turns with a spanner and the fire seated exactly where the fuel fell. A mallet thrown into the hedge carries the dead man's blood and Dermot Vale's print. The man was struck unconscious before the car was lit.", es: "No. La unión de combustible fue aflojada dos vueltas y media con una llave y el fuego se asentó exactamente donde caía el combustible. Un mazo arrojado al seto tiene sangre del muerto y una huella de Dermot Vale. Al hombre lo dejaron inconsciente antes de prender el auto." },
      needs: ["ev_fuelline", "ev_mallet"],
      hints: [
        { en: "A fire that starts in the engine bay with no crash has to start somewhere specific.", es: "Un incendio que empieza en el motor sin que haya choque tiene que empezar en un punto concreto." },
        { en: "Lift the fuel system and send it to the examiner, then search the hedge line he tells you to search.", es: "Levante el sistema de combustible y mándelo al perito, y luego registre la línea del seto que él le indique." },
        { en: "Attach the fuel feed joint and the mallet in the hedge.", es: "Adjunte la unión de alimentación de combustible y el mazo del seto." } ] },
    { id: 7, ch: 3, q: { en: "Did Dermot Vale plan to disappear?", es: "¿Dermot Vale planeaba desaparecer?" },
      concl: { en: "For weeks. Documents in the name Kenneth Harland bought from a dealer 19 days before, cash, an open ferry ticket, printouts on declaring a missing person dead, and his own ring taken out of its box and left on the verge. His phone was powered off for the three hours of the fire and had not been switched off once in sixty days.", es: "Durante semanas. Documentos a nombre de Kenneth Harland comprados a un proveedor 19 días antes, efectivo, un pasaje de ferry abierto, impresiones sobre cómo declarar muerta a una persona desaparecida, y su propio anillo sacado del estuche y dejado en la banquina. Su teléfono estuvo apagado las tres horas del incendio y no se había apagado ni una vez en sesenta días." },
      needs: ["ev_plan", "ev_phone_activity", "ev_msgs_scrap"],
      hints: [
        { en: "A man who means to be dead needs a name to be alive under, and a reason for his phone to say nothing.", es: "Un hombre que quiere estar muerto necesita un nombre con el que seguir vivo, y un motivo para que su teléfono no diga nada." },
        { en: "Search the flat for the second address, open the locker it leads to, and get a warrant for his handset. The code is written on the unsent card.", es: "Registre el departamento para hallar la segunda dirección, abra el casillero al que lleva y consiga una orden para su aparato. El código está escrito en la tarjeta sin enviar." },
        { en: "The code is 1104. Attach the holdall, the handset activity log and the recovered thread with \"K\".", es: "El código es 1104. Adjunte el bolso, el registro de actividad del aparato y la conversación recuperada con \"K\"." } ] }
  ],

  /* ---------- the seized phone ---------- */
  phone: {
    owner: "Dermot", code: "1104",
    warrantBody: { en: "Show the judge probable cause. Attach at least two findings that contradict Dermot Vale's account of that night.", es: "Muestre causa probable al juez. Adjunte al menos dos hallazgos que contradigan la versión de Dermot Vale sobre esa noche." },
    warrantNeeds: 2,
    warrantFrom: ["ev_pm", "ev_alive", "ev_witness_teo", "ev_cctv", "ev_ditch", "ev_insurance", "ev_debts", "ev_flat", "ev_car"],
    threads: [
      { name: "Nadia", lines: [
        { en: "Wed 17:58  Nadia: Are you back for the fireworks? The street is going.", es: "Mié 17:58  Nadia: ¿Vuelves para los fuegos? Toda la cuadra va." },
        { en: "Wed 18:03  Dermot: Late call. Don't wait up. Love you.", es: "Mié 18:03  Dermot: Visita tarde. No me esperes. Te quiero." } ] },
      { name: "Shelby", lines: [
        { en: "Tue 21:14  Shelby: Did you book the ferry yet??", es: "Mar 21:14  Shelby: ¿Ya reservaste el ferry??" },
        { en: "Tue 21:20  Dermot: All sorted. Don't tell anyone our business.", es: "Mar 21:20  Dermot: Todo arreglado. No le cuentes nuestros asuntos a nadie." },
        { en: "Wed 16:40  Shelby: Be careful on those lanes tonight x", es: "Mié 16:40  Shelby: Ten cuidado en esos caminos esta noche x" } ] },
      { name: "K", deleted: true, recoverSecs: 30, clip: "ev_msgs_scrap" }
    ],
    calls: {
      rows: [
        { en: "Unknown 0700 448 2219   2 calls, day of the fire, 14:12 and 17:50", es: "Desconocido 0700 448 2219   2 llamadas, el día del incendio, 14:12 y 17:50" },
        { en: "Shelby                  31 calls in 30 days", es: "Shelby                  31 llamadas en 30 días" },
        { en: "Nadia                   12 calls in 30 days", es: "Nadia                   12 llamadas en 30 días" },
        { en: "Rita C.B.               22 calls in 30 days", es: "Rita C.B.               22 llamadas en 30 días" } ],
      note: { en: "The unknown number appears nine times in sixty days and nowhere in his contacts. He says he does not know it.", es: "El número desconocido aparece nueve veces en sesenta días y en ninguna parte de sus contactos. Dice que no lo conoce." },
      clip: "ev_call_hitch", clipLabel: { en: "Trace the unknown number", es: "Rastrear el número desconocido" } },
    browser: [
      { en: "how long before a missing person is declared dead", es: "cuánto tarda en declararse muerta a una persona desaparecida" },
      { en: "life insurance payout after a fire how long", es: "cuánto tarda el pago de un seguro de vida tras un incendio" },
      { en: "does a body burn enough to not be identified", es: "se quema un cuerpo lo suficiente para no ser identificado" },
      { en: "petrol tank pressure engine off", es: "presión del tanque de gasolina con el motor apagado" },
      { en: "hostels no id needed carrow bay", es: "hostales sin identificación carrow bay" } ],
    activity: { clip: "ev_phone_activity" }
  },

  /* ---------- accusation ---------- */
  accuse: {
    labels: {
      who: { en: "Who killed the man in the car?", es: "¿Quién mató al hombre del auto?" },
      weapon: { en: "How the fire was started", es: "Cómo se inició el incendio" },
      entry: { en: "How he meant to vanish", es: "Cómo pensaba desaparecer" } },
    suspects: [
      { id: "dermot", name: "Dermot Vale" }, { id: "nadia", name: "Nadia Vale" },
      { id: "shelby", name: "Shelby Cain" }, { id: "hollis", name: "Hollis Pike" },
      { id: "hitch", name: { en: "Nobody. A hitchhiker caused the fire", es: "Nadie. Un autoestopista causó el incendio" } } ],
    guilty: ["dermot"],
    motives: [
      { id: "vanish", ok: true, label: { en: "To leave a body that would be called his, clear his debts and start again as another man", es: "Para dejar un cuerpo al que llamaran suyo, borrar sus deudas y empezar de nuevo como otro hombre" } },
      { id: "widow", label: { en: "Nadia Vale wanted the 400,000", es: "Nadia Vale quería los 400,000" } },
      { id: "creditor", label: { en: "A creditor collected a debt the hard way", es: "Un acreedor cobró una deuda por la fuerza" } },
      { id: "silence", label: { en: "To silence a man who had found out about the second household", es: "Para callar a un hombre que había descubierto la segunda casa" } },
      { id: "accident", label: { en: "An accident with a petrol can and a cigarette", es: "Un accidente con un bidón de gasolina y un cigarrillo" } } ],
    weapon: "ev_fuelline",
    entry: ["ev_plan", "ev_msgs_scrap"]
  },

  /* ---------- debrief ---------- */
  debrief: {
    happened: { en: "Dermot Vale owed 61,400 he could not pay, with his wages attached and the family home three weeks from repossession. Ten weeks before bonfire night he took out a 400,000 policy on his own life, paid in cash, and signed his wife's name on the nomination. Nineteen days before, he bought a full set of documents in the name Kenneth Harland from a dealer on a throwaway handset, and he put them in a locker with 4,300 and an open ferry ticket.\n\nHe needed a body that would be called his. The man who called him twice that afternoon from the throwaway handset was a stranger with no one to report him missing. Dermot Vale drove him onto Pike Hollow Road while the village watched fireworks a field away, struck him twice on the back of the head with a fencing mallet, backed the fuel union off two and a half turns with a spanner, unscrewed the filler cap, left his own ring on the verge and set the car alight. Then he lay down in a ditch forty metres back to let the flames take hold. He was still there when two young men came round the bend, and he climbed out, told them it looked as if somebody was having a bonfire, and walked twenty five kilometres' worth of lift and ticket to the coast.\n\nHollis Pike, who had told a pub that Vale would be better off dead, was at a field gate in a numbered vest on a livestream the whole time. Nadia Vale never signed the policy and never made a claim. Shelby Cain was waiting for a ferry in the new year.\n\nThe man in the car has never been identified. He is buried under a number.", es: "Dermot Vale debía 61,400 que no podía pagar, con el sueldo embargado y la casa familiar a tres semanas del remate. Diez semanas antes de la noche de la fogata contrató una póliza de 400,000 sobre su propia vida, pagada en efectivo, y falsificó la firma de su esposa en la designación de beneficiaria. Diecinueve días antes le compró a un proveedor, desde un celular descartable, un juego completo de documentos a nombre de Kenneth Harland, y los guardó en un casillero con 4,300 y un pasaje de ferry abierto.\n\nNecesitaba un cuerpo al que llamaran suyo. El hombre que lo llamó dos veces esa tarde desde el celular descartable era un desconocido sin nadie que lo reportara ausente. Dermot Vale lo llevó hasta Pike Hollow Road mientras el pueblo veía los fuegos a un campo de distancia, le dio dos golpes en la nuca con un mazo de alambrador, aflojó la unión de combustible dos vueltas y media con una llave, desenroscó la tapa del tanque, dejó su propio anillo en la banquina y prendió fuego al auto. Después se acostó en una zanja cuarenta metros más atrás para dejar que las llamas agarraran. Todavía estaba ahí cuando dos jóvenes doblaron la curva, y salió, les dijo que parecía que alguien estaba haciendo una fogata, y se fue hacia la costa con un aventón y un pasaje.\n\nHollis Pike, que le había dicho a un bar entero que Vale estaría mejor muerto, estuvo todo el tiempo en un portón, con un chaleco numerado y en una transmisión en vivo. Nadia Vale nunca firmó la póliza ni presentó reclamo alguno. Shelby Cain esperaba un ferry para el año nuevo.\n\nEl hombre del auto nunca fue identificado. Está enterrado bajo un número." },
    real: { en: "Inspired by a case from November 1930 near Northampton, England, on the night of the fifth. Two young men walking home along a country road saw a car blazing and a man climbing out of a roadside ditch nearby; he remarked that it looked as though someone was having a bonfire and walked away. A body burned beyond recognition was found in the car. The owner, a travelling salesman with heavy debts, several women in his life and more than one secret household, was at first presumed dead, then traced alive in another town. He claimed the dead man was a hitchhiker who had caused the fire while he was away from the car. Expert examination found that a joint in the fuel pipe had been deliberately loosened, and a mallet was recovered near the scene. He was convicted and hanged in 1931. The dead man was never identified; a later DNA study suggested a possible identity, but that remains uncertain and no name has ever been confirmed.", es: "Inspirado en un caso de noviembre de 1930 cerca de Northampton, Inglaterra, la noche del día cinco. Dos jóvenes que volvían a pie por un camino rural vieron un auto en llamas y a un hombre saliendo de una zanja al costado; comentó que parecía que alguien estaba haciendo una fogata y se marchó caminando. En el auto se halló un cuerpo quemado más allá de todo reconocimiento. El dueño, un vendedor viajante con deudas enormes, varias mujeres en su vida y más de una casa secreta, fue dado primero por muerto y luego localizado con vida en otra ciudad. Sostuvo que el muerto era un autoestopista que había provocado el incendio mientras él estaba lejos del auto. El peritaje determinó que una unión del tubo de combustible había sido aflojada deliberadamente, y se recuperó un mazo cerca de la escena. Fue condenado y ejecutado en 1931. El muerto nunca fue identificado; un estudio de ADN posterior sugirió una identidad posible, pero sigue siendo incierta y jamás se ha confirmado un nombre." },
    fact: { en: "From the real case: bonfire night, the country lane, the blazing car with a body inside, the two young men walking home, the man climbing out of the roadside ditch and his remark about a bonfire, the owner presumed dead and then found alive, the debts and the several households, the hitchhiker story, the deliberately loosened fuel pipe joint, the mallet, and a victim who was never identified.\n\nInvented for the game: every name, Netherby, Brantwood County, Ashbury Cross and Carrow Bay, the DNA comparison and the soot findings, the life policy and the forged nomination, the throwaway handset and the documents in another name, the committee livestream, the phone records, and the storage locker.", es: "Del caso real: la noche de las fogatas, el camino rural, el auto ardiendo con un cuerpo adentro, los dos jóvenes que volvían a pie, el hombre saliendo de la zanja y su comentario sobre una fogata, el dueño dado por muerto y luego hallado con vida, las deudas y las varias casas, la historia del autoestopista, la unión del tubo de combustible aflojada a propósito, el mazo, y una víctima que nunca fue identificada.\n\nInventado para el juego: todos los nombres, Netherby, el condado de Brantwood, Ashbury Cross y Carrow Bay, la comparación de ADN y los hallazgos de hollín, la póliza de vida y la firma falsificada, el celular descartable y los documentos con otro nombre, la transmisión del comité, los registros telefónicos y el casillero de depósito." }
  }
});
