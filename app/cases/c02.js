/* Cold Files, case 001 "The Quiet House". All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c02", order: 2, media: "media/", chapters: 3, gates: { 2: [1, 2], 3: [4] },
  length: { en: "60 min", es: "60 min" },
  title: { en: "The Quiet House", es: "La Casa en Silencio" },
  tagline: {
    en: "A man is dead in his bed. His wife says two burglars did it.",
    es: "Un hombre muerto en su cama. Su esposa dice que fueron dos ladrones."
  },
  cover: "exterior.jpg",
  vo: { en: ["graham_q0", "graham_q1", "graham_q2", "graham_s_graham_affair", "graham_s_graham_blame", "graham_s_graham_left", "helen_q0", "helen_q1", "helen_q2", "helen_s_helen_end", "helen_s_helen_knew", "helen_s_helen_visit", "ines_q0", "ines_q1", "ines_q2", "laura_q0", "laura_q1", "laura_q2", "laura_q3", "laura_s_laura_awake", "laura_s_laura_blame", "laura_s_laura_graham", "laura_s_laura_jewelry", "owen_q0", "owen_q1", "owen_s_owen_cover", "victor_q0", "victor_q1", "victor_q2"], es: [] },
  intro: "opening.mp4",
  officer: {
    en: "Officer at the door: Detective. Victim is Martin Hale, forty six, upstairs in the bedroom. His wife called at seven forty eight. She says two men broke in around one, knocked her out and tied her up. Drawers are dumped, jewelry is gone. But the back door was unlocked, and I can't find a single sign of a break in. She's in the kitchen. Nobody has touched the room.",
    es: "Agente en la puerta: Detective. La víctima es Martin Hale, cuarenta y seis años, arriba en el dormitorio. Su esposa llamó a las siete cuarenta y ocho. Dice que dos hombres entraron cerca de la una, la dejaron inconsciente y la ataron. Los cajones están volcados, las joyas no están. Pero la puerta trasera estaba sin seguro y no encuentro ni una señal de entrada forzada. Ella está en la cocina. Nadie ha tocado el cuarto."
  },
  advisory: {
    en: ["Violence", "Crime scene images", "Infidelity"],
    es: ["Violencia", "Imágenes de escena del crimen", "Infidelidad"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    audio: "briefing.mp3",
    en: "Morning, detective. Okafor. Fourteen Larch Lane, Harlow Bay. Martin Hale, forty six, found dead in his bed. The wife says two men broke in around one and knocked her out. Maybe. Walk the house before you talk to anybody. Doors, drawers, the rooms nobody mentions. The house always tells the truth. Call me if you get stuck.",
    es: "Buenos días, detective. Okafor. Larch Lane catorce, Harlow Bay. Martin Hale, cuarenta y seis años, hallado muerto en su cama. La esposa dice que dos hombres entraron cerca de la una y la dejaron inconsciente. Puede ser. Recorra la casa antes de hablar con nadie. Puertas, cajones, los cuartos que nadie menciona. La casa siempre dice la verdad. Llámeme si se atasca."
  },

  /* ---------- evidence ---------- */
  evidence: {
    ev_911: { ch: 1, start: true, kind: "audio", media: "call911.mp3", level: 0,
      name: { en: "Emergency call, 07:48", es: "Llamada de emergencia, 07:48" },
      text: { en: "Caller: Laura Hale. \"Someone broke into our house. Two men. They hit me, hours ago, I only just got my hands free. He's in the bedroom. He's not moving.\"", es: "Llama: Laura Hale. \"Alguien entró a nuestra casa. Dos hombres. Me golpearon hace horas, apenas logré soltarme las manos. Está en el dormitorio. No se mueve.\"" } },
    ev_stolen_list: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Stolen property list", es: "Lista de objetos robados" },
      text: { en: "Written by Laura Hale at 09:30.\n\n1. Gold wristwatch\n2. Engagement ring\n3. Sapphire ring\n4. Gold bracelet\n\nNothing else reported missing.", es: "Escrita por Laura Hale a las 09:30.\n\n1. Reloj de oro\n2. Anillo de compromiso\n3. Anillo de zafiro\n4. Pulsera de oro\n\nNo se reporta nada más." } },
    ev_paramedic: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Paramedic report", es: "Informe de paramédicos" },
      text: { en: "Patient: L. Hale, 38. Found seated, alert and oriented.\n\nHead: no wound, no swelling, no tenderness.\nPupils: equal and reactive.\nWrists: no ligature marks.\n\nNote: findings are not consistent with loss of consciousness for several hours after a blow to the head.", es: "Paciente: L. Hale, 38. Hallada sentada, alerta y orientada.\n\nCabeza: sin herida, sin hinchazón, sin dolor.\nPupilas: iguales y reactivas.\nMuñecas: sin marcas de ataduras.\n\nNota: los hallazgos no son compatibles con varias horas de inconsciencia tras un golpe en la cabeza." } },
    ev_scene_bedroom: { ch: 1, kind: "image", media: "bedroom.jpg", level: 2,
      name: { en: "Master bedroom", es: "Dormitorio principal" },
      text: { en: "Martin Hale lies in bed under a sheet. He was struck while asleep. Drawers are pulled out. No sign of a struggle.", es: "Martin Hale yace en la cama bajo una sábana. Fue golpeado mientras dormía. Los cajones están fuera. No hay señales de lucha." },
      alt: { en: "The victim is in bed, covered by a sheet, on the left side of the room. The dresser faces the bed with all its drawers removed. The window is closed and locked.", es: "La víctima está en la cama, cubierta por una sábana, al lado izquierdo del cuarto. La cómoda está frente a la cama con todos los cajones fuera. La ventana está cerrada con seguro." } },
    ev_backdoor: { ch: 1, kind: "image", media: "backdoor.jpg", level: 0,
      name: { en: "Back door lock", es: "Cerradura de la puerta trasera" },
      text: { en: "Found unlocked. No damage to the frame or the lock. The deadbolt is a thumb turn: it can only be opened from inside.", es: "Hallada sin seguro. Sin daños en el marco ni en la cerradura. El cerrojo es de perilla: solo se abre desde adentro." },
      hidden: { en: "The outside cylinder has no scratches at all. Nobody picked or forced this lock.", es: "El cilindro exterior no tiene ni un rasguño. Nadie forzó esta cerradura." } },
    ev_drawers: { ch: 1, kind: "image", media: "drawers.jpg", level: 0,
      name: { en: "Emptied drawers", es: "Cajones vaciados" },
      text: { en: "Drawers pulled out and stacked, clothes still folded.", es: "Cajones sacados y apilados, con la ropa todavía doblada." },
      hidden: { en: "Martin's wallet sits on top of the dresser with 340 in cash inside. A burglar walked past it.", es: "La billetera de Martin está sobre la cómoda con 340 en efectivo. Un ladrón pasó junto a ella sin tocarla." } },
    ev_bindings: { ch: 1, kind: "image", media: "cord.jpg", level: 0,
      name: { en: "Cord from Laura's wrists", es: "Cordón de las muñecas de Laura" },
      text: { en: "Curtain cord taken from the guest room. First officer's note: loose enough to slide a hand out.", es: "Cordón de cortina tomado del cuarto de huéspedes. Nota del primer agente: tan flojo que la mano salía sola." } },
    ev_hallway: { ch: 1, kind: "image", media: "hallway.jpg", level: 0,
      name: { en: "Hallway photos", es: "Fotos del pasillo" },
      text: { en: "Family photos. Nothing disturbed here, although Laura says the men were standing in this hallway.", es: "Fotos familiares. Nada fuera de lugar, aunque Laura dice que los hombres estaban en este pasillo." },
      hidden: { en: "A framed wedding invitation: \"Laura and Martin, September 14\".", es: "Una invitación de boda enmarcada: \"Laura y Martin, 14 de septiembre\"." } },
    ev_jewelry: { ch: 1, kind: "image", media: "jewelry.jpg", level: 0,
      name: { en: "Towel under the guest mattress", es: "Toalla bajo el colchón de huéspedes" },
      text: { en: "A rolled towel under the guest room mattress. Inside: a gold watch, two rings and a gold bracelet.", es: "Una toalla enrollada bajo el colchón del cuarto de huéspedes. Dentro: un reloj de oro, dos anillos y una pulsera de oro." } },
    ev_hitch_pin: { ch: 2, kind: "image", media: "hitchpin.jpg", level: 1,
      name: { en: "Steel hitch pin", es: "Pasador de enganche de acero" },
      text: { en: "In the basement toolbox, wiped and dusted with fireplace ash. The Hales do not own a trailer.", es: "En la caja de herramientas del sótano, limpiado y cubierto con ceniza de chimenea. Los Hale no tienen remolque." },
      lab: { secs: 45, result: { en: "LAB: blood in the thread matches Martin Hale. No prints. Residue of a price sticker from Dunmore Hardware, Port Ansel.", es: "LAB: la sangre en la rosca coincide con Martin Hale. Sin huellas. Restos de una etiqueta de precio de Dunmore Hardware, Port Ansel." } } },
    ev_policy: { ch: 2, kind: "doc", level: 0,
      name: { en: "Life insurance policy", es: "Póliza de seguro de vida" },
      text: { en: "NORTHGATE LIFE\n\nInsured: Martin Hale\nBeneficiary: Laura Hale\nSum: 600,000\nRider: sum doubles on death by violence or accident\nStart date: three months ago", es: "NORTHGATE LIFE\n\nAsegurado: Martin Hale\nBeneficiaria: Laura Hale\nSuma: 600,000\nCláusula: la suma se duplica por muerte violenta o accidental\nInicio: hace tres meses" } },
    ev_policy_audit: { ch: 2, kind: "doc", level: 0,
      name: { en: "E-signature audit log", es: "Registro de firma electrónica" },
      text: { en: "Signature captured on: tablet registered to L. Hale.\nConfirmation emails sent to: m.hale.private@postbox.example (created the same day).\nPremiums paid from: personal account of L. Hale.\n\nMartin Hale's known email address never received anything.", es: "Firma capturada en: tableta registrada a nombre de L. Hale.\nCorreos de confirmación enviados a: m.hale.private@postbox.example (creada ese mismo día).\nPrimas pagadas desde: cuenta personal de L. Hale.\n\nEl correo conocido de Martin Hale nunca recibió nada." },
      hidden: { en: "Small print at the bottom: \"In-person signature check waived. Rider approved by claims adjuster H. P.\"", es: "Letra pequeña al final: \"Verificación presencial de firma omitida. Cláusula aprobada por el ajustador H. P.\"" } },
    ev_calder: { ch: 2, kind: "statement", level: 0,
      name: { en: "Neighbor's statement", es: "Declaración de la vecina" },
      text: { en: "Ines Calder: \"A small white car left the back alley at 1:52. No lights. One person. I know the time because my clock shines it on the ceiling.\"", es: "Ines Calder: \"Un auto blanco pequeño salió del callejón a la 1:52. Sin luces. Una persona. Sé la hora porque mi reloj la proyecta en el techo.\"" } },
    ev_phone: { ch: 2, kind: "device", level: 0,
      name: { en: "Laura Hale's phone", es: "Teléfono de Laura Hale" },
      text: { en: "Seized at the scene. You need a warrant to open it.", es: "Incautado en la escena. Necesita una orden judicial para abrirlo." } },
    ev_contact_gwen: { ch: 2, kind: "clip", level: 0,
      name: { en: "Contact \"Gwen Salon\"", es: "Contacto \"Gwen Salon\"" },
      text: { en: "Carrier lookup: the number saved as \"Gwen Salon\" is registered to Graham Pike, Port Ansel. 41 calls in 30 days, six of them on Mondays, when the real salon is closed.", es: "Consulta a la operadora: el número guardado como \"Gwen Salon\" está a nombre de Graham Pike, Port Ansel. 41 llamadas en 30 días, seis en lunes, cuando el salón real está cerrado." } },
    ev_msgs_gwen: { ch: 2, kind: "clip", level: 0,
      name: { en: "Recovered messages", es: "Mensajes recuperados" },
      text: { en: "Thu 17:41 Gwen Salon: Got it. Heavier than I thought.\nFri 12:10 Laura: He signed nothing and knows nothing. Stop worrying.\nSat 18:20 Gwen Salon: Checked in. O is set for dinner.\nSun 00:55 Laura: asleep\nSun 00:56 Laura: back door", es: "Jue 17:41 Gwen Salon: Lo tengo. Pesa más de lo que pensaba.\nVie 12:10 Laura: No firmó nada y no sabe nada. Deja de preocuparte.\nSáb 18:20 Gwen Salon: Registrado. O está listo para la cena.\nDom 00:55 Laura: dormido\nDom 00:56 Laura: puerta trasera" } },
    ev_photo_hotel: { ch: 2, kind: "image", media: "selfie.jpg", level: 0,
      name: { en: "Hotel mirror photo", es: "Foto en espejo de hotel" },
      text: { en: "Taken five weeks ago in Port Ansel. A man's blazer and glasses are behind her.", es: "Tomada hace cinco semanas en Port Ansel. Detrás de ella hay un saco de hombre y unos lentes." } },
    ev_phone_awake: { ch: 2, kind: "clip", level: 0,
      name: { en: "Phone activity log", es: "Registro de actividad del teléfono" },
      text: { en: "The phone never left the house. It was unlocked 9 times between 00:50 and 02:05, while Laura says she was unconscious.", es: "El teléfono nunca salió de la casa. Se desbloqueó 9 veces entre las 00:50 y las 02:05, cuando Laura dice que estaba inconsciente." } },
    ev_voicemail: { ch: 2, kind: "audio", media: "voicemail.mp3", level: 0,
      name: { en: "Voicemail from \"Gwen Salon\"", es: "Buzón de voz de \"Gwen Salon\"" },
      text: { en: "A man's voice: \"Hey, it's me. I know I'm not supposed to leave messages. I just keep thinking about Saturday. Tell me again it's going to be fine. Call the salon when he's out. Delete this.\"", es: "Voz de hombre: \"Hola, soy yo. Sé que no debo dejar mensajes. No dejo de pensar en el sábado. Dime otra vez que todo va a salir bien. Llama al salón cuando él no esté. Borra esto.\"" } },
    ev_hotel_keycard: { ch: 3, kind: "doc", level: 0,
      name: { en: "Hotel key card log", es: "Registro de tarjeta del hotel" },
      text: { en: "CALLOWAY HOTEL, room 412, guest G. Pike\n\nSat 18:05  entry\nSat 21:10  entry\nSun 07:40  entry\n\nNo other activity. Do Not Disturb sign logged by housekeeping at 22:15.", es: "HOTEL CALLOWAY, habitación 412, huésped G. Pike\n\nSáb 18:05  entrada\nSáb 21:10  entrada\nDom 07:40  entrada\n\nSin más actividad. Cartel de No Molestar anotado por limpieza a las 22:15." } },
    ev_hotel_cctv: { ch: 3, kind: "video", media: "cctv.mp4", level: 0,
      name: { en: "Service stair camera, 21:14", es: "Cámara de escalera de servicio, 21:14" },
      text: { en: "A man in a cap and glasses leaves by the service door with a sports bag. Staff do not recognise him as an employee.", es: "Un hombre con gorra y lentes sale por la puerta de servicio con un bolso deportivo. El personal no lo reconoce como empleado." } },
    ev_brasa_receipt: { ch: 3, kind: "doc", level: 0,
      name: { en: "Brasa Grill receipt", es: "Recibo de Brasa Grill" },
      text: { en: "BRASA GRILL, Port Ansel\nSat 21:30   Table 6   Guests: 1\n\n1 ribeye\n2 lager\n\nPaid by card: O. TATE", es: "BRASA GRILL, Port Ansel\nSáb 21:30   Mesa 6   Comensales: 1\n\n1 ribeye\n2 cervezas\n\nPagado con tarjeta: O. TATE" } },
    ev_rental: { ch: 3, kind: "doc", level: 0,
      name: { en: "Car rental agreement", es: "Contrato de alquiler de auto" },
      text: { en: "Renter: Graham Pike\nVehicle: white compact hatchback\nOut: Friday 16:00    In: Sunday 11:20\nDistance added: 590 km\n\nPort Ansel to Harlow Bay and back is 560 km.", es: "Cliente: Graham Pike\nVehículo: compacto blanco\nSalida: viernes 16:00    Devolución: domingo 11:20\nDistancia: 590 km\n\nDe Port Ansel a Harlow Bay ida y vuelta son 560 km." },
      hidden: { en: "The booking was not paid with Graham's card. The cardholder line reads \"H. PIKE\".", es: "La reserva no se pagó con la tarjeta de Graham. En el titular dice \"H. PIKE\"." } },
    ev_toll: { ch: 3, kind: "image", media: "toll.jpg", level: 0,
      name: { en: "Toll camera, Sunday 05:15", es: "Cámara de peaje, domingo 05:15" },
      text: { en: "Northbound, 60 km south of Port Ansel. The plate matches Graham Pike's rental car.", es: "Rumbo norte, 60 km al sur de Port Ansel. La placa coincide con el auto alquilado por Graham Pike." } },
    ev_hardware: { ch: 3, kind: "doc", level: 0,
      name: { en: "Dunmore Hardware purchase", es: "Compra en Dunmore Hardware" },
      text: { en: "DUNMORE HARDWARE, Port Ansel\nThursday 17:20\n\n1 steel trailer hitch pin, 5/8 in\n\nLoyalty account: PIKE, GRAHAM", es: "DUNMORE HARDWARE, Port Ansel\nJueves 17:20\n\n1 pasador de enganche de acero, 5/8\"\n\nCuenta de cliente: PIKE, GRAHAM" } },
    ev_insurer_call: { ch: 2, kind: "statement", level: 0,
      name: { en: "Call to the insurer", es: "Llamada a la aseguradora" },
      text: { en: "Northgate Life call log: on Friday at 12:31 a woman phoned the claims line and asked how quickly a violent death claim is paid. The call came from the Hale house landline. Martin was at work.", es: "Registro de Northgate Life: el viernes a las 12:31 una mujer llamó a la línea de reclamos y preguntó qué tan rápido se paga un reclamo por muerte violenta. La llamada salió del teléfono fijo de la casa Hale. Martin estaba en el trabajo." } },
    ev_bag: { ch: 3, kind: "statement", level: 0,
      name: { en: "Sports bag from Owen's garage", es: "Bolso deportivo del garaje de Owen" },
      text: { en: "Port Ansel police opened the bag Graham Pike left in Owen Tate's garage on Sunday: a dark cap, leather gloves, a Calloway Hotel key card sleeve for room 412, and a towel with ash on it.", es: "La policía de Port Ansel abrió el bolso que Graham Pike dejó en el garaje de Owen Tate el domingo: una gorra oscura, guantes de cuero, una funda de tarjeta del Hotel Calloway de la habitación 412 y una toalla con ceniza." } },
    ev_garage: { ch: 4, kind: "image", media: "garage.jpg", level: 1,
      name: { en: "Owen Tate's garage", es: "Garaje de Owen Tate" },
      text: { en: "Owen Tate was found dead in his truck on Wednesday morning, engine running, garage closed. It looks like he took his own life. Laura Hale and Graham Pike have both been in custody since Monday.", es: "Owen Tate fue hallado muerto en su camioneta el miércoles en la mañana, con el motor encendido y el garaje cerrado. Parece que se quitó la vida. Laura Hale y Graham Pike están detenidos desde el lunes." },
      hidden: { en: "The side door is padlocked from the outside. A man alone inside could not have done that.", es: "La puerta lateral tiene un candado puesto por fuera. Un hombre solo adentro no pudo haber hecho eso." } },
    ev_owen_texts: { ch: 4, kind: "clip", level: 0,
      name: { en: "Owen's last messages", es: "Últimos mensajes de Owen" },
      text: { en: "Tue 19:02 Owen: They arrested him. I am not lying to cops for you two anymore.\nTue 19:05 Helen P: Do not do anything tonight. I will come by. We will fix this.\nTue 19:06 Owen: You booked the car. You paid me. I am telling them tomorrow.\nTue 21:40 Helen P: Outside.", es: "Mar 19:02 Owen: Lo arrestaron. No voy a seguir mintiéndole a la policía por ustedes dos.\nMar 19:05 Helen P: No hagas nada esta noche. Paso por ahí. Lo arreglamos.\nMar 19:06 Owen: Tú reservaste el auto. Tú me pagaste. Mañana se los digo.\nMar 21:40 Helen P: Afuera." } },
    ev_me_owen: { ch: 4, kind: "doc", level: 0,
      name: { en: "Medical examiner, preliminary", es: "Médico forense, preliminar" },
      text: { en: "Deceased: Owen Tate, 43.\nCause: carbon monoxide.\nTime: Tuesday, 22:00 to midnight.\n\nBlood: zolpidem, a prescription sleeping drug, at several times a normal dose. No prescription on record for the deceased.\n\nTwo beer bottles on the workbench. One has been wiped clean.", es: "Fallecido: Owen Tate, 43.\nCausa: monóxido de carbono.\nHora: martes, entre las 22:00 y la medianoche.\n\nSangre: zolpidem, un somnífero de receta, varias veces la dosis normal. El fallecido no tenía receta.\n\nDos botellas de cerveza en el banco de trabajo. Una fue limpiada." } },
    ev_helen_job: { ch: 4, kind: "doc", level: 0,
      name: { en: "Northgate Life staff record", es: "Registro de personal de Northgate Life" },
      text: { en: "Employee: Helen Pike\nRole: senior claims adjuster\nSpouse on file: Graham Pike\n\nAction log, three months ago: approved violent death rider on policy HALE, M. In-person signature check waived by H. Pike.\n\nHealth plan, current prescriptions: zolpidem 10 mg.", es: "Empleada: Helen Pike\nCargo: ajustadora senior de reclamos\nCónyuge registrado: Graham Pike\n\nRegistro de acciones, hace tres meses: aprobó la cláusula de muerte violenta en la póliza HALE, M. Verificación presencial de firma omitida por H. Pike.\n\nPlan de salud, recetas vigentes: zolpidem 10 mg." } },
    ev_second_driver: { ch: 4, kind: "doc", level: 0,
      name: { en: "Rental booking record", es: "Registro de la reserva del auto" },
      text: { en: "Booked online on Wednesday by: Helen Pike\nPaid with: card ending 4471, H. PIKE\nNote on booking: \"For my husband. Cash deposit, please do not send the receipt to his email.\"", es: "Reservado en línea el miércoles por: Helen Pike\nPagado con: tarjeta terminada en 4471, H. PIKE\nNota en la reserva: \"Para mi esposo. Depósito en efectivo, por favor no envíen el recibo a su correo.\"" } },
    ev_owen_admits: { ch: 3, kind: "statement", level: 0,
      name: { en: "Owen Tate's admission", es: "Confesión de Owen Tate" },
      text: { en: "Owen Tate: \"I ate alone. Then I went up to his room, messed up the bed and hung the sign. He said it was about a woman. I swear that is all I knew.\"", es: "Owen Tate: \"Cené solo. Luego subí a su habitación, desordené la cama y colgué el cartel. Dijo que era por una mujer. Juro que es todo lo que sabía.\"" } }
  },

  /* ---------- places to search ---------- */
  locations: [
    { id: "bedroom", ch: 1, img: "bedroom.jpg", level: 2, name: { en: "Master bedroom", es: "Dormitorio principal" },
      actions: [
        { label: { en: "Photograph the room", es: "Fotografiar el cuarto" }, gives: ["ev_scene_bedroom"] },
        { label: { en: "Check the dresser", es: "Revisar la cómoda" }, gives: ["ev_drawers"] },
        { label: { en: "Bag the cord", es: "Embolsar el cordón" }, gives: ["ev_bindings"] } ] },
    { id: "kitchen", ch: 1, img: "backdoor.jpg", name: { en: "Kitchen and back door", es: "Cocina y puerta trasera" },
      actions: [ { label: { en: "Examine the lock", es: "Examinar la cerradura" }, gives: ["ev_backdoor"] } ] },
    { id: "hall", ch: 1, img: "hallway.jpg", name: { en: "Hallway", es: "Pasillo" },
      actions: [ { label: { en: "Look at the wall", es: "Mirar la pared" }, gives: ["ev_hallway"] } ] },
    { id: "guest", ch: 1, img: "jewelry.jpg", hideImg: true, name: { en: "Guest room", es: "Cuarto de huéspedes" },
      note: { en: "Laura did not mention this room. The curtain cord is missing.", es: "Laura no mencionó este cuarto. Falta el cordón de la cortina." },
      actions: [
        { label: { en: "Check the wardrobe", es: "Revisar el armario" }, note: { en: "Spare bedding. Nothing else.", es: "Ropa de cama. Nada más." } },
        { label: { en: "Lift the mattress", es: "Levantar el colchón" }, gives: ["ev_jewelry"] } ] },
    { id: "basement", ch: 2, img: "hitchpin.jpg", hideImg: true, name: { en: "Basement", es: "Sótano" },
      actions: [ { label: { en: "Open the toolbox", es: "Abrir la caja de herramientas" }, gives: ["ev_hitch_pin"] } ] },
    { id: "street", ch: 2, img: "exterior.jpg", name: { en: "Larch Lane", es: "Larch Lane" },
      actions: [ { label: { en: "Knock on the neighbor's door", es: "Tocar la puerta de la vecina" }, gives: ["ev_calder"], meet: "ines" } ] },
    { id: "insurer", ch: 2, name: { en: "Northgate Life (records request)", es: "Northgate Life (solicitud de registros)" },
      actions: [
        { label: { en: "Request the policy", es: "Pedir la póliza" }, gives: ["ev_policy"] },
        { label: { en: "Ask how it was signed", es: "Preguntar cómo se firmó" }, gives: ["ev_policy_audit"], needs: ["ev_policy"] } ] },
    { id: "evidence_room", ch: 2, name: { en: "Evidence room", es: "Sala de evidencias" },
      actions: [ { label: { en: "Sign out Laura's phone", es: "Retirar el teléfono de Laura" }, gives: ["ev_phone"] } ] },
    { id: "hotel", ch: 3, name: { en: "Calloway Hotel, Port Ansel", es: "Hotel Calloway, Port Ansel" },
      actions: [
        { label: { en: "Pull the key card log", es: "Pedir el registro de tarjetas" }, gives: ["ev_hotel_keycard"] },
        { label: { en: "Review the service stair camera", es: "Revisar la cámara de servicio" }, gives: ["ev_hotel_cctv"] } ] },
    { id: "brasa", ch: 3, name: { en: "Brasa Grill", es: "Brasa Grill" },
      actions: [ { label: { en: "Ask for Saturday's receipts", es: "Pedir los recibos del sábado" }, gives: ["ev_brasa_receipt"] } ] },
    { id: "rental", ch: 3, name: { en: "Car rental desk and highway authority", es: "Alquiler de autos y autoridad vial" },
      actions: [
        { label: { en: "Get the rental agreement", es: "Obtener el contrato de alquiler" }, gives: ["ev_rental"] },
        { label: { en: "Search toll cameras for the plate", es: "Buscar la placa en cámaras de peaje" }, gives: ["ev_toll"], needs: ["ev_rental"] } ] },
    { id: "hardware", ch: 3, name: { en: "Dunmore Hardware", es: "Dunmore Hardware" },
      lockedNote: { en: "You have no reason to come here yet. The lab might give you one.", es: "Todavía no tiene motivo para venir. El laboratorio podría darle uno." },
      needsLab: "ev_hitch_pin",
      actions: [ { label: { en: "Search sales of hitch pins", es: "Buscar ventas de pasadores" }, gives: ["ev_hardware"] } ] },
    { id: "garage", ch: 4, img: "garage.jpg", level: 1, name: { en: "Owen Tate's garage, Port Ansel", es: "Garaje de Owen Tate, Port Ansel" },
      actions: [
        { label: { en: "Walk the garage", es: "Recorrer el garaje" }, gives: ["ev_garage"] },
        { label: { en: "Read his phone", es: "Leer su teléfono" }, gives: ["ev_owen_texts"] } ] },
    { id: "rental2", ch: 4, name: { en: "Car rental desk, second visit", es: "Alquiler de autos, segunda visita" },
      actions: [ { label: { en: "Ask who made the booking", es: "Preguntar quién hizo la reserva" }, gives: ["ev_second_driver"] } ] },
    { id: "northgate_hr", ch: 4, name: { en: "Northgate Life, staff records", es: "Northgate Life, registros de personal" },
      actions: [ { label: { en: "Ask who approved the Hale policy", es: "Preguntar quién aprobó la póliza Hale" }, gives: ["ev_helen_job"] } ] }
  ],

  /* ---------- people ---------- */
  people: {
    laura: { ch: 1, img: "laura.jpg", loops: { calm: "laura_calm.mp4", nervous: "laura_nervous.mp4" }, voice: "airy", name: "Laura Hale", age: 38,
      role: { en: "Victim's wife", es: "Esposa de la víctima" },
      persona: "Laura Hale, 38, part time office manager at a dental clinic, wife of the victim Martin Hale. Soft, controlled voice. You want to be seen as a victim. You speak in short careful sentences and get colder and faster when cornered. You are guilty: you planned your husband's death with your lover, but you will never volunteer that.",
      story: "You and Martin came home from a dinner party at 23:40 on Saturday. Around 01:00 you got up for water and saw two men in the hallway. One hit you. You woke at dawn tied up, freed your hands, found Martin dead and called for help at 07:48. Your jewelry was stolen.",
      deny: "Deny or deflect: that you were awake, that the jewelry was hidden, any life insurance, knowing anyone in Port Ansel, any lover. 'Gwen' is your hairdresser. You know nothing about any weapon.",
      composure: 80,
      secrets: [
        { id: "s_laura_awake", on: ["ev_paramedic", "ev_phone_awake"],
          brief: "You now admit you were awake part of the night, but insist you were 'too frightened to move' and did not want to say so.",
          line: { en: "Fine. I was awake. I heard everything and I was too frightened to move. Is that what you want me to say?", es: "Está bien. Estaba despierta. Lo oí todo y tenía demasiado miedo para moverme. ¿Eso quiere que diga?" } },
        { id: "s_laura_jewelry", on: ["ev_jewelry"],
          brief: "The detective found the 'stolen' jewelry under the guest mattress. You claim you hid it there weeks ago for safety and forgot. You are visibly rattled.",
          line: { en: "I... I hid those weeks ago. Martin kept losing things. I forgot they were there. I really thought they were gone.", es: "Yo... las escondí hace semanas. Martin siempre perdía cosas. Olvidé que estaban ahí. De verdad creí que se las habían llevado." } },
        { id: "s_laura_graham", on: ["ev_contact_gwen", "ev_msgs_gwen", "ev_voicemail"],
          brief: "The detective knows 'Gwen Salon' is Graham Pike. Your first reaction is to ask 'What did he tell you?'. You admit the affair but say it has nothing to do with Martin's death.",
          line: { en: "What did he tell you? ... Yes. Graham and I. It has been a year. That does not make me a murderer.", es: "¿Qué le dijo él? ... Sí. Graham y yo. Hace un año. Eso no me convierte en asesina." } },
        { id: "s_laura_blame", needs: ["s_laura_graham"], on: ["ev_hardware", "ev_toll", "ev_hitch_pin", "ev_bag"],
          brief: "You now blame Graham completely: he planned it, he came to the house, he hit Martin, and you were afraid of him. You still deny striking anyone and deny the insurance was your idea.",
          line: { en: "It was him. All of it. He said if I did not open the door he would ruin me. I never touched Martin. I was terrified of Graham.", es: "Fue él. Todo. Dijo que si no abría la puerta me destruiría. Yo nunca toqué a Martin. Le tenía terror a Graham." } }
      ],
      quick: [
        { q: { en: "Tell me what happened last night.", es: "Cuénteme qué pasó anoche." }, a: { en: "We got home around twenty to midnight. I got up for water at one. There were two men in the hallway. One of them hit me. When I woke up it was light and my hands were tied.", es: "Llegamos como a las doce menos veinte. Me levanté por agua a la una. Había dos hombres en el pasillo. Uno me golpeó. Cuando desperté ya era de día y tenía las manos atadas." } },
        { q: { en: "Describe the two men.", es: "Describa a los dos hombres." }, a: { en: "It was dark. Tall. Dark clothes. One had a moustache, I think. I am sorry, it was so fast.", es: "Estaba oscuro. Altos. Ropa oscura. Uno tenía bigote, creo. Lo siento, fue muy rápido." } },
        { q: { en: "How was your marriage?", es: "¿Cómo era su matrimonio?" }, a: { en: "Quiet. Martin worked, he came home, he read his boat magazines. We did not fight, if that is what you mean.", es: "Tranquilo. Martin trabajaba, llegaba a casa, leía sus revistas de barcos. No peleábamos, si a eso se refiere." } },
        { q: { en: "Did Martin have life insurance?", es: "¿Martin tenía seguro de vida?" }, a: { en: "I suppose so. Something small through his work. I never dealt with that.", es: "Supongo. Algo pequeño por su trabajo. Yo nunca me ocupé de eso." } }
      ] },
    victor: { ch: 2, img: "victor.jpg", loops: { calm: "victor.mp4" }, voice: "rounded", name: "Victor Sorn", age: 52,
      role: { en: "Boatyard owner", es: "Dueño del astillero" },
      persona: "Victor Sorn, 52, owner of a small boatyard. Gruff, impatient, blunt. You are innocent and angry at being suspected, but you answer honestly.",
      story: "Martin Hale's survey report last month said a boat you were selling had hull damage, and it cost you the sale. You argued with him loudly at the marina cafe ten days ago. On Saturday night you were at your yard until about 03:00 fixing a bilge pump before a Sunday launch. Your yard camera recorded you, and at 02:10 you called a parts supplier's emergency line. You did not like Martin, but you say he was honest.",
      deny: "You have nothing to hide. If asked for proof of where you were, offer the yard camera footage and the 02:10 call record.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "You argued with Martin Hale. Why?", es: "Usted discutió con Martin Hale. ¿Por qué?" }, a: { en: "Because his report cost me forty thousand. I said some things. Loudly. Half the marina heard. That is not the same as killing a man.", es: "Porque su informe me costó cuarenta mil. Dije cosas. A gritos. Media marina lo oyó. Eso no es lo mismo que matar a un hombre." } },
        { q: { en: "Where were you on Saturday night?", es: "¿Dónde estuvo el sábado en la noche?" }, a: { en: "At my yard till three, up to my elbows in a bilge pump. I have a camera on the gate, and I rang the parts line at ten past two. Check it.", es: "En mi astillero hasta las tres, con una bomba de sentina. Tengo cámara en el portón y llamé a la línea de repuestos a las dos y diez. Verifíquelo." } },
        { q: { en: "What kind of man was Martin?", es: "¿Qué clase de hombre era Martin?" }, a: { en: "Stubborn. Half deaf. Honest, damn him. He would not change a word of that report.", es: "Terco. Medio sordo. Honesto, maldita sea. No quiso cambiar ni una palabra del informe." } }
      ] },
    ines: { ch: 2, hidden: true, img: "ines.jpg", loops: { calm: "ines.mp4" }, voice: "glassy", name: "Ines Calder", age: 67,
      role: { en: "Neighbor", es: "Vecina" },
      persona: "Ines Calder, 67, retired school secretary who lives across the street from the Hales. Precise, observant, slightly offended when doubted. A light sleeper.",
      story: "At 01:52 on Sunday you saw a small white car leave the alley behind the Hale house with its lights off, one person inside. You know the time because your clock projects it on the ceiling. You have also seen the same small white car parked in that alley on two weekday afternoons this month, when Mr. Hale was at work. You heard no shouting and no breaking glass that night. You think Mrs. Hale is 'always on that phone'.",
      deny: "You did not see the driver's face and you will not guess. You do not know the plate.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What did you see that night?", es: "¿Qué vio esa noche?" }, a: { en: "A small white car leaving the back alley at 1:52, lights off. One person. My clock puts the time on the ceiling, so do not ask if I am sure.", es: "Un auto blanco pequeño saliendo del callejón a la 1:52, con las luces apagadas. Una persona. Mi reloj proyecta la hora en el techo, así que no me pregunte si estoy segura." } },
        { q: { en: "Had you seen that car before?", es: "¿Había visto ese auto antes?" }, a: { en: "Twice this month. Weekday afternoons, parked in the alley. When Mr. Hale was at work, since you ask.", es: "Dos veces este mes. Tardes entre semana, estacionado en el callejón. Cuando el señor Hale estaba trabajando, ya que pregunta." } },
        { q: { en: "Did you hear a break in?", es: "¿Oyó que forzaran la entrada?" }, a: { en: "No glass, no shouting, no dog barking. I would have heard. It was a very quiet night.", es: "Ni vidrios, ni gritos, ni perros. Lo habría oído. Fue una noche muy silenciosa." } }
      ] },
    graham: { ch: 3, img: "graham.jpg", loops: { calm: "graham_calm.mp4", nervous: "graham_nervous.mp4" }, voice: "rounded", name: "Graham Pike", age: 41,
      role: { en: "Sales rep, Port Ansel", es: "Vendedor, Port Ansel" },
      persona: "Graham Pike, 41, regional sales rep for a medical uniform company, married, lives in Port Ansel. Polite salesman warmth that thins out under pressure; you clear your throat when nervous. You are guilty: you drove to Harlow Bay and struck Martin Hale, but you will never volunteer that.",
      story: "You were in Port Ansel all weekend. On Saturday you checked into the Calloway Hotel at 18:05 ahead of a Monday client meeting, had dinner with your old friend Owen Tate at Brasa Grill until about 23:00, and slept in room 412. You know Laura Hale only as a customer contact at a dental clinic.",
      deny: "Deny or deflect: leaving the hotel, any affair, ever visiting Harlow Bay, renting a car for anything but work, buying a hitch pin.",
      composure: 90,
      secrets: [
        { id: "s_graham_affair", on: ["ev_photo_hotel", "ev_contact_gwen", "ev_msgs_gwen", "ev_voicemail"],
          brief: "You admit the affair with Laura and beg for discretion because of your wife. You still insist you were in Port Ansel all night.",
          line: { en: "All right. Laura and I are... involved. Please, my wife cannot hear this. But I was in Port Ansel on Saturday. All night.", es: "De acuerdo. Laura y yo estamos... involucrados. Por favor, mi esposa no puede enterarse. Pero el sábado estuve en Port Ansel. Toda la noche." } },
        { id: "s_graham_left", on: ["ev_hotel_keycard", "ev_hotel_cctv", "ev_toll", "ev_rental", "ev_owen_admits", "ev_bag"], count: 2,
          brief: "Faced with two pieces of proof you admit you left the hotel and drove to Harlow Bay, but claim you 'only went to talk to her' and stayed outside.",
          line: { en: "Yes. I drove down. I only went to talk to her, I swear. I sat in the car in the alley. I never went inside that house.", es: "Sí. Manejé hasta allá. Solo fui a hablar con ella, lo juro. Me quedé en el auto, en el callejón. Nunca entré a esa casa." } },
        { id: "s_graham_blame", needs: ["s_graham_left"], on: ["ev_hardware", "ev_hitch_pin"],
          brief: "You now say Laura struck Martin herself and you only helped stage the scene afterwards because she begged you. You admit buying the hitch pin 'because she told me to'.",
          line: { en: "She did it. She hit him. I bought the thing because she told me to, and I helped her afterwards because I panicked. That is the truth.", es: "Fue ella. Ella lo golpeó. Compré esa cosa porque ella me lo pidió, y la ayudé después porque entré en pánico. Esa es la verdad." } }
      ],
      quick: [
        { q: { en: "Where were you on Saturday night?", es: "¿Dónde estuvo el sábado en la noche?" }, a: { en: "Port Ansel. Dinner with Owen Tate at Brasa Grill, then bed. The hotel will tell you the same.", es: "En Port Ansel. Cena con Owen Tate en Brasa Grill y luego a dormir. El hotel le dirá lo mismo." } },
        { q: { en: "How do you know Laura Hale?", es: "¿De dónde conoce a Laura Hale?" }, a: { en: "She orders uniforms for a dental clinic. A customer. I have maybe forty like her.", es: "Hace pedidos de uniformes para una clínica dental. Una clienta. Tengo unas cuarenta como ella." } },
        { q: { en: "Why did you rent a car?", es: "¿Por qué alquiló un auto?" }, a: { en: "Mine was in the shop. I have client visits. Is that a crime now?", es: "El mío estaba en el taller. Tengo visitas a clientes. ¿Ahora eso es delito?" } }
      ] },
    helen: { ch: 4, img: "helen.jpg", loops: { calm: "helen_calm.mp4", nervous: "helen_nervous.mp4" }, voice: "glassy", name: "Helen Pike", age: 43,
      role: { en: "Graham's wife, insurance adjuster", es: "Esposa de Graham, ajustadora de seguros" },
      persona: "Helen Pike, 43, senior claims adjuster at Northgate Life and wife of Graham Pike. Cool, precise, corporate, faintly condescending; she answers questions with questions. You are guilty: you found out about your husband's affair over a year ago and turned it into a plan for the insurance money, and on Tuesday night you killed Owen Tate to keep him quiet. You will never volunteer any of that.",
      story: "You are the betrayed wife. You only learned about Graham and Laura Hale when the police arrested him on Monday. You have never met Laura Hale. On Tuesday night you were at home alone with a glass of wine and went to bed early. Owen Tate was your husband's friend, not yours; you are sorry to hear he took his own life.",
      deny: "Deny or deflect: knowing about the affair before Monday, having anything to do with the Hale policy, booking the rental car, paying Owen, visiting Owen on Tuesday, owning sleeping pills.",
      composure: 95,
      secrets: [
        { id: "s_helen_knew", on: ["ev_helen_job", "ev_second_driver"],
          brief: "You admit you have known about the affair for a long time, that you approved the Hale rider yourself, and that you booked the car. You call it 'paperwork' and insist none of it is a crime.",
          line: { en: "Yes, I knew about her. For over a year. I approved a rider and I booked a car for my husband. That is paperwork, detective. Nobody goes to prison for paperwork.", es: "Sí, sabía de ella. Hace más de un año. Aprobé una cláusula y reservé un auto para mi marido. Eso es papeleo, detective. Nadie va a prisión por papeleo." } },
        { id: "s_helen_visit", needs: ["s_helen_knew"], on: ["ev_owen_texts"],
          brief: "You admit you went to Owen Tate's garage on Tuesday night 'to calm him down'. You say you had one beer with him and he was alive and upset when you left.",
          line: { en: "I went to see him. He was hysterical. We had a beer, I told him to sleep on it, and I left. He was alive when I closed that door.", es: "Fui a verlo. Estaba histérico. Tomamos una cerveza, le dije que lo consultara con la almohada y me fui. Estaba vivo cuando cerré esa puerta." } },
        { id: "s_helen_end", needs: ["s_helen_visit"], on: ["ev_me_owen", "ev_garage"],
          brief: "Faced with the sleeping drug, the wiped bottle and the padlock on the outside, your control finally cracks. You do not confess in full, but you say Graham and Laura were amateurs who would have ruined everything, that somebody had to think, and that Owen was going to cost you all of it.",
          line: { en: "Graham and that woman could not plan a dinner party. Somebody had to think. And then Owen was going to throw all of it away over a guilty conscience. I want my lawyer now.", es: "Graham y esa mujer no sabrían planear ni una cena. Alguien tenía que pensar. Y luego Owen iba a tirarlo todo por la borda por un cargo de conciencia. Ahora quiero a mi abogado." } }
      ],
      quick: [
        { q: { en: "When did you learn about the affair?", es: "¿Cuándo supo de la aventura?" }, a: { en: "On Monday. From one of your officers. You can imagine how that felt.", es: "El lunes. Por uno de sus agentes. Imagínese cómo me sentí." } },
        { q: { en: "Where were you on Tuesday night?", es: "¿Dónde estuvo el martes en la noche?" }, a: { en: "At home. Alone. My husband was in your cells, if you recall.", es: "En casa. Sola. Mi marido estaba en sus celdas, si lo recuerda." } },
        { q: { en: "How well did you know Owen Tate?", es: "¿Qué tan bien conocía a Owen Tate?" }, a: { en: "He was Graham's friend. Loud. Kind, I suppose. I am sorry he felt he had no way out.", es: "Era amigo de Graham. Ruidoso. Amable, supongo. Lamento que sintiera que no tenía salida." } }
      ] },
    owen: { ch: 3, img: "owen.jpg", loops: { calm: "owen_calm.mp4", nervous: "owen_nervous.mp4" }, voice: "buttery", name: "Owen Tate", age: 43,
      role: { en: "Graham's friend", es: "Amigo de Graham" },
      persona: "Owen Tate, 43, runs a small roofing crew in Port Ansel. Friendly and talkative; goes quiet and short when frightened. You are not a killer, you thought you were covering for an affair, and you are scared.",
      story: "You had dinner with your old college friend Graham Pike at Brasa Grill on Saturday until about 23:00, then walked him back to the Calloway Hotel.",
      deny: "Stick to the dinner story unless shown proof. You know nothing about any death until the detective tells you.",
      composure: 60,
      secrets: [
        { id: "s_owen_cover", on: ["ev_brasa_receipt", "ev_hotel_keycard", "ev_hotel_cctv"], gives: ["ev_owen_admits"],
          brief: "You admit you ate alone, then went to Graham's hotel room, messed up the bed and hung the Do Not Disturb sign. Graham told you it was to hide an affair from his wife. You are horrified to learn someone died.",
          line: { en: "Oh God. Okay. I ate alone. He asked me to go up, mess up the bed, hang the sign. He said it was about a woman. Somebody is dead?", es: "Dios. Está bien. Cené solo. Me pidió que subiera, desordenara la cama y colgara el cartel. Dijo que era por una mujer. ¿Hay alguien muerto?" } }
      ],
      quick: [
        { q: { en: "Tell me about Saturday evening.", es: "Hábleme de la noche del sábado." }, a: { en: "Me and Graham, Brasa Grill, steaks, couple of beers. Walked him back around eleven. Good night, nothing special.", es: "Graham y yo, Brasa Grill, carne, un par de cervezas. Lo acompañé de vuelta como a las once. Buena noche, nada especial." } },
        { q: { en: "How long have you known Graham?", es: "¿Hace cuánto conoce a Graham?" }, a: { en: "Twenty years. College. He was best man at my wedding. He is a good guy.", es: "Veinte años. La universidad. Fue padrino en mi boda. Es buena persona." } }
      ] }
  },

  mentor: { img: "mentor.jpg", voice: "buttery", name: "Sgt. Ray Okafor",
    persona: "Sergeant Ray Okafor, 58, a veteran homicide detective and the player's partner. Deep, dry humor, patient. You guide by asking questions back. You never name the killer or state a conclusion the detective has not reached. You may discuss only what is in the CASE NOTES below." },

  /* ---------- dispatch: messages that arrive on the detective's phone as the case moves ---------- */
  dispatch: [
    { id: "d_medic", when: { started: true }, delay: 75, from: "Sgt. Okafor",
      text: { en: "Paramedic who treated the wife just stopped me. Says something about her does not fit six hours out cold. Read his report before you sit down with her.", es: "El paramédico que atendió a la esposa me acaba de parar. Dice que algo no cuadra con seis horas inconsciente. Lea su informe antes de sentarse con ella." } },
    { id: "d_neighbor", when: { ch: 2 }, delay: 30, from: { en: "Patrol, Larch Lane", es: "Patrulla, Larch Lane" },
      text: { en: "Detective, the lady across the street says she saw a car leave the back alley in the middle of the night. She will only talk to whoever is in charge. Come by.", es: "Detective, la señora de enfrente dice que vio un auto salir del callejón de madrugada. Solo quiere hablar con quien esté a cargo. Pase por aquí." } },
    { id: "d_insurer", when: { found: "ev_policy" }, delay: 40, from: "Northgate Life", gives: ["ev_insurer_call"],
      text: { en: "Following up on your request. Our claims line logged a call on Friday asking how fast a violent death claim pays out. It came from the Hale home number. Sending you the log.", es: "Seguimiento a su solicitud. Nuestra línea de reclamos registró una llamada el viernes preguntando qué tan rápido paga un reclamo por muerte violenta. Salió del número fijo de los Hale. Le envío el registro." } },
    { id: "d_lab_pin", when: { labDone: "ev_hitch_pin" }, delay: 3, from: { en: "Forensic lab", es: "Laboratorio forense" },
      text: { en: "Results on the hitch pin are in. The blood is Martin Hale's. And there is glue from a price sticker: Dunmore Hardware, Port Ansel. Somebody bought this recently.", es: "Llegaron los resultados del pasador. La sangre es de Martin Hale. Y hay pegamento de una etiqueta de precio: Dunmore Hardware, Port Ansel. Alguien lo compró hace poco." } },
    { id: "d_lab_thread", when: { recovered: true }, delay: 3, from: { en: "Digital forensics", es: "Forense digital" },
      text: { en: "We got the deleted thread back from her phone. Five messages. You need to read the last two yourself.", es: "Recuperamos la conversación borrada de su teléfono. Cinco mensajes. Tiene que leer los dos últimos usted mismo." } },
    { id: "d_bag", when: { ch: 3 }, delay: 50, from: { en: "Port Ansel Police", es: "Policía de Port Ansel" }, gives: ["ev_bag"],
      text: { en: "Heads up. A man named Owen Tate walked in and said a friend left a sports bag in his garage on Sunday. We opened it. Cap, gloves, a hotel key card sleeve, a towel with ash on it. Details in your evidence.", es: "Aviso. Un hombre llamado Owen Tate vino a decir que un amigo dejó un bolso deportivo en su garaje el domingo. Lo abrimos. Gorra, guantes, una funda de tarjeta de hotel, una toalla con ceniza. Detalles en su evidencia." } },
    { id: "d_wife", when: { secret: "s_graham_affair" }, delay: 25, from: "Sgt. Okafor",
      text: { en: "Pike's wife just rang the front desk asking why we have her husband. He told her Port Ansel all weekend too. Either he is telling the truth to everyone, or lying to everyone.", es: "La esposa de Pike acaba de llamar a recepción preguntando por qué tenemos a su marido. A ella también le dijo que estuvo en Port Ansel todo el fin de semana. O le dice la verdad a todos, o les miente a todos." } },
    { id: "d_twist", when: { closed: true }, delay: 20, twist: true, from: { en: "Port Ansel Police", es: "Policía de Port Ansel" },
      text: { en: "Detective, sorry to do this to you. We have another body. Owen Tate, dead in his garage. And both of your suspects were in a cell when it happened.", es: "Detective, lamento hacerle esto. Tenemos otro cuerpo. Owen Tate, muerto en su garaje. Y sus dos sospechosos estaban en una celda cuando pasó." } },
    { id: "d_me", when: { found: "ev_garage" }, delay: 30, from: { en: "Medical examiner", es: "Médico forense" }, gives: ["ev_me_owen"],
      text: { en: "Preliminary on Tate. This was not a man who gave up. He was full of a sleeping drug he had no prescription for. Report is in your evidence.", es: "Preliminar sobre Tate. Este no era un hombre que se rindió. Estaba lleno de un somnífero para el que no tenía receta. El informe está en su evidencia." } },
    { id: "d_da", when: { solved: 5 }, delay: 20, from: { en: "District Attorney's office", es: "Fiscalía" },
      text: { en: "I hear the alibi is gone. Bring me who, why, the weapon and how they got in, and I will file today.", es: "Me dicen que la coartada se cayó. Tráigame quién, por qué, el arma y cómo entraron, y presento cargos hoy." } }
  ],

  /* ---------- deductions (the case board) ---------- */
  deductions: [
    { id: 1, ch: 1, q: { en: "How did the killer get into the house?", es: "¿Cómo entró el asesino a la casa?" },
      concl: { en: "Nobody broke in. Someone inside opened the door.", es: "Nadie forzó la entrada. Alguien adentro abrió la puerta." },
      needs: ["ev_backdoor", "ev_drawers"],
      hints: [
        { en: "Look at how they got in.", es: "Fíjese en cómo entraron." },
        { en: "Look closer at the back door lock, and at what was left on the dresser.", es: "Mire de cerca la cerradura trasera y lo que quedó sobre la cómoda." },
        { en: "The deadbolt only opens from inside and the cash was not taken. Attach the back door lock and the emptied drawers.", es: "El cerrojo solo abre desde adentro y no se llevaron el efectivo. Adjunte la cerradura trasera y los cajones vaciados." } ] },
    { id: 2, ch: 1, q: { en: "Is Laura's account of the night true?", es: "¿Es cierta la versión de Laura?" },
      concl: { en: "Her story is false: no injury, loose cord, and the 'stolen' jewelry never left the house.", es: "Su historia es falsa: sin lesión, cordón flojo, y las joyas 'robadas' nunca salieron de la casa." },
      needs: ["ev_paramedic", "ev_bindings", "ev_jewelry"],
      hints: [
        { en: "Her story has a medical problem.", es: "Su historia tiene un problema médico." },
        { en: "Read the paramedic report, then search the room the burglars supposedly never touched.", es: "Lea el informe de paramédicos y luego registre el cuarto que los ladrones supuestamente no tocaron." },
        { en: "Attach the paramedic report, the cord, and what is under the guest room mattress.", es: "Adjunte el informe de paramédicos, el cordón y lo que hay bajo el colchón de huéspedes." } ] },
    { id: 3, ch: 2, q: { en: "Who gains from Martin's death?", es: "¿Quién gana con la muerte de Martin?" },
      concl: { en: "Laura insured Martin behind his back. Violent death pays double.", es: "Laura aseguró a Martin a sus espaldas. La muerte violenta paga el doble." },
      needs: ["ev_policy", "ev_policy_audit"],
      hints: [
        { en: "Follow the money.", es: "Siga el dinero." },
        { en: "Ask the insurer for the policy, then ask how it was signed.", es: "Pida la póliza a la aseguradora y luego pregunte cómo se firmó." },
        { en: "Attach the policy and the e-signature audit log.", es: "Adjunte la póliza y el registro de firma electrónica." } ] },
    { id: 4, ch: 2, q: { en: "Did Laura act alone?", es: "¿Laura actuó sola?" },
      concl: { en: "She had a partner. 'Gwen Salon' is Graham Pike, and they planned the night together.", es: "Tenía un cómplice. 'Gwen Salon' es Graham Pike, y planearon la noche juntos." },
      needs: ["ev_contact_gwen", "ev_msgs_gwen"],
      hints: [
        { en: "Her phone knows more than she says. You will need a warrant.", es: "Su teléfono sabe más de lo que ella dice. Necesitará una orden." },
        { en: "One contact gets far too many calls. Look it up, and send the phone to the lab for deleted messages. The code is a date that matters to the couple.", es: "Un contacto recibe demasiadas llamadas. Investíguelo y envíe el teléfono al laboratorio por mensajes borrados. El código es una fecha importante para la pareja." },
        { en: "The code is 0914. Clip the 'Gwen Salon' contact and the recovered messages, then attach both.", es: "El código es 0914. Recorte el contacto 'Gwen Salon' y los mensajes recuperados, y adjunte ambos." } ] },
    { id: 5, ch: 3, q: { en: "Was Graham Pike really in Port Ansel all night?", es: "¿Graham Pike estuvo de verdad en Port Ansel toda la noche?" },
      concl: { en: "His alibi is fake. The room was empty, Owen ate alone, and the rental car was on the highway at 05:15.", es: "Su coartada es falsa. La habitación estuvo vacía, Owen cenó solo, y el auto alquilado iba por la autopista a las 05:15." },
      needs: ["ev_hotel_keycard", "ev_brasa_receipt", "ev_toll"],
      hints: [
        { en: "A hotel knows more about its guests than they think.", es: "Un hotel sabe más de sus huéspedes de lo que ellos creen." },
        { en: "Check when room 412 was opened, who paid for dinner, and where the rental car went.", es: "Revise cuándo se abrió la 412, quién pagó la cena y adónde fue el auto alquilado." },
        { en: "Attach the key card log, the Brasa Grill receipt and the toll camera image.", es: "Adjunte el registro de tarjetas, el recibo de Brasa Grill y la imagen del peaje." } ] },
    { id: 6, ch: 3, q: { en: "Where did the weapon come from?", es: "¿De dónde salió el arma?" },
      concl: { en: "Graham bought the hitch pin two days before and brought it to the house.", es: "Graham compró el pasador dos días antes y lo llevó a la casa." },
      needs: ["ev_hitch_pin", "ev_hardware"],
      hints: [
        { en: "One object in that basement does not belong to the house.", es: "Un objeto de ese sótano no pertenece a la casa." },
        { en: "Send the hitch pin to the lab. The result will point to a shop.", es: "Envíe el pasador al laboratorio. El resultado señalará una tienda." },
        { en: "Attach the hitch pin and the Dunmore Hardware purchase record.", es: "Adjunte el pasador y el registro de compra de Dunmore Hardware." } ] },
    { id: 7, ch: 4, q: { en: "Laura and Graham were in custody. Who killed Owen Tate?", es: "Laura y Graham estaban detenidos. ¿Quién mató a Owen Tate?" },
      concl: { en: "Helen Pike. She built the plan, Owen was about to expose her, and she drugged him and staged his death.", es: "Helen Pike. Ella armó el plan, Owen estaba por delatarla, y lo drogó y fingió su muerte." },
      needs: ["ev_owen_texts", "ev_me_owen", "ev_helen_job"],
      hints: [
        { en: "Dead men do not padlock doors from the outside. Who was Owen talking to?", es: "Los muertos no ponen candados por fuera. ¿Con quién hablaba Owen?" },
        { en: "Read Owen's phone, wait for the medical examiner, and ask the insurer who approved the Hale policy.", es: "Lea el teléfono de Owen, espere al forense y pregunte a la aseguradora quién aprobó la póliza Hale." },
        { en: "Attach Owen's last messages, the medical examiner's report and the Northgate Life staff record.", es: "Adjunte los últimos mensajes de Owen, el informe forense y el registro de personal de Northgate Life." } ] }
  ],

  /* ---------- the seized phone ---------- */
  phone: {
    owner: "Laura", code: "0914",
    warrantBody: { en: "Show the judge probable cause. Attach at least two findings that contradict Laura's account.", es: "Muestra causa probable al juez. Adjunta al menos dos hallazgos que contradigan la versión de Laura." },
    warrantNeeds: 2,
    warrantFrom: ["ev_insurer_call", "ev_jewelry", "ev_paramedic", "ev_backdoor", "ev_drawers", "ev_bindings", "ev_policy", "ev_policy_audit"],
    threads: [
      { name: "Martin", lines: [
        { en: "Sat 16:02  Martin: Leaving the yard now. Do we need wine for tonight?", es: "Sáb 16:02  Martin: Salgo del astillero. ¿Hace falta vino para esta noche?" },
        { en: "Sat 16:05  Laura: Already got it.", es: "Sáb 16:05  Laura: Ya lo compré." } ] },
      { name: "Mom", lines: [
        { en: "Fri 09:12  Mom: Are you two coming for Easter?", es: "Vie 09:12  Mamá: ¿Vienen los dos para Pascua?" },
        { en: "Fri 09:40  Laura: We'll see.", es: "Vie 09:40  Laura: Ya veremos." } ] },
      { name: "Gwen Salon", deleted: true, recoverSecs: 30, clip: "ev_msgs_gwen" }
    ],
    calls: {
      rows: [
        { en: "Gwen Salon     41 calls in 30 days", es: "Gwen Salon     41 llamadas en 30 días" },
        { en: "Martin          9 calls", es: "Martin          9 llamadas" },
        { en: "Dental clinic  14 calls", es: "Clínica dental  14 llamadas" } ],
      note: { en: "The salon's own website says it is closed on Mondays. Six of the calls are on Mondays.", es: "El sitio web del salón dice que cierra los lunes. Seis de las llamadas son en lunes." },
      clip: "ev_contact_gwen", clipLabel: { en: "Look up who owns this number", es: "Consultar a quién pertenece el número" } },
    voicemail: { clip: "ev_voicemail" },
    photos: [ { clip: "ev_photo_hotel" } ],
    browser: [
      { en: "how long does life insurance take to pay out", es: "cuánto tarda en pagar un seguro de vida" },
      { en: "violent death rider meaning", es: "qué significa cláusula de muerte violenta" },
      { en: "can doctors tell if someone was unconscious", es: "los médicos pueden saber si alguien estuvo inconsciente" } ],
    activity: { clip: "ev_phone_awake" }
  },

  /* ---------- accusation ---------- */
  accuse: {
    suspects: [
      { id: "laura", name: "Laura Hale" }, { id: "graham", name: "Graham Pike" }, { id: "owen", name: "Owen Tate" },
      { id: "victor", name: "Victor Sorn" }, { id: "burglars", name: { en: "Two unknown burglars", es: "Dos ladrones desconocidos" } } ],
    guilty: ["laura", "graham"],
    motives: [
      { id: "ins", ok: true, label: { en: "The insurance payout, and a life together", es: "El pago del seguro y una vida juntos" } },
      { id: "biz", label: { en: "Revenge for a business loss", es: "Venganza por una pérdida de negocio" } },
      { id: "rob", label: { en: "A burglary that went wrong", es: "Un robo que salió mal" } },
      { id: "jeal", label: { en: "Jealousy over an affair of Martin's", es: "Celos por una aventura de Martin" } } ],
    weapon: "ev_hitch_pin",
    entry: ["ev_backdoor", "ev_msgs_gwen"]
  },

  twist: {
    ch: 4, img: "garage.jpg",
    title: { en: "Case reopened", es: "Caso reabierto" },
    body: { en: "Two days after the charges, Owen Tate is found dead in his truck, engine running, garage shut. He was your only witness to the fake alibi.\n\nLaura Hale and Graham Pike were both locked up. Somebody else wanted him quiet.\n\nThere was a third person in this from the start.", es: "Dos días después de los cargos, Owen Tate aparece muerto en su camioneta, con el motor encendido y el garaje cerrado. Era su único testigo de la coartada falsa.\n\nLaura Hale y Graham Pike estaban encerrados. Alguien más lo quería callado.\n\nHubo una tercera persona en esto desde el principio." }
  },
  accuse2: {
    labels: {
      who: { en: "Who killed Owen Tate?", es: "¿Quién mató a Owen Tate?" },
      weapon: { en: "How he was killed", es: "Cómo lo mataron" },
      entry: { en: "What ties this person to the first murder", es: "Qué vincula a esta persona con el primer asesinato" } },
    suspects: [
      { id: "helen", name: "Helen Pike" }, { id: "victor", name: "Victor Sorn" }, { id: "ines", name: "Ines Calder" },
      { id: "graham", name: { en: "Graham Pike, from custody", es: "Graham Pike, desde la celda" } },
      { id: "self", name: { en: "Nobody. Owen took his own life", es: "Nadie. Owen se quitó la vida" } } ],
    guilty: ["helen"],
    motives: [
      { id: "silence", ok: true, label: { en: "To silence the one witness who could tie her to the plan", es: "Para callar al único testigo que podía vincularla al plan" } },
      { id: "revenge", label: { en: "Revenge for helping her husband cheat", es: "Venganza por ayudar a su marido a engañarla" } },
      { id: "money", label: { en: "Owen was blackmailing Graham", es: "Owen chantajeaba a Graham" } },
      { id: "guilt", label: { en: "Guilt over the false alibi", es: "Culpa por la coartada falsa" } } ],
    weapon: "ev_me_owen",
    entry: ["ev_helen_job", "ev_second_driver"]
  },
  debrief2: {
    happened: { en: "Helen Pike found out about her husband's affair more than a year ago. Instead of leaving, she used it. She approved the violent death rider on Martin Hale's policy herself, waived the signature check, booked the rental car and paid Owen Tate to stand in for an alibi. Laura and Graham did the killing; Helen made sure the money would exist. When Owen decided to talk, she brought him a beer laced with her own sleeping pills, left the truck running and padlocked the door behind her.", es: "Helen Pike descubrió la aventura de su marido hace más de un año. En vez de irse, la usó. Aprobó ella misma la cláusula de muerte violenta en la póliza de Martin Hale, omitió la verificación de firma, reservó el auto y le pagó a Owen Tate para sostener una coartada. Laura y Graham cometieron el asesinato; Helen se aseguró de que el dinero existiera. Cuando Owen decidió hablar, le llevó una cerveza con sus propios somníferos, dejó la camioneta encendida y puso el candado al salir." },
    real: { en: "The second half of this case is fiction. In the real 1927 case there was no third conspirator and no second death; the wife and her lover were the only two charged. The twist was written for the game.", es: "La segunda mitad de este caso es ficción. En el caso real de 1927 no hubo una tercera conspiradora ni una segunda muerte; la esposa y su amante fueron los únicos acusados. El giro fue escrito para el juego." },
    fact: { en: "Clues that were there from the start: the small print on the e-signature log, the name on the card that paid for the rental car, and Graham saying \"I bought the thing because she told me to\" without saying which woman.", es: "Pistas que estaban desde el principio: la letra pequeña del registro de firma electrónica, el nombre en la tarjeta que pagó el auto, y Graham diciendo \"lo compré porque ella me lo pidió\" sin decir cuál de las dos." }
  },
  debrief: {
    happened: { en: "Laura and Graham planned it together. She insured Martin in secret, unlocked the back door and texted that he was asleep. Graham drove 280 km in a rental car, struck Martin with a hitch pin he had bought two days earlier, and was back in his hotel by morning. They emptied the drawers, hid the jewelry and tied her wrists. Each later blamed the other for the blow.", es: "Laura y Graham lo planearon juntos. Ella aseguró a Martin en secreto, abrió la puerta trasera y escribió que estaba dormido. Graham manejó 280 km en un auto alquilado, golpeó a Martin con un pasador que había comprado dos días antes y volvió a su hotel antes del amanecer. Vaciaron los cajones, escondieron las joyas y le ataron las muñecas. Después cada uno culpó al otro del golpe." },
    real: { en: "This case was inspired by a 1927 New York murder in which a wife and her lover killed her husband for insurance money and staged a burglary. Investigators found the 'stolen' jewelry under a mattress, the weapon in the basement and little sign of a break in. Each blamed the other, and both were convicted.", es: "Este caso se inspiró en un asesinato de 1927 en Nueva York: una esposa y su amante mataron al esposo por el dinero del seguro y fingieron un robo. Los investigadores hallaron las joyas 'robadas' bajo un colchón, el arma en el sótano y pocas señales de entrada forzada. Se culparon mutuamente y ambos fueron condenados." },
    fact: { en: "From the real case: the staged burglary, the hidden jewelry, the weapon in the basement, the insurance motive, the two blaming each other.\n\nInvented for the game: every name, the town, the phone, the hotel and car records, the neighbor, and Victor Sorn.", es: "Del caso real: el robo fingido, las joyas escondidas, el arma en el sótano, el motivo del seguro, las acusaciones mutuas.\n\nInventado para el juego: todos los nombres, el pueblo, el teléfono, los registros del hotel y del auto, la vecina y Victor Sorn." }
  }
});
