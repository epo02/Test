/* Cold Files, case 07 "Without a Body". Three chapters plus a post-closure twist. All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c07", order: 7, media: "media/c07/", chapters: 3,
  length: { en: "45 min", es: "45 min" },
  title: { en: "Without a Body", es: "Sin Cadáver" },
  tagline: {
    en: "A wealthy widow walks out of her hotel and vanishes. The charming inventor down the hall is very keen to help.",
    es: "Una viuda adinerada sale de su hotel y desaparece. El encantador inventor del mismo piso está muy dispuesto a ayudar."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Violence", "Firearms", "Human remains (described, not shown)", "Fraud"],
    es: ["Violencia", "Armas de fuego", "Restos humanos (descritos, no mostrados)", "Fraude"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Okafor. Evelyn Sowerby, sixty nine, a widow who has lived at the Carrow Court Hotel for six years, went out on Thursday afternoon and never came back. Her friend reported it on Saturday, and a fellow resident came along to help: Julian Crane, engineer and inventor, or so his card says. He is being very helpful. Start at the hotel, read his statement twice, and find out who this man really is.",
    es: "Buenos días, detective. Okafor. Evelyn Sowerby, sesenta y nueve años, viuda, vive hace seis años en el Hotel Carrow Court. Salió el jueves por la tarde y no volvió. Su amiga denunció la desaparición el sábado, y un vecino del hotel la acompañó para ayudar: Julian Crane, ingeniero e inventor, según su tarjeta. Está siendo muy servicial. Empiece por el hotel, lea su declaración dos veces y averigüe quién es este hombre en realidad."
  },
  goodLine: { en: "Julian Crane charged with murder. There was a body after all.", es: "Julian Crane acusado de asesinato. Al final sí había un cuerpo." },

  /* ---------- evidence ---------- */
  evidence: {
    ev_report: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Missing person report", es: "Denuncia de desaparición" },
      text: { en: "HALDEN POLICE, MISSING PERSON REPORT\n\nReported by: Hilda Penrose, 74, resident, Carrow Court Hotel\nAccompanied by: Julian Crane, 39, resident, Carrow Court Hotel\n\nMissing: Evelyn Sowerby, 69, widow, room 21\nLast seen: Thursday, about 14:00, leaving the hotel on foot\nWearing: black Persian lamb coat, red handbag\n\nRisk notes: lives alone, wealthy, no known health problems, has never missed dinner without telling staff.\n\nDesk officer's note: Mr Crane did most of the talking.", es: "POLICÍA DE HALDEN, DENUNCIA DE DESAPARICIÓN\n\nDenuncia: Hilda Penrose, 74, residente, Hotel Carrow Court\nAcompañada por: Julian Crane, 39, residente, Hotel Carrow Court\n\nDesaparecida: Evelyn Sowerby, 69, viuda, habitación 21\nVista por última vez: jueves, hacia las 14:00, saliendo a pie del hotel\nVestía: abrigo negro de astracán, bolso rojo\n\nNotas de riesgo: vive sola, adinerada, sin problemas de salud conocidos, nunca ha faltado a la cena sin avisar al personal.\n\nNota del agente de guardia: el señor Crane habló casi todo el tiempo." } },
    ev_crane_statement: { ch: 1, start: true, kind: "statement", level: 0,
      name: { en: "Julian Crane's statement", es: "Declaración de Julian Crane" },
      text: { en: "Julian Crane, voluntary statement, Saturday:\n\"Mrs Sowerby was interested in an invention of mine, a new kind of artificial fingernail. We agreed to meet at half past two on Thursday outside Harrow & Finch, the department store, and drive down to my workshop in Saltby to look at materials. I waited for an hour. She never came. I drove to Saltby alone, did some work, and was back at the hotel for dinner. I am as worried as anyone.\"", es: "Julian Crane, declaración voluntaria, sábado:\n\"La señora Sowerby estaba interesada en un invento mío, un nuevo tipo de uña postiza. Quedamos en vernos el jueves a las dos y media frente a Harrow & Finch, la tienda departamental, para ir en auto a mi taller en Saltby a ver materiales. La esperé una hora. Nunca llegó. Fui solo a Saltby, trabajé un rato y volví al hotel para la cena. Estoy tan preocupado como cualquiera.\"" } },
    ev_diary: { ch: 1, kind: "doc", level: 0,
      name: { en: "Evelyn's pocket diary", es: "Agenda de bolsillo de Evelyn" },
      text: { en: "Found on her bedside table, open at this week.\n\nWED: Hair 10.00. R. came after dinner. Money AGAIN. Said no, and meant it.\n\nTHURS: 2.30 Mr C. outside Harrow & Finch. Down to Saltby to see the workshop. Wear the lamb coat, he says it is cold down there. Ask about the nails!\n\nFRI: 11.00 Mr Whitlow (solicitor). The investment.", es: "Hallada en su mesa de noche, abierta en esta semana.\n\nMIÉ: Peluquería 10.00. R. vino después de cenar. Dinero OTRA VEZ. Le dije que no, y lo dije en serio.\n\nJUE: 2.30 Sr. C. frente a Harrow & Finch. A Saltby a ver el taller. Ponerme el abrigo de astracán, dice que allá hace frío. ¡Preguntar por las uñas!\n\nVIE: 11.00 Sr. Whitlow (abogado). La inversión." } },
    ev_jewel_list: { ch: 1, kind: "doc", level: 0,
      name: { en: "Jewellery insurance schedule", es: "Inventario de seguro de joyas" },
      text: { en: "Folded inside her jewellery box. The box itself holds only two brooches and a string of glass beads.\n\nHALDEN MUTUAL, SCHEDULE OF VALUABLES, E. SOWERBY\n1. Diamond solitaire ring, platinum\n2. Sapphire and diamond cluster ring\n3. Gold wristwatch, engraved on the back \"E from H 1979\"\n4. Pearl necklace, three strands\n5. Black Persian lamb coat, full length\n\nHotel housekeeper: \"She wore the watch and both rings every day. Every single day.\"", es: "Doblado dentro de su joyero. El joyero solo contiene dos broches y un collar de cuentas de vidrio.\n\nHALDEN MUTUAL, INVENTARIO DE OBJETOS DE VALOR, E. SOWERBY\n1. Anillo solitario de diamante, platino\n2. Anillo de zafiro y diamantes\n3. Reloj de oro, grabado al dorso \"E from H 1979\"\n4. Collar de perlas, tres hilos\n5. Abrigo negro de astracán, largo\n\nCamarera del hotel: \"Usaba el reloj y los dos anillos todos los días. Todos, sin falta.\"" } },
    ev_hotel_bill: { ch: 1, kind: "doc", level: 0,
      name: { en: "Mr Crane's hotel account", es: "Cuenta de hotel del señor Crane" },
      text: { en: "CARROW COURT HOTEL, GUEST ACCOUNT, ROOM 14, J. CRANE\n\nBalance overdue: 4 weeks, 2,960.00\nTue: final reminder delivered by hand\nSat 08:50: paid 1,000.00 in cash, in fifties\n\nManager's note: \"Last month he asked Mrs Sowerby for a loan at dinner, in front of the waiter. She laughed it off. He said he was expecting a large cheque from a patent.\"", es: "HOTEL CARROW COURT, CUENTA DEL HUÉSPED, HABITACIÓN 14, J. CRANE\n\nSaldo vencido: 4 semanas, 2.960,00\nMar: último aviso entregado en mano\nSáb 08:50: pagó 1.000,00 en efectivo, en billetes de cincuenta\n\nNota del gerente: \"El mes pasado le pidió un préstamo a la señora Sowerby en la cena, delante del mesero. Ella se rió y cambió de tema. Él dijo que esperaba un cheque grande por una patente.\"" } },
    ev_visitor_log: { ch: 1, kind: "doc", level: 0,
      name: { en: "Hotel visitors' book", es: "Libro de visitas del hotel" },
      text: { en: "CARROW COURT HOTEL, VISITORS\n\nWed 19:10  R. Sowerby, for room 21\nWed 19:45  R. Sowerby, out\n\nNight porter's note beside the entry: \"Raised voices from 21. Gentleman left in a temper.\"\n\nNo visitors for room 21 on Thursday.", es: "HOTEL CARROW COURT, VISITAS\n\nMié 19:10  R. Sowerby, para la habitación 21\nMié 19:45  R. Sowerby, salida\n\nNota del portero nocturno junto al registro: \"Voces alteradas en la 21. El caballero se fue enojado.\"\n\nNinguna visita para la habitación 21 el jueves." } },
    ev_record: { ch: 1, kind: "doc", level: 0,
      name: { en: "Records check: Julian Crane", es: "Consulta de antecedentes: Julian Crane" },
      text: { en: "NATIONAL RECORDS, CRANE, JULIAN EDWARD, 39\n\nConvictions:\n- Obtaining money by deception: sold cars he did not own, posing as a solicitor's clerk. 18 months.\n- Forgery: false power of attorney used to sell a client's shares. 3 years.\n- Theft from employer. 9 months.\n\nEngineering qualifications or professional registration: none found.\n\nCOMPANIES REGISTER: Crane Patents Ltd. Sole director J. Crane. Patents filed: none. Accounts overdue. Strike-off notice issued.", es: "REGISTRO NACIONAL, CRANE, JULIAN EDWARD, 39\n\nCondenas:\n- Obtención de dinero mediante engaño: vendió autos que no eran suyos, haciéndose pasar por auxiliar de abogado. 18 meses.\n- Falsificación: poder notarial falso usado para vender acciones de un cliente. 3 años.\n- Robo a su empleador. 9 meses.\n\nTítulos o colegiatura de ingeniero: ninguno.\n\nREGISTRO DE EMPRESAS: Crane Patents Ltd. Director único J. Crane. Patentes registradas: ninguna. Cuentas atrasadas. Aviso de disolución emitido." } },
    ev_anpr: { ch: 1, kind: "doc", level: 0,
      name: { en: "Traffic camera hits, Thursday", es: "Cámaras de tráfico, jueves" },
      text: { en: "ANPR SEARCH, vehicle leased to J. Crane (dark grey SUV)\n\nThu 14:52  Halden ring road, southbound\nThu 15:41  Saltby bypass, southbound\nThu 19:36  Saltby bypass, northbound\n\nOperator's note on the 14:52 frame: front passenger visible, older woman, grey hair, dark fur coat.\nOperator's note on the 19:36 frame: no front passenger.", es: "BÚSQUEDA DE PLACAS, vehículo arrendado a J. Crane (SUV gris oscuro)\n\nJue 14:52  Anillo vial de Halden, hacia el sur\nJue 15:41  Circunvalación de Saltby, hacia el sur\nJue 19:36  Circunvalación de Saltby, hacia el norte\n\nNota del operador sobre la imagen de las 14:52: pasajera visible en el asiento delantero, mujer mayor, cabello canoso, abrigo de piel oscuro.\nNota del operador sobre la imagen de las 19:36: sin pasajero delantero." } },
    ev_will: { ch: 1, kind: "doc", level: 0,
      name: { en: "Letter from Evelyn's solicitor", es: "Carta del abogado de Evelyn" },
      text: { en: "WHITLOW & GREAVES, SOLICITORS\n\nRe: Mrs E. Sowerby\n\nOur client's will, made eight years ago, leaves the residue of her estate (approximately 1.8 million) to her nephew, Rupert Sowerby.\n\nOn Wednesday Mrs Sowerby telephoned to ask how quickly she could release 60,000 for \"a business investment with a gentleman at my hotel, an engineer\". An appointment was booked for Friday at 11:00. She did not attend.\n\nP. Whitlow", es: "WHITLOW & GREAVES, ABOGADOS\n\nAsunto: Sra. E. Sowerby\n\nEl testamento de nuestra clienta, otorgado hace ocho años, deja el remanente de su patrimonio (aproximadamente 1,8 millones) a su sobrino, Rupert Sowerby.\n\nEl miércoles la señora Sowerby llamó para preguntar con qué rapidez podía disponer de 60.000 para \"una inversión con un caballero de mi hotel, un ingeniero\". Se agendó una cita para el viernes a las 11:00. No se presentó.\n\nP. Whitlow" } },
    ev_rupert_alibi: { ch: 1, kind: "doc", level: 0,
      name: { en: "Licensing hearing minutes", es: "Acta de la audiencia de licencias" },
      text: { en: "HALDEN COUNCIL, LICENSING SUB-COMMITTEE\nThursday, Committee Room 2\n\nItem 1: review of premises licence, The Cellar Door wine bar.\nApplicant present: Mr R. Sowerby, licence holder.\nHearing opened: 14:00. Adjourned: 15:10. Resumed: 15:20. Closed: 17:25.\n\nThe applicant gave evidence in person throughout.\n\nAttached: wine bar door camera shows Mr Sowerby arriving at 17:58 and behind the bar until 01:10.", es: "CONCEJO DE HALDEN, SUBCOMITÉ DE LICENCIAS\nJueves, Sala de Comisiones 2\n\nPunto 1: revisión de la licencia del local, bar de vinos The Cellar Door.\nSolicitante presente: Sr. R. Sowerby, titular de la licencia.\nInicio de la audiencia: 14:00. Receso: 15:10. Reanudación: 15:20. Cierre: 17:25.\n\nEl solicitante declaró en persona durante toda la audiencia.\n\nAdjunto: la cámara de la puerta del bar muestra al señor Sowerby llegando a las 17:58 y detrás de la barra hasta la 01:10." } },

    ev_unit: { ch: 2, kind: "image", media: "workshop.jpg", level: 0,
      name: { en: "Storeroom, Unit 7", es: "Bodega, Unidad 7" },
      text: { en: "A whitewashed brick storeroom with a workbench. Three 200 litre drums: two sealed and labelled as concentrated sulphuric acid, one empty, rinsed, its outside scorched. A hand stirrup pump, a heavy rubber apron, rubber boots, elbow-length gloves and a gas mask hang by the back door.", es: "Una bodega de ladrillo encalado con un banco de trabajo. Tres tambores de 200 litros: dos sellados y rotulados como ácido sulfúrico concentrado, uno vacío, enjuagado, con el exterior chamuscado. Junto a la puerta trasera cuelgan una bomba manual, un delantal grueso de goma, botas de goma, guantes hasta el codo y una máscara antigás." },
      hidden: { en: "Pale acid burns on the concrete lead from where the empty drum stands to the back door, and out into the yard. Something heavy was rolled outside.", es: "Quemaduras pálidas de ácido en el concreto van desde donde está el tambor vacío hasta la puerta trasera, y salen al patio. Algo pesado fue rodado hacia afuera." } },
    ev_bench: { ch: 2, kind: "doc", level: 0,
      name: { en: "Wall beside the workbench", es: "Pared junto al banco de trabajo" },
      text: { en: "SCENE NOTE, Unit 7\n\nWhitewashed wall to the left of the bench, about 1.2 m from the floor: a cluster of small dark spots, partly scrubbed. The area has been scrubbed with a wire brush. Presumptive blood test: positive.", es: "NOTA DE ESCENA, Unidad 7\n\nPared encalada a la izquierda del banco, a unos 1,2 m del suelo: un grupo de pequeñas manchas oscuras, parcialmente restregadas. La zona fue frotada con un cepillo de alambre. Prueba presuntiva de sangre: positiva." },
      lab: { secs: 30, result: { en: "LAB: human blood, female. Cleaning has damaged it, but the partial profile is consistent with DNA from Evelyn Sowerby's hairbrush. The spray pattern fits a single gunshot at close range.", es: "LAB: sangre humana, femenina. La limpieza la dañó, pero el perfil parcial es compatible con el ADN del cepillo de pelo de Evelyn Sowerby. El patrón de salpicadura corresponde a un solo disparo a corta distancia." } } },
    ev_revolver: { ch: 2, kind: "doc", level: 0,
      name: { en: "Revolver in a hatbox", es: "Revólver en una sombrerera" },
      text: { en: "EXHIBIT JC/4\n\nLeather hatbox, top shelf of the storeroom. Inside, wrapped in a chamois: a .38 revolver, unlicensed, serial number filed off.\nCylinder: five live rounds, one spent case.\nBarrel: fouled, not cleaned since last fired.\n\nCrane's fingerprints on the hatbox catch and on the cylinder.", es: "PRUEBA JC/4\n\nSombrerera de cuero, estante superior de la bodega. Dentro, envuelto en una gamuza: un revólver .38, sin licencia, número de serie limado.\nTambor: cinco balas sin disparar, un casquillo percutido.\nCañón: sucio, no se ha limpiado desde el último disparo.\n\nHuellas de Crane en el cierre de la sombrerera y en el tambor." } },
    ev_ticket: { ch: 2, kind: "image", media: "ticket.jpg", level: 0,
      name: { en: "Dry cleaning ticket", es: "Boleta de tintorería" },
      text: { en: "Found in Crane's leather briefcase on the workbench, under a sheaf of blank Crane Patents letterhead.\n\nSWIFT CLEAN, SALTBY\nFriday 09:40\n1 x ladies' coat, black Persian lamb, full length\nRepair to lining. Name: CRANE", es: "Hallada en el maletín de cuero de Crane sobre el banco, bajo un fajo de hojas membretadas en blanco de Crane Patents.\n\nSWIFT CLEAN, SALTBY\nViernes 09:40\n1 abrigo de dama, astracán negro, largo\nReparar forro. Nombre: CRANE" } },
    ev_acid_invoice: { ch: 2, kind: "doc", level: 0,
      name: { en: "Chemical supplier invoice", es: "Factura del proveedor químico" },
      text: { en: "SALTBY CHEMICAL SUPPLIES LTD\nInvoice 30418\n\nCustomer: Crane Patents Ltd, attn. J. Crane\nDeliver to: Unit 7, Marsh Lane Trading Estate, Saltby\nDelivered: Monday (three days before Mrs Sowerby vanished)\n\n2 x 200 L sulphuric acid, 98%\n1 x 200 L steel drum, acid-resistant lining\n\nSales note: \"Customer says for pickling metal on an engineering prototype. Asked twice whether the lined drum would take a full load.\"", es: "SALTBY CHEMICAL SUPPLIES LTD\nFactura 30418\n\nCliente: Crane Patents Ltd, at. J. Crane\nEntregar en: Unidad 7, Polígono Marsh Lane, Saltby\nEntregado: lunes (tres días antes de que desapareciera la señora Sowerby)\n\n2 tambores de 200 L de ácido sulfúrico al 98%\n1 tambor de acero de 200 L con revestimiento antiácido\n\nNota de ventas: \"El cliente dice que es para decapar metal en un prototipo de ingeniería. Preguntó dos veces si el tambor revestido aguantaba una carga completa.\"" } },
    ev_dennis_statement: { ch: 2, kind: "statement", level: 0,
      name: { en: "Dennis Rook's statement", es: "Declaración de Dennis Rook" },
      text: { en: "Dennis Rook, owner of Rook Fabrications, Unit 6:\n\"I let him the back storeroom for sixty a week, cash. Thursday, quarter to four, his car pulls in and there's a lady with him, older, in a long black fur coat. I left at half four. Friday morning he's in there in an apron and a gas mask and the smell is something terrible. He says it's an experiment. By Monday that lined drum was empty and he'd tipped a load of sludge on the rubble by the yard wall.\"", es: "Dennis Rook, dueño de Rook Fabrications, Unidad 6:\n\"Le alquilé la bodega de atrás por sesenta a la semana, en efectivo. El jueves, a las cuatro menos cuarto, llega su auto y viene una señora con él, mayor, con un abrigo de piel negro y largo. Yo me fui a las cuatro y media. El viernes en la mañana él está ahí con delantal y máscara antigás y el olor es terrible. Dice que es un experimento. Para el lunes ese tambor revestido estaba vacío y había echado un montón de lodo sobre los escombros junto al muro del patio.\"" } },

    ev_sludge: { ch: 3, kind: "image", media: "yard.jpg", level: 1,
      name: { en: "Sludge from the yard wall", es: "Lodo del muro del patio" },
      text: { en: "The forensic team lifts about 200 kg of greasy sludge and soil from the rubble by the yard wall and passes all of it through fine sieves. The material goes to the laboratory for sorting.", es: "El equipo forense levanta unos 200 kg de lodo grasoso y tierra de los escombros junto al muro del patio y lo pasa todo por tamices finos. El material va al laboratorio para su clasificación." },
      lab: { secs: 60, result: { en: "LAB: recovered from the sludge: three human gallstones; small bone fragments from a left foot, adult; the plastic frame and zip of a handbag with red dye residue; a lipstick case; and a complete upper and lower acrylic denture, intact. Acrylic resists acid. Send the denture to her dentist.", es: "LAB: recuperado del lodo: tres cálculos biliares humanos; pequeños fragmentos óseos de un pie izquierdo, adulto; el armazón plástico y el cierre de un bolso con restos de tinte rojo; un estuche de labial; y una dentadura postiza acrílica completa, superior e inferior, intacta. El acrílico resiste el ácido. Envíen la dentadura a su dentista." } } },
    ev_dentist: { ch: 3, kind: "statement", level: 0,
      name: { en: "Dentist's identification", es: "Identificación de la dentista" },
      text: { en: "Dr Anjali Rao, dental surgeon, Halden:\n\"I made this denture for Mrs Evelyn Sowerby three years ago. I still have her plaster casts and it seats on them exactly. The upper left molar was rebuilt by me in March; you can see my repair. There is no doubt. This is hers.\"", es: "Dra. Anjali Rao, cirujana dentista, Halden:\n\"Hice esta dentadura para la señora Evelyn Sowerby hace tres años. Todavía tengo sus modelos de yeso y encaja en ellos con exactitud. El molar superior izquierdo lo reconstruí yo en marzo; se ve mi reparación. No hay duda. Es suya.\"" } },
    ev_coat: { ch: 3, kind: "doc", level: 0,
      name: { en: "The coat at Swift Clean", es: "El abrigo en Swift Clean" },
      text: { en: "SWIFT CLEAN, SALTBY, counter record\n\nItem: ladies' black Persian lamb coat. Handed in Friday 09:40 by a well-spoken man, mid-thirties, who gave the name Crane and paid cash.\n\nOn inspection: embroidered initials \"E.S.\" inside the collar. A hand-sewn patch under the left arm.\n\nHilda Penrose: \"I sewed that patch myself, at Christmas. That is Evelyn's coat.\"", es: "SWIFT CLEAN, SALTBY, registro del mostrador\n\nPrenda: abrigo de dama de astracán negro. Entregado el viernes 09:40 por un hombre de buen hablar, de unos treinta y cinco años, que dio el nombre Crane y pagó en efectivo.\n\nAl revisarlo: iniciales bordadas \"E.S.\" dentro del cuello. Un parche cosido a mano bajo el brazo izquierdo.\n\nHilda Penrose: \"Ese parche lo cosí yo, en Navidad. Es el abrigo de Evelyn.\"" } },
    ev_jewel_sale: { ch: 3, kind: "doc", level: 0,
      name: { en: "Gold buyer's purchase record", es: "Registro de compra del comprador de oro" },
      text: { en: "BENTON GOLD BUYERS, HALDEN, purchase book\n\nFriday 14:15. Seller: Julian Crane, ID: driving licence (copy kept).\n\n1. Diamond solitaire ring, platinum\n2. Sapphire and diamond cluster ring\n3. Gold wristwatch, back engraved \"E from H 1979\"\n4. Pearl necklace, three strands\n\nPaid: 2,100 cash. Seller said the items were \"my late mother's\".", es: "BENTON GOLD BUYERS, HALDEN, libro de compras\n\nViernes 14:15. Vendedor: Julian Crane, identificación: licencia de conducir (copia archivada).\n\n1. Anillo solitario de diamante, platino\n2. Anillo de zafiro y diamantes\n3. Reloj de oro, grabado al dorso \"E from H 1979\"\n4. Collar de perlas, tres hilos\n\nPagado: 2.100 en efectivo. El vendedor dijo que eran \"de mi difunta madre\"." } },

    ev_poa: { ch: 4, kind: "doc", level: 0,
      name: { en: "Power of attorney, Pryce", es: "Poder notarial, Pryce" },
      text: { en: "LASTING POWER OF ATTORNEY, PROPERTY AND FINANCIAL AFFAIRS\n\nDonors: Arthur Pryce, 71, and June Pryce, 68, of 9 Elm Rise, Brennock\nAttorney: Julian Crane, \"family friend\"\nCertificate provider and witness: Robert Halloran, solicitor, Halloran & Co, 4 Mercer Street, Brennock\n\nRegistered: 22 months ago.\nUsed to sell 9 Elm Rise: completed 14 months ago, price 412,000.", es: "PODER NOTARIAL DURADERO, BIENES Y ASUNTOS FINANCIEROS\n\nOtorgantes: Arthur Pryce, 71, y June Pryce, 68, de Elm Rise 9, Brennock\nApoderado: Julian Crane, \"amigo de la familia\"\nCertificador y testigo: Robert Halloran, abogado, Halloran & Co, Mercer Street 4, Brennock\n\nRegistrado: hace 22 meses.\nUsado para vender Elm Rise 9: venta concluida hace 14 meses, precio 412.000." },
      hidden: { en: "The witness signature and Crane's own signature share the same odd looped capital J and the same backward slant.", es: "La firma del testigo y la propia firma de Crane tienen la misma J mayúscula con un lazo raro y la misma inclinación hacia atrás." } },
    ev_solicitor_check: { ch: 4, kind: "doc", level: 0,
      name: { en: "Check on the witnessing solicitor", es: "Verificación del abogado testigo" },
      text: { en: "LAW SOCIETY ROLL: no solicitor named Robert Halloran has ever practised. No firm Halloran & Co.\n\n4 MERCER STREET, BRENNOCK: a mailbox shop. Box 31 was rented for three months, two years ago, by \"R. Halloran\", cash.\nContact number on the rental form: the mobile number registered to Julian Crane.", es: "REGISTRO DEL COLEGIO DE ABOGADOS: nunca ha ejercido un abogado llamado Robert Halloran. No existe la firma Halloran & Co.\n\nMERCER STREET 4, BRENNOCK: una tienda de apartados postales. El apartado 31 fue alquilado por tres meses, hace dos años, por \"R. Halloran\", en efectivo.\nNúmero de contacto en el formulario: el celular registrado a nombre de Julian Crane." } },
    ev_proceeds: { ch: 4, kind: "doc", level: 0,
      name: { en: "Where the sale money went", es: "Adónde fue el dinero de la venta" },
      text: { en: "BANK FRAUD TEAM, summary\n\nSale proceeds of 9 Elm Rise (412,000) paid into a current account in the names A. and J. Pryce, opened online 23 months ago.\nRegistered phone and email: Julian Crane's.\nLogins: from Crane's phone, including from the Carrow Court Hotel wifi.\n\nOut in 14 months: 398,000. Car lease, hotel deposits, tailoring, casino, cash.", es: "EQUIPO ANTIFRAUDE DEL BANCO, resumen\n\nEl producto de la venta de Elm Rise 9 (412.000) se depositó en una cuenta corriente a nombre de A. y J. Pryce, abierta en línea hace 23 meses.\nTeléfono y correo registrados: los de Julian Crane.\nAccesos: desde el teléfono de Crane, incluso desde el wifi del Hotel Carrow Court.\n\nSalidas en 14 meses: 398.000. Arriendo de auto, depósitos de hotel, sastrería, casino, efectivo." } },
    ev_neighbour: { ch: 4, kind: "statement", level: 0,
      name: { en: "Elm Rise neighbour's statement", es: "Declaración del vecino de Elm Rise" },
      text: { en: "Mr Colin Fairley, 11 Elm Rise:\n\"Arthur had a young engineer helping him with some gadget he'd invented. Lovely manners. Two years ago, in March, the three of them drove off in the engineer's car and Arthur and June never came back. A week later the young man came with a van and a letter from Arthur saying they'd gone to Australia to be near June's cousin. Then a postcard, typed. June never typed anything in her life.\"", es: "Sr. Colin Fairley, Elm Rise 11:\n\"Arthur tenía a un ingeniero joven que lo ayudaba con un aparato que había inventado. Muy educado. Hace dos años, en marzo, los tres se fueron en el auto del ingeniero y Arthur y June nunca volvieron. Una semana después el joven llegó con una camioneta y una carta de Arthur que decía que se habían ido a Australia para estar cerca de una prima de June. Luego una postal, escrita a máquina. June no escribió a máquina nada en su vida.\"" } },
    ev_old_invoice: { ch: 4, kind: "doc", level: 0,
      name: { en: "Older acid order", es: "Pedido antiguo de ácido" },
      text: { en: "SALTBY CHEMICAL SUPPLIES LTD, order history: CRANE, J.\n\nInvoice 22907, two years ago, early March\nDeliver to: Garage 3, Kell Mews, Brennock\n2 x 200 L sulphuric acid, 98%\n1 x 200 L steel drum, acid-resistant lining\n\nDelivered four days before the Pryces were last seen.", es: "SALTBY CHEMICAL SUPPLIES LTD, historial de pedidos: CRANE, J.\n\nFactura 22907, hace dos años, a principios de marzo\nEntregar en: Garaje 3, Kell Mews, Brennock\n2 tambores de 200 L de ácido sulfúrico al 98%\n1 tambor de acero de 200 L con revestimiento antiácido\n\nEntregado cuatro días antes de que vieran a los Pryce por última vez." } },
    ev_drain: { ch: 4, kind: "doc", level: 0,
      name: { en: "Sump trap, Garage 3", es: "Sifón del desagüe, Garaje 3" },
      text: { en: "SCENE NOTE, Garage 3, Kell Mews\n\nRented two years ago by J. Crane, three months, cash. Concrete floor etched pale around the floor drain. The sump trap below has never been emptied. Silt removed and bagged for the laboratory.", es: "NOTA DE ESCENA, Garaje 3, Kell Mews\n\nAlquilado hace dos años por J. Crane, tres meses, en efectivo. El piso de concreto está decolorado alrededor del desagüe. El sifón de abajo nunca se vació. Se retiró el sedimento y se embolsó para el laboratorio." },
      lab: { secs: 45, result: { en: "LAB: in the silt, a titanium hip joint component with its serial number intact. Manufacturer's registry: implanted in Arthur Pryce at Brennock General Hospital eight years ago. Also a small gold wedding band, engraved \"A & J\".", es: "LAB: en el sedimento, un componente de prótesis de cadera de titanio con su número de serie intacto. Registro del fabricante: implantado a Arthur Pryce en el Hospital General de Brennock hace ocho años. También una pequeña argolla de matrimonio de oro, grabada \"A & J\"." } } }
  },

  /* ---------- places ---------- */
  locations: [
    { id: "hotel", ch: 1, img: "cover.jpg", name: { en: "Carrow Court Hotel", es: "Hotel Carrow Court" },
      note: { en: "Long-stay residents, a dining room with fixed tables, a porter who notices things.", es: "Residentes de larga estadía, un comedor con mesas asignadas, un portero que se fija en todo." },
      actions: [
        { label: { en: "Search Evelyn's room", es: "Registrar la habitación de Evelyn" }, gives: ["ev_diary"] },
        { label: { en: "Open her jewellery box", es: "Abrir su joyero" }, gives: ["ev_jewel_list"] },
        { label: { en: "Ask the manager about Mr Crane's account", es: "Preguntar al gerente por la cuenta del señor Crane" }, gives: ["ev_hotel_bill"] },
        { label: { en: "Read the visitors' book", es: "Leer el libro de visitas" }, gives: ["ev_visitor_log"] } ] },
    { id: "records", ch: 1, name: { en: "Records desk", es: "Oficina de registros" },
      actions: [ { label: { en: "Run a check on Julian Crane", es: "Consultar antecedentes de Julian Crane" }, gives: ["ev_record"] } ] },
    { id: "solicitor", ch: 1, name: { en: "Whitlow & Greaves, solicitors", es: "Whitlow & Greaves, abogados" },
      actions: [ { label: { en: "Ask who inherits", es: "Preguntar quién hereda" }, gives: ["ev_will"] } ] },
    { id: "council", ch: 1, name: { en: "Halden Council licensing office", es: "Oficina de licencias del Concejo de Halden" },
      actions: [ { label: { en: "Check Rupert Sowerby's Thursday", es: "Verificar el jueves de Rupert Sowerby" }, gives: ["ev_rupert_alibi"] } ] },

    { id: "unit", ch: 2, img: "workshop.jpg", name: { en: "Unit 7, Marsh Lane Trading Estate, Saltby", es: "Unidad 7, Polígono Marsh Lane, Saltby" },
      note: { en: "A rented storeroom behind a metal fabrication shop. It smells sharp and sour.", es: "Una bodega alquilada detrás de un taller de metalurgia. Huele agrio y penetrante." },
      actions: [
        { label: { en: "Open the storeroom", es: "Abrir la bodega" }, gives: ["ev_unit"] },
        { label: { en: "Examine the wall by the bench", es: "Examinar la pared junto al banco" }, gives: ["ev_bench"], needs: ["ev_unit"] },
        { label: { en: "Take down the hatbox", es: "Bajar la sombrerera" }, gives: ["ev_revolver"], needs: ["ev_unit"] },
        { label: { en: "Open Crane's briefcase", es: "Abrir el maletín de Crane" }, gives: ["ev_ticket"] },
        { label: { en: "Knock at Unit 6 next door", es: "Tocar en la Unidad 6, al lado" }, gives: ["ev_dennis_statement"], meet: "dennis" } ] },
    { id: "supplier", ch: 2, name: { en: "Saltby Chemical Supplies", es: "Saltby Chemical Supplies" },
      actions: [ { label: { en: "Ask about deliveries to Unit 7", es: "Preguntar por entregas a la Unidad 7" }, gives: ["ev_acid_invoice"] } ] },

    { id: "yard", ch: 3, img: "yard.jpg", level: 1, name: { en: "The yard behind Unit 7", es: "El patio detrás de la Unidad 7" },
      note: { en: "Rubble, nettles and a dark greasy patch along the wall.", es: "Escombros, ortigas y una mancha oscura y grasosa a lo largo del muro." },
      actions: [ { label: { en: "Sift the sludge by the wall", es: "Tamizar el lodo junto al muro" }, gives: ["ev_sludge"] } ] },
    { id: "dentist", ch: 3, needsLab: "ev_sludge", name: { en: "Dr Rao's dental practice", es: "Consultorio dental de la Dra. Rao" },
      lockedNote: { en: "Nothing to show a dentist yet. Wait for the laboratory.", es: "Todavía no hay nada que mostrarle a una dentista. Espere al laboratorio." },
      actions: [ { label: { en: "Show her the denture", es: "Mostrarle la dentadura" }, gives: ["ev_dentist"] } ] },
    { id: "cleaner", ch: 3, name: { en: "Swift Clean, Saltby", es: "Swift Clean, Saltby" },
      actions: [ { label: { en: "Hand over the ticket", es: "Entregar la boleta" }, gives: ["ev_coat"], needs: ["ev_ticket"] } ] },
    { id: "gold", ch: 3, name: { en: "Benton Gold Buyers, Halden", es: "Benton Gold Buyers, Halden" },
      actions: [ { label: { en: "Check last week's purchases", es: "Revisar las compras de la semana pasada" }, gives: ["ev_jewel_sale"] } ] },

    { id: "elmrise", ch: 4, img: "house.jpg", name: { en: "9 Elm Rise, Brennock", es: "Elm Rise 9, Brennock" },
      note: { en: "New owners, new curtains. Next door, a man who has been waiting two years for someone to ask.", es: "Dueños nuevos, cortinas nuevas. Al lado, un hombre que lleva dos años esperando que alguien le pregunte." },
      actions: [ { label: { en: "Talk to the neighbour", es: "Hablar con el vecino" }, gives: ["ev_neighbour"] } ] },
    { id: "registry", ch: 4, name: { en: "Law Society and Mercer Street", es: "Colegio de Abogados y Mercer Street" },
      actions: [ { label: { en: "Look for solicitor Robert Halloran", es: "Buscar al abogado Robert Halloran" }, gives: ["ev_solicitor_check"] } ] },
    { id: "bank", ch: 4, name: { en: "Bank fraud team", es: "Equipo antifraude del banco" },
      actions: [ { label: { en: "Trace the house sale money", es: "Rastrear el dinero de la venta" }, gives: ["ev_proceeds"] } ] },
    { id: "supplier2", ch: 4, name: { en: "Saltby Chemical Supplies, archive", es: "Saltby Chemical Supplies, archivo" },
      actions: [ { label: { en: "Search Crane's older orders", es: "Buscar pedidos antiguos de Crane" }, gives: ["ev_old_invoice"] } ] },
    { id: "mews", ch: 4, name: { en: "Garage 3, Kell Mews, Brennock", es: "Garaje 3, Kell Mews, Brennock" },
      actions: [ { label: { en: "Lift the drain cover", es: "Levantar la tapa del desagüe" }, gives: ["ev_drain"], needs: ["ev_old_invoice"] } ] }
  ],

  /* ---------- people ---------- */
  people: {
    julian: { ch: 1, img: "julian.jpg", loops: { calm: "julian_calm.mp4", nervous: "julian_nervous.mp4" }, voice: "buttery", name: "Julian Crane", age: 39,
      role: { en: "Hotel resident, \"engineer and inventor\"", es: "Residente del hotel, \"ingeniero e inventor\"" },
      persona: "Julian Crane, 39, calls himself an engineer and inventor and the director of Crane Patents Ltd. Immaculate suit, silk tie, smooth and charming, fond of long sentences and little jokes; he treats the detective as a slightly slow but likeable audience and enjoys being the cleverest person in the room. When cornered he becomes cold and grandiose rather than frightened. You are guilty: you shot Evelyn Sowerby in your rented storeroom in Saltby and destroyed her body in a drum of sulphuric acid, because you were broke and she wore her wealth on her fingers. You believe, wrongly, that without a body there can be no murder conviction. Two years ago you did the same to Arthur and June Pryce and sold their house with a forged power of attorney. You will never volunteer any of this.",
      story: "Mrs Sowerby was interested in your artificial fingernail invention. You agreed to meet her at 14:30 on Thursday outside Harrow & Finch and drive her to your workshop in Saltby. She never turned up. You waited an hour, drove to Saltby alone, worked, and were back for dinner. On Saturday you kindly went with Mrs Penrose to report her missing. Your business is doing well; a large patent cheque is due any day.",
      deny: "Deny or deflect: that Evelyn was ever in your car, your criminal record, money troubles, buying acid for anything but metalwork, owning a gun, the coat, the jewellery. Never admit to any killing. If the Pryces come up, they are old friends who emigrated to Australia.",
      composure: 90,
      secrets: [
        { id: "s_julian_saltby", on: ["ev_anpr", "ev_dennis_statement"],
          brief: "You admit Evelyn did come with you to Saltby on Thursday. You now claim you showed her the workshop and dropped her at Saltby station at about five, and that she said she would take the train home. You lied 'because you knew how it would look'.",
          line: { en: "Very well. She came. I showed her the workshop, she was cold and bored, and I dropped her at Saltby station at five. I said nothing because I knew exactly how it would look. You see? It looks dreadful. It means nothing.", es: "Está bien. Vino. Le mostré el taller, tenía frío y se aburrió, y la dejé en la estación de Saltby a las cinco. No dije nada porque sabía exactamente cómo se vería. ¿Ve? Se ve terrible. No significa nada." } },
        { id: "s_julian_record", on: ["ev_record"],
          brief: "Your record is out. You call the convictions youthful mistakes, say you paid for them, and insist that an inventor needs capital and banks have no imagination. You still claim to be an engineer 'in spirit'.",
          line: { en: "Youthful errors, detective. I paid for every one of them. An inventor needs capital, and banks have no imagination. I am an engineer in every way that matters.", es: "Errores de juventud, detective. Pagué por cada uno. Un inventor necesita capital, y los bancos no tienen imaginación. Soy ingeniero en todo lo que importa." } },
        { id: "s_julian_boast", needs: ["s_julian_saltby"], on: ["ev_unit", "ev_acid_invoice", "ev_revolver", "ev_bench"], count: 2,
          brief: "Faced with the storeroom, you drop the charm and become smug and superior. You hint, without confessing, that Evelyn has 'disappeared completely' and that nothing will ever be found, and you remind the detective that there can be no murder case without a body. You ask, as if idly, how often people are released from secure hospitals.",
          line: { en: "Mrs Sowerby has disappeared completely, detective, and no trace of her will ever be found. You cannot prove murder without a body. Tell me, out of interest: how often do people get out of a secure hospital?", es: "La señora Sowerby desapareció por completo, detective, y nunca se encontrará rastro de ella. No se puede probar un asesinato sin cuerpo. Dígame, por curiosidad: ¿cada cuánto sale alguien de un hospital psiquiátrico penitenciario?" } },
        { id: "s_julian_found", needs: ["s_julian_boast"], on: ["ev_dentist"],
          brief: "The denture has been identified. Your composure breaks into something colder and stranger. You do not confess in detail, but you say Evelyn was not the first, that there were others, and that the detective will never find them. You start talking about yourself as if you were a case study.",
          line: { en: "Her teeth. Of course. Acrylic. How very disappointing. You think she was the first? There were others, detective. You will never find them.", es: "Su dentadura. Claro. Acrílico. Qué decepcionante. ¿Cree que ella fue la primera? Hubo otros, detective. Nunca los va a encontrar." } },
        { id: "s_julian_pryce", on: ["ev_poa", "ev_solicitor_check"],
          brief: "Shown the Pryce power of attorney, you insist Arthur signed it in front of you, that the Pryces are alive and well in Perth, Australia, and that selling the house was a favour. You are visibly enjoying the game again.",
          line: { en: "Arthur signed that in front of me with his own fountain pen. They are in Perth, enjoying the sunshine. I sold the house as a favour. You may write to them.", es: "Arthur lo firmó delante de mí con su propia pluma. Están en Perth, disfrutando del sol. Vendí la casa como un favor. Puede escribirles." } },
        { id: "s_julian_end", needs: ["s_julian_pryce"], on: ["ev_drain"],
          brief: "The serial-numbered hip joint ends the game. You go quiet, then say you should have thought of the metal, and ask for a psychiatrist rather than a lawyer. You still do not give a full confession.",
          line: { en: "Titanium. Arthur's hip. I should have thought of the metal. I would like to see a doctor now. A psychiatrist, not a lawyer.", es: "Titanio. La cadera de Arthur. Debí pensar en el metal. Ahora quiero ver a un médico. Un psiquiatra, no un abogado." } }
      ],
      quick: [
        { q: { en: "When did you last see Mrs Sowerby?", es: "¿Cuándo vio por última vez a la señora Sowerby?" }, a: { en: "Thursday lunch, at the hotel. We agreed to meet at half past two outside Harrow & Finch. I waited an hour in the cold like a fool. She never came.", es: "El jueves al almuerzo, en el hotel. Quedamos a las dos y media frente a Harrow & Finch. La esperé una hora con frío como un tonto. Nunca llegó." } },
        { q: { en: "What do you invent?", es: "¿Qué inventa usted?" }, a: { en: "A dozen things. At the moment, a new kind of artificial fingernail. Mrs Sowerby adored the idea. There is a fortune in it, detective, if one has a little capital.", es: "Una docena de cosas. Ahora, un nuevo tipo de uña postiza. A la señora Sowerby le encantaba la idea. Ahí hay una fortuna, detective, si uno tiene un poco de capital." } },
        { q: { en: "Why did you go with Mrs Penrose to report her missing?", es: "¿Por qué acompañó a la señora Penrose a hacer la denuncia?" }, a: { en: "Because Hilda was in a state and someone had to be practical. I am a practical man. Isn't that what you want from a witness?", es: "Porque Hilda estaba muy alterada y alguien tenía que ser práctico. Soy un hombre práctico. ¿No es eso lo que quiere de un testigo?" } },
        { q: { en: "What do you keep at the Saltby workshop?", es: "¿Qué guarda en el taller de Saltby?" }, a: { en: "Tools. Prototypes. Chemicals for treating metal. Nothing that would interest a policeman.", es: "Herramientas. Prototipos. Químicos para tratar metal. Nada que le interese a la policía." } }
      ] },

    hilda: { ch: 1, img: "hilda.jpg", loops: { calm: "hilda_calm.mp4", nervous: "hilda_nervous.mp4" }, voice: "glassy", name: "Hilda Penrose", age: 74,
      role: { en: "Evelyn's friend, hotel resident", es: "Amiga de Evelyn, residente del hotel" },
      persona: "Hilda Penrose, 74, retired piano teacher, a long-stay resident at the Carrow Court Hotel and Evelyn Sowerby's closest friend there. Brisk, precise, a little old-fashioned, fiercely loyal. Frightened for Evelyn but not easily flustered.",
      story: "You and Evelyn eat at neighbouring tables every night. On Thursday at lunch Evelyn told you she was going with Mr Crane to see his workshop that afternoon, about his fingernail idea, and you told her to wrap up warm. She never came to dinner. On Friday Mr Crane told you she had not turned up to meet him. On Saturday he offered to drive you to the police station and did most of the talking. You find him charming and are now ashamed of it. You sewed a patch under the left arm of Evelyn's black Persian lamb coat at Christmas.",
      deny: "You have nothing to hide. You did not see Evelyn leave the hotel. You do not know Rupert well; Evelyn said he was always short of money but 'not a bad boy'.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "What did Evelyn tell you on Thursday?", es: "¿Qué le dijo Evelyn el jueves?" }, a: { en: "At lunch she said Mr Crane was taking her to see his workshop that afternoon. Something about fingernails. I told her to wear her lamb coat.", es: "En el almuerzo me dijo que el señor Crane la llevaría a ver su taller esa tarde. Algo de uñas. Le dije que se pusiera su abrigo de astracán." } },
        { q: { en: "What do you make of Julian Crane?", es: "¿Qué opina de Julian Crane?" }, a: { en: "Until this week I thought he was the most charming man in the building. He drove me to the police himself. Now I keep thinking about how much he talked.", es: "Hasta esta semana pensaba que era el hombre más encantador del edificio. Él mismo me llevó a la policía. Ahora no dejo de pensar en lo mucho que habló." } },
        { q: { en: "Would you know Evelyn's coat?", es: "¿Reconocería el abrigo de Evelyn?" }, a: { en: "Anywhere. I sewed a patch under the left arm at Christmas because she would not buy a new one.", es: "En cualquier parte. Le cosí un parche bajo el brazo izquierdo en Navidad porque no quería comprarse otro." } }
      ] },

    rupert: { ch: 1, img: "rupert.jpg", loops: { calm: "rupert_calm.mp4", nervous: "rupert_nervous.mp4" }, voice: "rounded", name: "Rupert Sowerby", age: 46,
      role: { en: "Evelyn's nephew and heir", es: "Sobrino y heredero de Evelyn" },
      persona: "Rupert Sowerby, 46, owner of The Cellar Door, a struggling wine bar in Halden. Defensive, sarcastic, tired, quick to take offence; under it, genuinely fond of his aunt. You are innocent. You lied at first about when you last saw her because you are ashamed of the quarrel.",
      story: "At first you say you have not seen your aunt for a couple of months. The truth: on Wednesday evening you visited her at the hotel to ask for 40,000 to keep your bar open, she refused, and you raised your voice and left at about 19:45. On Thursday you were at a council licensing hearing about your bar from 14:00 to 17:25, then behind your own bar until after 01:00. You know you are her heir and you know how that looks.",
      deny: "At first deny the Wednesday visit. Deny any involvement in her disappearance. You have never heard of Saltby or Unit 7. You know Julian Crane only as 'some smoothie at the hotel' your aunt mentioned once.",
      composure: 70,
      secrets: [
        { id: "s_rupert_visit", on: ["ev_visitor_log", "ev_diary"],
          brief: "You admit you visited your aunt on Wednesday to ask for 40,000 for the bar, that she refused and you argued loudly, and that you lied out of shame. You insist you left at a quarter to eight and that she was fine.",
          line: { en: "All right, I was there on Wednesday. I asked for forty thousand to keep the bar alive. She said no, I shouted, I left. I lied because I'm ashamed of it, not because I hurt her.", es: "Está bien, estuve ahí el miércoles. Le pedí cuarenta mil para salvar el bar. Me dijo que no, grité, me fui. Mentí porque me da vergüenza, no porque le hiciera daño." } },
        { id: "s_rupert_will", on: ["ev_will"],
          brief: "You know you are the heir. You are bitter about the suggestion and say you would rather have your aunt than her money. You point out you were in front of a council committee all Thursday afternoon.",
          line: { en: "Yes, I'm in the will. I'd rather have her. And on Thursday afternoon I was being grilled by a council committee for three and a half hours. Ask them.", es: "Sí, estoy en el testamento. Preferiría tenerla a ella. Y el jueves por la tarde un comité del concejo me estuvo interrogando tres horas y media. Pregúnteles." } }
      ],
      quick: [
        { q: { en: "When did you last see your aunt?", es: "¿Cuándo vio a su tía por última vez?" }, a: { en: "A while ago. A couple of months. We're not the sort of family that does Sunday lunch.", es: "Hace tiempo. Un par de meses. No somos de esas familias que almuerzan juntas los domingos." } },
        { q: { en: "Where were you on Thursday afternoon?", es: "¿Dónde estuvo el jueves por la tarde?" }, a: { en: "At the council offices, fighting for my licence, from two until half five. Then at my bar till gone one. Half of Halden saw me pour wine.", es: "En el concejo, peleando por mi licencia, de dos a cinco y media. Luego en mi bar hasta pasada la una. Medio Halden me vio servir vino." } },
        { q: { en: "Do you know Julian Crane?", es: "¿Conoce a Julian Crane?" }, a: { en: "Some smoothie at the hotel. Aunt Evelyn said he was 'an engineer with lovely manners'. I said that's what they all say.", es: "Un tipo muy zalamero del hotel. La tía Evelyn decía que era \"un ingeniero con muy buenos modales\". Yo le dije que eso dicen todos." } }
      ] },

    dennis: { ch: 2, hidden: true, img: "dennis.jpg", loops: { calm: "dennis_calm.mp4", nervous: "dennis_nervous.mp4" }, voice: "rounded", name: "Dennis Rook", age: 61,
      role: { en: "Owner of the unit next door", es: "Dueño de la unidad vecina" },
      persona: "Dennis Rook, 61, owner of Rook Fabrications, a small metalwork shop on the Marsh Lane estate. Plain spoken, gruff, practical, a little guilty that he took cash and asked no questions. Honest witness.",
      story: "You let your back storeroom to Julian Crane for sixty a week, cash, for about two months. On Thursday at about 15:45 you saw his car arrive with an older lady in a long black fur coat. You left at 16:30. On Friday morning Crane was in the storeroom in a rubber apron and gas mask and the smell was terrible; he said it was an experiment. By Monday the lined drum was empty and he had tipped sludge onto the rubble by the yard wall. You once saw a leather hatbox on his shelf; he said it held drawing instruments.",
      deny: "You did not see the lady leave. You did not go into the storeroom while he was there.",
      composure: 100,
      secrets: [
        { id: "s_dennis_box", on: ["ev_revolver"],
          brief: "You recognise the hatbox. Crane told you it held his drawing instruments. You are shaken that you had a gun next door for weeks.",
          line: { en: "That's the hatbox. He told me it was his drawing instruments. A gun. In my building. For weeks.", es: "Esa es la sombrerera. Me dijo que eran sus instrumentos de dibujo. Un arma. En mi edificio. Durante semanas." } }
      ],
      quick: [
        { q: { en: "What did you see on Thursday?", es: "¿Qué vio el jueves?" }, a: { en: "Quarter to four, his car, and a lady with him. Older, grey hair, long black fur coat. I remember thinking she was dressed for the opera, not for Marsh Lane.", es: "A las cuatro menos cuarto, su auto, y una señora con él. Mayor, canosa, abrigo largo de piel negro. Me acuerdo que pensé que iba vestida para la ópera, no para Marsh Lane." } },
        { q: { en: "What happened to the drum?", es: "¿Qué pasó con el tambor?" }, a: { en: "Friday it stank like nothing I've known. Monday it was empty and there was a mess of grey sludge on the rubble by the wall. He said waste from his experiment.", es: "El viernes apestaba como nada que yo conozca. El lunes estaba vacío y había un montón de lodo gris sobre los escombros junto al muro. Dijo que eran desechos de su experimento." } },
        { q: { en: "Why didn't you ask questions?", es: "¿Por qué no hizo preguntas?" }, a: { en: "Sixty a week, cash, and a man in a good suit. I'm not proud of it.", es: "Sesenta a la semana, en efectivo, y un hombre de buen traje. No estoy orgulloso." } }
      ] }
  },

  /* ---------- dispatch ---------- */
  dispatch: [
    { id: "d_tip", when: { started: true }, delay: 45, from: "Sgt. Okafor",
      text: { en: "One thing from the front desk: Crane did not just come in with Mrs Penrose, he asked the desk sergeant how long before a missing person is 'presumed'. Helpful men ask odd questions. Start with her room.", es: "Un detalle de recepción: Crane no solo vino con la señora Penrose, le preguntó al sargento de guardia cuánto tiempo pasa antes de que a un desaparecido se le \"presuma\" muerto. Los hombres serviciales hacen preguntas raras. Empiece por la habitación de ella." } },
    { id: "d_anpr", when: { found: "ev_diary" }, delay: 30, from: { en: "Traffic camera unit", es: "Unidad de cámaras de tráfico" }, gives: ["ev_anpr"],
      text: { en: "You asked about Crane's car on Thursday. Three hits, two southbound towards Saltby, one coming back. Have a look at who is in the passenger seat on the way down. Results are in your evidence.", es: "Preguntó por el auto de Crane el jueves. Tres registros, dos hacia el sur rumbo a Saltby, uno de vuelta. Fíjese en quién va en el asiento del copiloto a la ida. Los resultados están en su evidencia." } },
    { id: "d_hospital", when: { secret: "s_julian_boast" }, delay: 25, from: "Sgt. Okafor",
      text: { en: "He has already asked the duty solicitor about secure hospitals. He is building himself an insanity story, and he is sure we have nothing. He thinks no body means no case. That is a myth. Get me what is in that yard.", es: "Ya le preguntó al abogado de guardia por los hospitales psiquiátricos penitenciarios. Se está armando una historia de locura, y está seguro de que no tenemos nada. Cree que sin cuerpo no hay caso. Eso es un mito. Tráigame lo que hay en ese patio." } },
    { id: "d_lab", when: { labDone: "ev_sludge" }, delay: 5, from: { en: "Forensic lab", es: "Laboratorio forense" },
      text: { en: "Three days of sieving, detective. The acid did not take everything. There is a complete denture in there. Find her dentist.", es: "Tres días tamizando, detective. El ácido no se llevó todo. Hay una dentadura completa. Busque a su dentista." } },
    { id: "d_twist", when: { closed: true }, delay: 20, twist: true, from: { en: "Land Registry fraud unit", es: "Unidad antifraude del Registro de la Propiedad" }, gives: ["ev_poa"],
      text: { en: "Detective, your man's name hit our system. Two years ago a retired couple in Brennock, Arthur and June Pryce, 'emigrated'. Fourteen months ago their house was sold under a power of attorney naming Julian Crane. Nobody has heard their voices since. The document is in your evidence.", es: "Detective, el nombre de su hombre saltó en nuestro sistema. Hace dos años una pareja jubilada de Brennock, Arthur y June Pryce, \"emigró\". Hace catorce meses su casa se vendió con un poder notarial a nombre de Julian Crane. Nadie ha oído su voz desde entonces. El documento está en su evidencia." } }
  ],

  /* ---------- deductions ---------- */
  deductions: [
    { id: 1, ch: 1, q: { en: "Is Crane's statement true?", es: "¿Es cierta la declaración de Crane?" },
      concl: { en: "No. Evelyn planned to go with him, and a camera puts her in his car heading for Saltby at 14:52. He came back alone.", es: "No. Evelyn pensaba ir con él, y una cámara la ubica en su auto rumbo a Saltby a las 14:52. Él volvió solo." },
      needs: ["ev_crane_statement", "ev_diary", "ev_anpr"],
      hints: [
        { en: "He says she never turned up. Who else knew about the appointment?", es: "Él dice que ella nunca llegó. ¿Quién más sabía de la cita?" },
        { en: "Search her room, then wait for the traffic cameras on his car.", es: "Registre su habitación y espere las cámaras de tráfico sobre su auto." },
        { en: "Attach Crane's statement, Evelyn's pocket diary and the traffic camera hits.", es: "Adjunte la declaración de Crane, la agenda de bolsillo de Evelyn y los registros de las cámaras de tráfico." } ] },
    { id: 2, ch: 1, q: { en: "Who is Julian Crane really?", es: "¿Quién es realmente Julian Crane?" },
      concl: { en: "Not an engineer. A convicted forger and fraudster with no patents, weeks behind on his hotel bill, who had already tried to borrow from Evelyn.", es: "No es ingeniero. Es un falsificador y estafador condenado, sin patentes, con semanas de atraso en el hotel, que ya había intentado pedirle dinero a Evelyn." },
      needs: ["ev_record", "ev_hotel_bill"],
      hints: [
        { en: "His card says engineer. What do the records say?", es: "Su tarjeta dice ingeniero. ¿Qué dicen los registros?" },
        { en: "Run his name, and ask the hotel manager how he pays his bills.", es: "Consulte su nombre y pregunte al gerente del hotel cómo paga sus cuentas." },
        { en: "Attach the records check on Julian Crane and Mr Crane's hotel account.", es: "Adjunte la consulta de antecedentes de Julian Crane y la cuenta de hotel del señor Crane." } ] },
    { id: 3, ch: 1, q: { en: "Could Rupert Sowerby have done it?", es: "¿Pudo haberlo hecho Rupert Sowerby?" },
      concl: { en: "No. He lied about Wednesday's quarrel, but while Evelyn sat in Crane's car on Thursday afternoon, Rupert was giving evidence before a council committee.", es: "No. Mintió sobre la discusión del miércoles, pero mientras Evelyn iba en el auto de Crane el jueves por la tarde, Rupert declaraba ante un comité del concejo." },
      needs: ["ev_rupert_alibi", "ev_anpr"],
      hints: [
        { en: "The heir with debts always looks guilty. Where was he when she vanished?", es: "El heredero endeudado siempre parece culpable. ¿Dónde estaba cuando ella desapareció?" },
        { en: "Check his licensing hearing and compare the times with the traffic cameras.", es: "Verifique su audiencia de licencias y compare las horas con las cámaras de tráfico." },
        { en: "Attach the licensing hearing minutes and the traffic camera hits.", es: "Adjunte el acta de la audiencia de licencias y los registros de las cámaras de tráfico." } ] },

    { id: 4, ch: 2, q: { en: "Did Evelyn reach the workshop?", es: "¿Llegó Evelyn al taller?" },
      concl: { en: "Yes. The neighbour saw her arrive in her fur coat, and the next morning Crane was handing that same coat in to a dry cleaner.", es: "Sí. El vecino la vio llegar con su abrigo de piel, y a la mañana siguiente Crane entregaba ese mismo abrigo en una tintorería." },
      needs: ["ev_dennis_statement", "ev_ticket"],
      hints: [
        { en: "Someone at the estate must have seen the car arrive.", es: "Alguien en el polígono tuvo que ver llegar el auto." },
        { en: "Talk to the man next door and look inside Crane's briefcase.", es: "Hable con el hombre de al lado y mire dentro del maletín de Crane." },
        { en: "Attach Dennis Rook's statement and the dry cleaning ticket.", es: "Adjunte la declaración de Dennis Rook y la boleta de tintorería." } ] },
    { id: 5, ch: 2, q: { en: "Was it planned?", es: "¿Fue planeado?" },
      concl: { en: "Yes. Crane had the acid and a lined drum delivered three days before he drove her down, and the protective gear was waiting by the door.", es: "Sí. Crane hizo entregar el ácido y un tambor revestido tres días antes de llevarla, y el equipo de protección esperaba junto a la puerta." },
      needs: ["ev_acid_invoice", "ev_unit"],
      hints: [
        { en: "Look at the dates. What was in that storeroom before she arrived?", es: "Fíjese en las fechas. ¿Qué había en esa bodega antes de que ella llegara?" },
        { en: "Open the storeroom and ask the chemical supplier what they delivered and when.", es: "Abra la bodega y pregunte al proveedor químico qué entregó y cuándo." },
        { en: "Attach the storeroom photo and the chemical supplier invoice.", es: "Adjunte la foto de la bodega y la factura del proveedor químico." } ] },
    { id: 6, ch: 2, q: { en: "How did she die?", es: "¿Cómo murió?" },
      concl: { en: "She was shot once at close range beside the workbench, with the revolver Crane hid in a hatbox.", es: "Recibió un disparo a corta distancia junto al banco de trabajo, con el revólver que Crane escondía en una sombrerera." },
      needs: ["ev_revolver", "ev_bench"],
      hints: [
        { en: "Someone scrubbed one patch of that wall very hard.", es: "Alguien restregó con mucha fuerza una parte de esa pared." },
        { en: "Examine the wall by the bench and send it to the lab. Then check the top shelf.", es: "Examine la pared junto al banco y envíela al laboratorio. Luego revise el estante superior." },
        { en: "Attach the revolver in a hatbox and the wall beside the workbench.", es: "Adjunte el revólver en una sombrerera y la pared junto al banco de trabajo." } ] },

    { id: 7, ch: 3, q: { en: "Crane says there is no body. Is he right?", es: "Crane dice que no hay cuerpo. ¿Tiene razón?" },
      concl: { en: "No. The acid did not destroy everything. Her dentist identified the denture found in the sludge as Evelyn's.", es: "No. El ácido no lo destruyó todo. Su dentista identificó la dentadura hallada en el lodo como la de Evelyn." },
      needs: ["ev_sludge", "ev_dentist"],
      hints: [
        { en: "Dennis said where the drum was emptied.", es: "Dennis dijo dónde se vació el tambor." },
        { en: "Sift the sludge by the yard wall, wait for the lab, then visit her dentist.", es: "Tamice el lodo junto al muro del patio, espere al laboratorio y luego visite a su dentista." },
        { en: "Attach the sludge from the yard wall and the dentist's identification.", es: "Adjunte el lodo del muro del patio y la identificación de la dentista." } ] },
    { id: 8, ch: 3, q: { en: "What did Crane gain?", es: "¿Qué ganó Crane?" },
      concl: { en: "Everything she carried. He sold her rings, watch and pearls the next day, put her coat in for cleaning, and paid his hotel bill in cash.", es: "Todo lo que ella llevaba. Vendió sus anillos, el reloj y las perlas al día siguiente, llevó su abrigo a la tintorería y pagó el hotel en efectivo." },
      needs: ["ev_jewel_sale", "ev_jewel_list", "ev_coat"],
      hints: [
        { en: "She always wore her rings and watch. Where are they now?", es: "Siempre usaba sus anillos y su reloj. ¿Dónde están ahora?" },
        { en: "Compare her insurance schedule with what a gold buyer bought, and collect the coat with the ticket.", es: "Compare su inventario de seguro con lo que compró un comprador de oro, y recoja el abrigo con la boleta." },
        { en: "Attach the gold buyer's purchase record, the jewellery insurance schedule and the coat at Swift Clean.", es: "Adjunte el registro del comprador de oro, el inventario de seguro de joyas y el abrigo en Swift Clean." } ] },

    { id: 9, ch: 4, q: { en: "How did Crane get the Pryces' house?", es: "¿Cómo se quedó Crane con la casa de los Pryce?" },
      concl: { en: "With a forged power of attorney witnessed by a solicitor who never existed, and the money went into an account he controlled.", es: "Con un poder notarial falso, certificado por un abogado que nunca existió, y el dinero fue a una cuenta que él controlaba." },
      needs: ["ev_poa", "ev_solicitor_check", "ev_proceeds"],
      hints: [
        { en: "A power of attorney is only as good as its witness.", es: "Un poder notarial vale lo que vale su testigo." },
        { en: "Look for solicitor Robert Halloran, and ask the bank where the sale money went.", es: "Busque al abogado Robert Halloran y pregunte al banco adónde fue el dinero de la venta." },
        { en: "Attach the power of attorney, the check on the witnessing solicitor and where the sale money went.", es: "Adjunte el poder notarial, la verificación del abogado testigo y adónde fue el dinero de la venta." } ] },
    { id: 10, ch: 4, q: { en: "What happened to Arthur and June Pryce?", es: "¿Qué les pasó a Arthur y June Pryce?" },
      concl: { en: "They never reached Australia. Crane had acid delivered to a garage he rented, and Arthur's own hip joint was in the drain.", es: "Nunca llegaron a Australia. Crane hizo entregar ácido en un garaje que alquilaba, y la prótesis de cadera de Arthur estaba en el desagüe." },
      needs: ["ev_neighbour", "ev_old_invoice", "ev_drain"],
      hints: [
        { en: "He used the same method before. Who sold him the acid this time?", es: "Ya había usado el mismo método. ¿Quién le vendió el ácido esa vez?" },
        { en: "Ask the neighbour what happened, search the supplier's older orders, then the garage they lead to.", es: "Pregunte al vecino qué pasó, busque los pedidos antiguos del proveedor y luego el garaje al que llevan." },
        { en: "Attach the neighbour's statement, the older acid order and the sump trap from Garage 3.", es: "Adjunte la declaración del vecino, el pedido antiguo de ácido y el sifón del Garaje 3." } ] }
  ],

  /* ---------- accusation ---------- */
  accuse: {
    labels: {
      weapon: { en: "How she was killed", es: "Cómo la mataron" },
      entry: { en: "What proves she is dead", es: "Qué prueba que está muerta" } },
    suspects: [
      { id: "julian", name: "Julian Crane" }, { id: "rupert", name: "Rupert Sowerby" },
      { id: "dennis", name: "Dennis Rook" }, { id: "hilda", name: "Hilda Penrose" },
      { id: "none", name: { en: "Nobody. She left of her own accord", es: "Nadie. Se fue por voluntad propia" } } ],
    guilty: ["julian"],
    motives: [
      { id: "money", ok: true, label: { en: "He was broke, and she carried her wealth on her fingers", es: "Estaba en bancarrota y ella llevaba su riqueza en los dedos" } },
      { id: "heir", label: { en: "To inherit her estate", es: "Para heredar su patrimonio" } },
      { id: "invest", label: { en: "She threatened to expose his fake invention", es: "Ella amenazaba con denunciar su invento falso" } },
      { id: "quarrel", label: { en: "A family quarrel over a loan", es: "Una pelea familiar por un préstamo" } } ],
    weapon: "ev_revolver",
    entry: ["ev_dentist", "ev_sludge"]
  },

  /* ---------- post-closure twist ---------- */
  twist: {
    ch: 4,
    img: "house.jpg",
    title: { en: "Case reopened", es: "Caso reabierto" },
    body: { en: "Crane has been charged with Evelyn's murder. In the interview room he said she was not the first.\n\nNow the Land Registry has his name on another file: a retired couple from Brennock who left for Australia two years ago and never arrived, and a house he sold on their behalf.\n\nHe has done this before.", es: "Crane fue acusado del asesinato de Evelyn. En la sala de interrogatorios dijo que ella no fue la primera.\n\nAhora el Registro de la Propiedad tiene su nombre en otro expediente: una pareja jubilada de Brennock que partió a Australia hace dos años y nunca llegó, y una casa que él vendió en su nombre.\n\nYa lo había hecho antes." }
  },
  accuse2: {
    labels: {
      who: { en: "Who killed Arthur and June Pryce?", es: "¿Quién mató a Arthur y June Pryce?" },
      weapon: { en: "What proves they are dead", es: "Qué prueba que están muertos" },
      entry: { en: "How he took their property", es: "Cómo se quedó con sus bienes" } },
    suspects: [
      { id: "julian", name: "Julian Crane" },
      { id: "halloran", name: { en: "Robert Halloran, solicitor", es: "Robert Halloran, abogado" } },
      { id: "fairley", name: { en: "Colin Fairley, neighbour", es: "Colin Fairley, vecino" } },
      { id: "nobody", name: { en: "Nobody. They live in Australia", es: "Nadie. Viven en Australia" } } ],
    guilty: ["julian"],
    motives: [
      { id: "house", ok: true, label: { en: "To sell their house and live on the money", es: "Para vender su casa y vivir del dinero" } },
      { id: "invention", label: { en: "To steal Arthur's invention", es: "Para robar el invento de Arthur" } },
      { id: "witness", label: { en: "They knew about Evelyn", es: "Sabían lo de Evelyn" } },
      { id: "grudge", label: { en: "An old grudge from his fraud trial", es: "Un viejo rencor de su juicio por fraude" } } ],
    weapon: "ev_drain",
    entry: ["ev_poa", "ev_solicitor_check"]
  },
  debrief2: {
    headline: { en: "Julian Crane charged with all three murders. Case closed.", es: "Julian Crane acusado de los tres asesinatos. Caso cerrado." },
    happened: { en: "Two years before Evelyn, Crane befriended Arthur and June Pryce by helping Arthur with a hobby invention. He rented a garage in Kell Mews under his own name, had acid delivered, drove the couple there and killed them. He told the neighbours they had gone to Australia, typed a postcard to keep the story alive, forged a power of attorney with a solicitor he invented and a mailbox he rented, sold their house and spent almost all of it in fourteen months. When the money ran out, he looked around the dining room of the Carrow Court Hotel. He was sure acid had made him untouchable. It never dissolves titanium.", es: "Dos años antes de Evelyn, Crane se hizo amigo de Arthur y June Pryce ayudando a Arthur con un invento casero. Alquiló un garaje en Kell Mews a su propio nombre, hizo entregar ácido, llevó allí a la pareja y los mató. Dijo a los vecinos que se habían ido a Australia, escribió a máquina una postal para sostener la historia, falsificó un poder notarial con un abogado inventado y un apartado postal alquilado, vendió su casa y gastó casi todo en catorce meses. Cuando se acabó el dinero, miró a su alrededor en el comedor del Hotel Carrow Court. Estaba seguro de que el ácido lo hacía intocable. El ácido nunca disuelve el titanio." },
    real: { en: "The real killer did claim other victims after his arrest, and investigators linked him to earlier disappearances: a family and a married couple whose property he had taken over with forged documents, and whom he said he had destroyed in acid in the same way. He was tried only for the widow's murder, and was hanged in 1949. The way the second couple is proven guilty in this chapter, including the hip implant, was invented for the game.", es: "El verdadero asesino sí se atribuyó otras víctimas tras su arresto, y los investigadores lo vincularon con desapariciones anteriores: una familia y un matrimonio cuyos bienes se había apropiado con documentos falsificados, y que según él había destruido con ácido de la misma forma. Solo fue juzgado por el asesinato de la viuda, y fue ahorcado en 1949. La forma en que se prueba el caso de la pareja en este capítulo, incluida la prótesis de cadera, fue inventada para el juego." },
    fact: { en: "Clues that were there from the start: the forgery of a power of attorney on his record, the blank company letterhead in his briefcase, the lined drum he asked about twice, and his own words: \"You think she was the first?\"", es: "Pistas que estaban desde el principio: la falsificación de un poder notarial en sus antecedentes, las hojas membretadas en blanco en su maletín, el tambor revestido por el que preguntó dos veces, y sus propias palabras: \"¿Cree que ella fue la primera?\"" }
  },

  /* ---------- debrief ---------- */
  debrief: {
    happened: { en: "Julian Crane was broke, weeks behind on his hotel bill and living on a story about inventions. Evelyn Sowerby trusted him with an investment and an afternoon. He had the acid delivered on Monday, drove her to Saltby on Thursday, shot her by the workbench, took her jewellery and coat, and put her body in the lined drum. By Monday he had tipped the sludge in the yard. On Friday he sold her rings and watch and put her coat in for cleaning; on Saturday he paid his hotel in cash and drove her best friend to report her missing. He was certain that without a body there was no case. Three gallstones, a handbag frame and an acrylic denture said otherwise.", es: "Julian Crane estaba en bancarrota, atrasado semanas con el hotel y vivía de una historia de inventos. Evelyn Sowerby le confió una inversión y una tarde. Él hizo entregar el ácido el lunes, la llevó a Saltby el jueves, le disparó junto al banco de trabajo, tomó sus joyas y su abrigo y puso su cuerpo en el tambor revestido. Para el lunes había vaciado el lodo en el patio. El viernes vendió sus anillos y su reloj y llevó el abrigo a la tintorería; el sábado pagó el hotel en efectivo y llevó a la mejor amiga de ella a denunciar la desaparición. Estaba seguro de que sin cuerpo no había caso. Tres cálculos biliares, el armazón de un bolso y una dentadura acrílica dijeron lo contrario." },
    real: { en: "Inspired by the 1949 'acid bath' case in England. A wealthy widow of 69 who lived in a residential hotel in Kensington, London, went missing after a charming fellow resident, who presented himself as an engineer and inventor, drove her to his small rented workshop in Crawley, Sussex. He shot her and dissolved her body in a drum of sulphuric acid, apparently believing that without a body there could be no murder conviction. Forensic scientists sifting the sludge in the yard found gallstones, part of a foot, the remains of her handbag and her acrylic dentures, which her dentist identified. Police also found a dry cleaning receipt for her fur coat and traced jewellery he had sold. He was convicted of her murder and hanged in 1949.", es: "Inspirado en el caso del 'baño de ácido' de 1949 en Inglaterra. Una viuda adinerada de 69 años que vivía en un hotel residencial de Kensington, Londres, desapareció después de que un encantador vecino del hotel, que se presentaba como ingeniero e inventor, la llevara a su pequeño taller alquilado en Crawley, Sussex. Le disparó y disolvió su cuerpo en un tambor de ácido sulfúrico, al parecer convencido de que sin cuerpo no podía haber condena por asesinato. Los científicos forenses que tamizaron el lodo del patio hallaron cálculos biliares, parte de un pie, restos de su bolso y su dentadura acrílica, que su dentista identificó. La policía también encontró un recibo de tintorería de su abrigo de piel y rastreó joyas que él había vendido. Fue condenado por el asesinato y ahorcado en 1949." },
    fact: { en: "From the real case: the residential hotel, the fake engineer and inventor, the artificial fingernail idea, the rented workshop outside the city, the revolver, the acid drums, the sludge in the yard, the gallstones, the handbag, the dentures identified by her dentist, the dry cleaning receipt for her fur coat, the jewellery he sold, his belief that no body meant no case, and his earlier criminal record.\n\nInvented for the game: every name, the towns, the traffic cameras, the nephew and his hearing, the neighbour at Unit 6, the blood on the wall, the supplier's paperwork, and the modern bank and hotel records.", es: "Del caso real: el hotel residencial, el falso ingeniero e inventor, la idea de las uñas postizas, el taller alquilado fuera de la ciudad, el revólver, los tambores de ácido, el lodo en el patio, los cálculos biliares, el bolso, la dentadura identificada por su dentista, el recibo de tintorería del abrigo de piel, las joyas que vendió, su creencia de que sin cuerpo no había caso y sus antecedentes penales.\n\nInventado para el juego: todos los nombres, las ciudades, las cámaras de tráfico, el sobrino y su audiencia, el vecino de la Unidad 6, la sangre en la pared, los papeles del proveedor y los registros modernos del banco y del hotel." }
  }
});
