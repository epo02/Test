/* Cold Files, case 05 "The Lodger's Fortune". All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c05", order: 5, media: "media/c05/", chapters: 3, gates: { 2: [1, 2], 3: [3, 4] },
  length: { en: "30 min", es: "30 min" },
  title: { en: "The Lodger's Fortune", es: "La Fortuna de la Inquilina" },
  tagline: {
    en: "She signed everything over to her landlord for a pension he would pay for life. She lived five more months.",
    es: "Le firmó todo a su casero a cambio de una pensión de por vida. Vivió cinco meses más."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Poisoning", "Exhumation (described, not shown)", "Elder financial abuse"],
    es: ["Envenenamiento", "Exhumación (descrita, no mostrada)", "Abuso financiero a una persona mayor"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Morning, detective. Okafor. Eleven Ferrier Row, Wrenmoor. Esther Dowd, seventy four, retired schoolteacher, lodged with the family that owns the house. Seven weeks ago she had stomach pains, three weeks later she was dead, and two days after that she was in a shared plot. Her cousins learned of it from a neighbour. A doctor signed the certificate. Nobody opened her up. Read the paperwork first, detective. In this one the paperwork is the body.",
    es: "Buenos días, detective. Okafor. Ferrier Row once, Wrenmoor. Esther Dowd, setenta y cuatro años, maestra jubilada, vivía como inquilina con la familia dueña de la casa. Hace siete semanas empezó con dolores de estómago, tres semanas después estaba muerta, y dos días más tarde ya estaba en una fosa compartida. Sus primas se enteraron por una vecina. Una doctora firmó el certificado. Nadie la examinó por dentro. Empiece por los papeles, detective. En este caso los papeles son el cuerpo."
  },
  officer: {
    en: "Clerk at the records counter: Detective. The complaint came in from a cousin, Corinne Dowd-Vale, eleven days ago. The landlord is Dennis Marrow, licensed pensions and insurance agent, lives in the house with his wife. He arranged the funeral himself and paid it in cash. Everything we have on Miss Dowd is in that room upstairs.",
    es: "Funcionaria del archivo: Detective. La denuncia la puso una prima, Corinne Dowd-Vale, hace once días. El casero es Dennis Marrow, agente autorizado de pensiones y seguros, vive en la casa con su esposa. Él mismo organizó el funeral y lo pagó en efectivo. Todo lo que tenemos de la señorita Dowd está en ese cuarto de arriba."
  },
  goodLine: { en: "Dennis Marrow charged with murder. Case closed.", es: "Dennis Marrow acusado de asesinato. Caso cerrado." },

  /* ---------- evidence ---------- */
  evidence: {
    ev_complaint: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Cousin's complaint", es: "Denuncia de la prima" },
      text: { en: "WRENMOOR POLICE, public complaint form\n\nFiled by: Corinne Dowd-Vale, 51, cousin of the deceased\nConcerning: Esther Dowd, 74, died 11 Ferrier Row\n\n\"I learned my cousin was dead from a neighbour, nine days after she was buried. Nobody rang me. Esther had savings and a flat on Culvert Street. Her landlord tells me all of it was signed to him last spring in exchange for a monthly pension. I want to know what she died of, because nobody can tell me.\"\n\nOfficer's note: complainant is a named beneficiary under Miss Dowd's earlier will. She has no financial claim on the annuity.",
        es: "POLICÍA DE WRENMOOR, formulario de denuncia ciudadana\n\nPresenta: Corinne Dowd-Vale, 51, prima de la fallecida\nSobre: Esther Dowd, 74, fallecida en Ferrier Row 11\n\n\"Me enteré de que mi prima había muerto por una vecina, nueve días después del entierro. Nadie me llamó. Esther tenía ahorros y un departamento en la calle Culvert. Su casero me dice que todo se lo firmó a él la primavera pasada a cambio de una pensión mensual. Quiero saber de qué murió, porque nadie me lo sabe decir.\"\n\nNota del agente: la denunciante figura en un testamento anterior de la señorita Dowd. No tiene ningún derecho sobre la renta vitalicia." } },
    ev_cert: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "Death certificate", es: "Certificado de defunción" },
      text: { en: "CERTIFICATE OF DEATH\n\nName: Esther Mary Dowd        Age: 74\nPlace: 11 Ferrier Row, Wrenmoor\nTime of death: 04:10, as reported by the household\n\n1a. Cause: acute gastroenteritis\n1b. Contributing: age, dehydration\n\nPost-mortem examination: no\nReferred to coroner: no\n\nCertified by: Dr. Harriet Sloane, Wrenmoor Health Centre\nAttended deceased in last illness: yes (3 visits)\nSaw body after death: yes",
        es: "CERTIFICADO DE DEFUNCIÓN\n\nNombre: Esther Mary Dowd        Edad: 74\nLugar: Ferrier Row 11, Wrenmoor\nHora de la muerte: 04:10, según lo informado por la familia\n\n1a. Causa: gastroenteritis aguda\n1b. Contribuyentes: edad, deshidratación\n\nAutopsia: no\nRemitido al forense: no\n\nCertifica: Dra. Harriet Sloane, Centro de Salud de Wrenmoor\nAtendió a la fallecida en su última enfermedad: sí (3 visitas)\nVio el cuerpo después de la muerte: sí" } },
    ev_funeral: { ch: 1, kind: "doc", level: 0,
      name: { en: "Funeral invoice", es: "Factura funeraria" },
      text: { en: "CADDICK & SONS FUNERALS\n\nDeceased: E. Dowd\nArranged by: D. Marrow (landlord)\nBurial: shared plot, section G, Wrenmoor cemetery\nService: none requested\nInterval, death to burial: 2 days\n\n1 x plain pine coffin .......... 310\n1 x shared plot fee ............ 455\n\nTotal ......................... 765\nPaid in cash on collection.\n\nClerk's note: family contacts offered and declined. \"He said there was no family to notify.\"",
        es: "FUNERARIA CADDICK E HIJOS\n\nFallecida: E. Dowd\nContrata: D. Marrow (casero)\nEntierro: fosa compartida, sección G, cementerio de Wrenmoor\nServicio: no se solicitó\nIntervalo entre muerte y entierro: 2 días\n\n1 ataúd de pino simple ......... 310\n1 cuota de fosa compartida ..... 455\n\nTotal .......................... 765\nPagado en efectivo al retirar.\n\nNota del empleado: se ofreció avisar a familiares y lo rechazó. \"Dijo que no había familia a quién avisar.\"" },
      hidden: { en: "Esther Dowd had a paid-up funeral plan with a different firm, taken out eleven years ago. Nobody used it. It would have given her a single grave and a service.", es: "Esther Dowd tenía un plan funerario pagado con otra empresa, contratado hace once años. Nadie lo usó. Le habría dado una tumba individual y un servicio." } },
    ev_room: { ch: 1, kind: "image", media: "room.jpg", level: 0,
      name: { en: "Esther's room", es: "El cuarto de Esther" },
      text: { en: "A second-floor back room, stripped and cleaned within a week of the death. Mattress bare, wardrobe empty, her books in two boxes on the landing marked for the charity shop.", es: "Un cuarto trasero del segundo piso, vaciado y limpiado en menos de una semana tras la muerte. El colchón pelado, el armario vacío, sus libros en dos cajas en el descanso marcadas para la tienda de beneficencia." },
      hidden: { en: "Taped inside the wardrobe door, an address card in Esther's hand: \"Corinne, Culvert St 40, and the two numbers, mobile and work.\" Anyone who cleared this room read it.", es: "Pegada por dentro de la puerta del armario, una tarjeta con la letra de Esther: \"Corinne, calle Culvert 40, y los dos números, celular y trabajo.\" Cualquiera que vació este cuarto la leyó." } },
    ev_annuity: { ch: 1, kind: "doc", level: 0,
      name: { en: "Annuity agreement", es: "Contrato de renta vitalicia" },
      text: { en: "DEED OF TRANSFER AND LIFETIME ANNUITY\nPrepared by: Marrow Financial, Wrenmoor\n\nTransferor: Esther M. Dowd\nTransferee: Dennis A. Marrow\n\nTransferred, absolutely and at once:\n  - savings and bond holdings, 214,000\n  - freehold flat, 40 Culvert Street, let to tenants\n\nIn return, the transferee shall pay the transferor 1,150 per calendar month FOR HER LIFETIME, and shall provide board and lodging at 11 Ferrier Row.\n\nAll obligations of the transferee cease on the death of the transferor.\n\nSigned: five months before death.",
        es: "ESCRITURA DE CESIÓN Y RENTA VITALICIA\nRedactada por: Marrow Financial, Wrenmoor\n\nCedente: Esther M. Dowd\nCesionario: Dennis A. Marrow\n\nSe ceden, de forma plena e inmediata:\n  - ahorros y títulos, 214,000\n  - departamento en propiedad, calle Culvert 40, alquilado\n\nA cambio, el cesionario pagará a la cedente 1,150 por mes calendario DURANTE TODA SU VIDA, y le dará alojamiento y comida en Ferrier Row 11.\n\nTodas las obligaciones del cesionario cesan con la muerte de la cedente.\n\nFirmado: cinco meses antes de la muerte." } },
    ev_witness: { ch: 1, kind: "doc", level: 0,
      name: { en: "Signing file", es: "Expediente de firma" },
      text: { en: "ARBOR TRUST BANK, transfer file 7741\n\nIndependent legal advice for the transferor: waived, box ticked by the transferee's office.\nWitness to signature: P. Kessel, administrative assistant, Marrow Financial.\nCapacity check: \"client known to witness, appeared well.\"\nTransferor's own solicitor: none named.\n\nCompliance flag raised and closed the same day by: D. Marrow.",
        es: "BANCO ARBOR TRUST, expediente de cesión 7741\n\nAsesoría legal independiente para la cedente: renunciada, casilla marcada por la oficina del cesionario.\nTestigo de la firma: P. Kessel, asistente administrativa, Marrow Financial.\nVerificación de capacidad: \"clienta conocida por la testigo, se la vio bien.\"\nAbogado propio de la cedente: ninguno.\n\nAlerta de cumplimiento abierta y cerrada el mismo día por: D. Marrow." } },
    ev_medical: { ch: 1, kind: "doc", level: 0,
      name: { en: "Clinic notes", es: "Historia clínica" },
      text: { en: "WRENMOOR HEALTH CENTRE, patient E. DOWD, 74\n\n8 months before death, annual review: blood pressure good, weight steady, walks to the library daily. \"Remarkably well for her age.\"\n\nVisit 1, day 4 of illness: burning stomach pain, vomiting, thirst. Advised fluids. No samples taken.\nVisit 2, day 11: worse, cramping in the legs, cannot keep water down. Weight down 6 kg. Anti-sickness tablets.\nVisit 3, day 18 (home visit): confused, skin dry and peeling, hands and feet tingling. \"Gastric flu, advanced. Family coping well.\"\n\nTests ordered across all three visits: none.\nReferral to hospital: none. Family declined, per note.\n\nDay 21: certified dead at the house.",
        es: "CENTRO DE SALUD DE WRENMOOR, paciente E. DOWD, 74\n\n8 meses antes de la muerte, revisión anual: presión bien, peso estable, camina a la biblioteca a diario. \"Notablemente bien para su edad.\"\n\nConsulta 1, día 4 de la enfermedad: dolor ardiente de estómago, vómitos, sed. Se indican líquidos. No se toman muestras.\nConsulta 2, día 11: peor, calambres en las piernas, no retiene ni el agua. Bajó 6 kg. Antieméticos.\nConsulta 3, día 18 (visita a domicilio): confundida, piel seca y descamada, hormigueo en manos y pies. \"Gripe gástrica, avanzada. La familia la cuida bien.\"\n\nEstudios solicitados en las tres consultas: ninguno.\nDerivación al hospital: ninguna. La familia la rechazó, según la nota.\n\nDía 21: se certifica la muerte en la casa." } },
    ev_timeline: { ch: 1, kind: "statement", level: 0,
      name: { en: "Household routine", es: "Rutina de la casa" },
      text: { en: "Taken from Vera Marrow and from the next-door neighbour, Mrs. Padgett.\n\nVera Marrow: \"I cook. I took her breakfast and her lunch. From about the second week I was back on nights at the packing plant, six till six, so Dennis did her supper and her tea and her tablets. He carried the tray up himself every evening. He said she liked the company.\"\n\nMrs. Padgett: \"Mr. Marrow was very good about it, up and down those stairs with her tray. Mrs. Marrow was hardly in the house those last two weeks.\"\n\nPlant records confirm Vera Marrow worked fourteen consecutive night shifts covering days 7 to 21 of the illness.",
        es: "Tomado de Vera Marrow y de la vecina de al lado, la señora Padgett.\n\nVera Marrow: \"Yo cocino. Le llevaba el desayuno y el almuerzo. Desde la segunda semana más o menos volví a los turnos de noche en la planta, de seis a seis, así que Dennis le daba la cena, el té y las pastillas. Él mismo le subía la bandeja todas las noches. Decía que a ella le gustaba la compañía.\"\n\nSeñora Padgett: \"El señor Marrow se portó muy bien, subiendo y bajando esas escaleras con la bandeja. La señora Marrow casi no estuvo en la casa esas últimas dos semanas.\"\n\nLos registros de la planta confirman que Vera Marrow hizo catorce turnos de noche seguidos, que cubren los días 7 a 21 de la enfermedad." } },
    ev_bank: { ch: 1, kind: "doc", level: 0,
      name: { en: "The money trail", es: "El rastro del dinero" },
      text: { en: "ARBOR TRUST BANK, accounts of E. DOWD and D. A. MARROW\n\nFive months before death: 214,000 leaves Miss Dowd's accounts to Marrow Financial client ledger.\nFour months before: 40 Culvert Street registered to D. A. Marrow. Rent now paid to him.\n\nAnnuity payments due to Miss Dowd: 5\nAnnuity payments actually made: 2 (months one and two)\nMonths three, four and five: nothing. No complaint on file.\n\nSince the death: rent still collected. No further sums owed by Mr. Marrow to anyone.\n\nMiss Dowd's own account on the day she died held 86.",
        es: "BANCO ARBOR TRUST, cuentas de E. DOWD y D. A. MARROW\n\nCinco meses antes de la muerte: salen 214,000 de las cuentas de la señorita Dowd al libro de clientes de Marrow Financial.\nCuatro meses antes: la calle Culvert 40 queda a nombre de D. A. Marrow. El alquiler ahora se le paga a él.\n\nPagos de renta vitalicia que correspondían: 5\nPagos efectivamente hechos: 2 (meses uno y dos)\nMeses tres, cuatro y cinco: nada. No hay reclamo registrado.\n\nDesde la muerte: el alquiler se sigue cobrando. El señor Marrow ya no le debe nada a nadie.\n\nLa cuenta propia de la señorita Dowd tenía 86 el día que murió." } },
    ev_debts: { ch: 1, kind: "doc", level: 0,
      name: { en: "Marrow Financial, audit extract", es: "Marrow Financial, extracto de auditoría" },
      text: { en: "REGIONAL FINANCIAL CONDUCT OFFICE\nFirm: Marrow Financial (sole principal, D. A. Marrow)\n\nClient money reconciliation, nine months before the death:\n  shortfall identified ................ 191,400\n  explanation given ................... \"timing differences\"\n  deadline to restore the account ..... six months\n\nStatus at the deed date: shortfall covered in full, four days after the Dowd transfer cleared.\n\nOngoing: monthly outgoings of 1,150 recorded against the client ledger as \"D. annuity\". Entry discontinued in month three.",
        es: "OFICINA REGIONAL DE CONDUCTA FINANCIERA\nFirma: Marrow Financial (titular único, D. A. Marrow)\n\nConciliación de fondos de clientes, nueve meses antes de la muerte:\n  faltante detectado .................. 191,400\n  explicación entregada ............... \"diferencias de calce\"\n  plazo para reponer la cuenta ........ seis meses\n\nSituación a la fecha de la escritura: faltante cubierto en su totalidad, cuatro días después de acreditarse la cesión Dowd.\n\nEn curso: egresos mensuales de 1,150 registrados en el libro de clientes como \"renta D.\". El asiento se interrumpe en el mes tres." } },
    ev_call_log: { ch: 1, kind: "doc", level: 0,
      name: { en: "Notification log", es: "Registro de avisos" },
      text: { en: "Compiled from the carrier records of D. A. Marrow and the registry office.\n\nDay 19 of the illness, 21:04: six minute call to Caddick & Sons Funerals. Esther Dowd was alive and the doctor had seen her the day before.\nDay 21: death. Day 23: burial.\nDay 32, 10:15: first and only call to C. Dowd-Vale, 41 seconds.\n\nRegistry: the death was registered by D. A. Marrow, who stated \"no surviving relatives known\".",
        es: "Elaborado con los registros de la operadora de D. A. Marrow y del registro civil.\n\nDía 19 de la enfermedad, 21:04: llamada de seis minutos a la Funeraria Caddick e Hijos. Esther Dowd estaba viva y la doctora la había visto el día anterior.\nDía 21: muerte. Día 23: entierro.\nDía 32, 10:15: primera y única llamada a C. Dowd-Vale, 41 segundos.\n\nRegistro civil: la defunción la inscribió D. A. Marrow, declarando \"sin parientes conocidos\"." } },
    ev_care_log: { ch: 2, kind: "doc", level: 0,
      name: { en: "Care agency roster", es: "Planilla de la agencia de cuidados" },
      text: { en: "MEADOWBANK HOME CARE\nClient: E. Dowd, 11 Ferrier Row. Two visits weekly, bathing and shopping.\n\nRegular aide: R. Tilbury.\nCover from day 1 to day 21 of the illness: A. Neely (relief staff).\n\nRelief aide's log, day 12: \"Client very unwell. Asked landlord to call doctor again. Landlord says doctor has been. Client's food brought up by landlord, I am not permitted in the kitchen.\"\nRelief aide's log, day 17: \"Could not get client to drink. Reported to office. Office advised family are handling it.\"",
        es: "CUIDADOS A DOMICILIO MEADOWBANK\nClienta: E. Dowd, Ferrier Row 11. Dos visitas semanales, aseo y compras.\n\nAuxiliar habitual: R. Tilbury.\nReemplazo del día 1 al día 21 de la enfermedad: A. Neely (personal de relevo).\n\nBitácora del relevo, día 12: \"Clienta muy mal. Pedí al casero que volviera a llamar a la doctora. El casero dice que la doctora ya vino. La comida de la clienta la sube el casero, a mí no me dejan entrar a la cocina.\"\nBitácora del relevo, día 17: \"No logré que la clienta bebiera. Informado a la oficina. La oficina dice que la familia se está ocupando.\"" } },
    ev_rowan_alibi: { ch: 2, kind: "doc", level: 0,
      name: { en: "Rowan Tilbury's whereabouts", es: "Paradero de Rowan Tilbury" },
      text: { en: "CROSS-CHECK, R. TILBURY, 36\n\nResidential dementia-care course, Thornbury College, 240 km away.\nAttendance register: signed in every weekday from four days before the illness began to day 24. Tutor confirms.\nAccommodation: Thornbury student halls, key card entries nightly.\nCar: left with his sister in Wrenmoor, not driven (odometer and her statement).\nBank card: used only in Thornbury throughout.\n\nHe was not in Wrenmoor on any day of Esther Dowd's illness.",
        es: "VERIFICACIÓN CRUZADA, R. TILBURY, 36\n\nCurso de cuidados en demencia, Thornbury College, a 240 km.\nLista de asistencia: firmó todos los días hábiles desde cuatro días antes del inicio de la enfermedad hasta el día 24. El tutor lo confirma.\nAlojamiento: residencia estudiantil de Thornbury, registros de tarjeta todas las noches.\nAuto: lo dejó con su hermana en Wrenmoor, sin uso (odómetro y declaración de ella).\nTarjeta bancaria: usada solo en Thornbury todo el período.\n\nNo estuvo en Wrenmoor ni un solo día de la enfermedad de Esther Dowd." } },
    ev_exhume: { ch: 2, kind: "image", media: "grave.jpg", level: 1,
      name: { en: "Exhumation, section G", es: "Exhumación, sección G" },
      text: { en: "Coroner's order executed at first light. Section G, third depth. The plain pine coffin is lifted, screens up, no onlookers. Samples are taken under the pathologist's hand and sealed at the graveside: hair, nails, liver, stomach contents. The remains are reinterred the same morning in a single grave.", es: "La orden del forense se ejecuta al amanecer. Sección G, tercera profundidad. Se extrae el ataúd de pino simple, con biombos y sin curiosos. El patólogo toma y sella las muestras junto a la fosa: cabello, uñas, hígado, contenido gástrico. Los restos se vuelven a sepultar esa misma mañana en una tumba individual." },
      lab: { secs: 50, result: { en: "LAB, Ashcombe Regional Toxicology: arsenic present throughout. Liver 11.4 mg/kg, far above any environmental level. Hair segment analysis shows repeated doses over roughly three weeks, rising towards the end, not one single poisoning. Nothing in the body supports gastroenteritis.", es: "LAB, Toxicología Regional de Ashcombe: arsénico presente en todo el organismo. Hígado 11,4 mg/kg, muy por encima de cualquier nivel ambiental. El análisis por segmentos del cabello muestra dosis repetidas durante unas tres semanas, en aumento hacia el final, no un envenenamiento único. Nada en el cuerpo respalda una gastroenteritis." } } },
    ev_flypapers: { ch: 3, kind: "image", media: "flypapers.jpg", level: 0,
      name: { en: "Arsenic fly papers", es: "Papeles matamoscas con arsénico" },
      text: { en: "On the top shelf of the garden shed, behind the paint tins: two packets of old-stock arsenical fly papers, the kind withdrawn from sale decades ago and still turning up in country shops. One packet unopened, six papers. The second packet holds two papers of six. Four are gone.", es: "En el estante alto del cobertizo, detrás de los tarros de pintura: dos paquetes de papeles matamoscas arsenicales de saldo viejo, de los retirados de la venta hace décadas y que todavía aparecen en tiendas de pueblo. Un paquete sin abrir, seis papeles. El segundo tiene dos de seis. Faltan cuatro." },
      hidden: { en: "No fly papers were ever hung anywhere in the house or the shed. There are no pin holes, no tacks and no residue rings on any beam or frame. Four papers left this packet and were never used for flies.", es: "Nunca se colgó un papel matamoscas en la casa ni en el cobertizo. No hay agujeros de alfiler, ni tachuelas, ni marcas de residuo en ninguna viga o marco. Cuatro papeles salieron de ese paquete y jamás se usaron contra las moscas." } },
    ev_saucer: { ch: 3, kind: "image", media: "saucer.jpg", level: 0,
      name: { en: "Saucer from the office", es: "Platillo de la oficina" },
      text: { en: "Bottom drawer of the desk at Marrow Financial, under a box of folders: a shallow kitchen saucer with a dried brown ring, and a glass medicine dropper. The saucer matches the set in the Ferrier Row kitchen.", es: "Cajón inferior del escritorio de Marrow Financial, bajo una caja de carpetas: un platillo de cocina poco hondo con un anillo marrón seco, y un gotero de vidrio. El platillo coincide con el juego de la cocina de Ferrier Row." },
      lab: { secs: 35, result: { en: "LAB: the ring is a dried arsenical solution, 2.9 g of arsenic per 100 ml, with traces of the paper fibre and dye used in the fly papers from the shed. Someone soaked those papers in warm water in this saucer and drew off the liquid. One fingerprint on the dropper: Dennis Marrow.", es: "LAB: el anillo es una solución arsenical seca, 2,9 g de arsénico por 100 ml, con restos de la fibra y el tinte de los papeles del cobertizo. Alguien remojó esos papeles en agua tibia en este platillo y extrajo el líquido. Una huella en el gotero: Dennis Marrow." } } },
    ev_shop: { ch: 3, kind: "doc", level: 0,
      name: { en: "Hardware shop ledger", es: "Libro de la ferretería" },
      text: { en: "PELL'S GARDEN & HARDWARE, Wrenmoor\nHand-written account book, clearance shelf\n\nTwenty five days before the illness began:\n  2 x fly papers (old stock, arsenical) .... 3.00\n  1 x fly screen, window .................. 12.50\n  Account: MARROW, V.\n\nMr. Pell: \"Mrs. Marrow buys her compost here. She said the kitchen was black with flies off the yard and asked what we had. I told her the old papers are strong stuff and to keep them away from food. She bought the window screen at the same time, which is what you do if you mean it.\"",
        es: "JARDINERÍA Y FERRETERÍA PELL, Wrenmoor\nLibro de cuentas manuscrito, estante de liquidación\n\nVeinticinco días antes del inicio de la enfermedad:\n  2 x papeles matamoscas (saldo viejo, arsenicales) .... 3.00\n  1 x mosquitero de ventana ........................... 12.50\n  Cuenta: MARROW, V.\n\nSeñor Pell: \"La señora Marrow compra su compost aquí. Dijo que la cocina estaba negra de moscas por el patio y preguntó qué teníamos. Le dije que los papeles viejos son cosa fuerte y que los mantuviera lejos de la comida. Compró el mosquitero en la misma visita, que es lo que uno hace si va en serio.\"" } }
  },

  /* ---------- places to search ---------- */
  locations: [
    { id: "room", ch: 1, img: "room.jpg", name: { en: "11 Ferrier Row, Esther's room", es: "Ferrier Row 11, el cuarto de Esther" },
      note: { en: "Second floor back. The family cleared it the week she died.", es: "Segundo piso, al fondo. La familia lo vació la semana en que murió." },
      actions: [
        { label: { en: "Photograph the room", es: "Fotografiar el cuarto" }, gives: ["ev_room"] },
        { label: { en: "Go through her papers", es: "Revisar sus papeles" }, gives: ["ev_annuity"] } ] },
    { id: "kitchen", ch: 1, name: { en: "The Marrow kitchen", es: "La cocina de los Marrow" },
      actions: [
        { label: { en: "Ask who fed her during the illness", es: "Preguntar quién le daba de comer durante la enfermedad" }, gives: ["ev_timeline"] },
        { label: { en: "Look over the shelves", es: "Revisar las repisas" }, note: { en: "Flour, tins, a new window screen still in its wrapper. A set of plain white saucers, one missing from the stack of eight.", es: "Harina, latas, un mosquitero nuevo todavía en su envoltorio. Un juego de platillos blancos lisos: falta uno de los ocho." } } ] },
    { id: "funerals", ch: 1, name: { en: "Caddick & Sons Funerals", es: "Funeraria Caddick e Hijos" },
      actions: [ { label: { en: "Ask who arranged the burial", es: "Preguntar quién organizó el entierro" }, gives: ["ev_funeral"] } ] },
    { id: "clinic", ch: 1, name: { en: "Wrenmoor Health Centre", es: "Centro de Salud de Wrenmoor" },
      actions: [
        { label: { en: "Request her medical notes", es: "Pedir su historia clínica" }, gives: ["ev_medical"] },
        { label: { en: "Ask what tests were ordered", es: "Preguntar qué estudios se pidieron" }, note: { en: "The practice manager checks twice. No blood, no urine, no stool, no referral. \"Dr. Sloane will have to answer that herself.\"", es: "La administradora revisa dos veces. Ni sangre, ni orina, ni heces, ni derivación. \"Eso tendrá que contestarlo la propia doctora Sloane.\"" } } ] },
    { id: "bank", ch: 1, name: { en: "Arbor Trust Bank (records request)", es: "Banco Arbor Trust (solicitud de registros)" },
      actions: [
        { label: { en: "Request both sets of accounts", es: "Pedir ambas cuentas" }, gives: ["ev_bank"] },
        { label: { en: "Ask how the deed was signed", es: "Preguntar cómo se firmó la escritura" }, gives: ["ev_witness"], needs: ["ev_annuity"] } ] },
    { id: "agency", ch: 2, name: { en: "Meadowbank Home Care", es: "Cuidados a Domicilio Meadowbank" },
      actions: [
        { label: { en: "Pull the visit roster", es: "Pedir la planilla de visitas" }, gives: ["ev_care_log"] },
        { label: { en: "Find the regular aide", es: "Ubicar al auxiliar habitual" }, gives: ["ev_rowan_alibi"], needs: ["ev_care_log"], meet: "rowan" } ] },
    { id: "cemetery", ch: 2, img: "grave.jpg", level: 1, hideImg: true, name: { en: "Wrenmoor cemetery, section G", es: "Cementerio de Wrenmoor, sección G" },
      note: { en: "A shared plot, three deep, no headstone. The coroner will not sign an order on a bad feeling.", es: "Una fosa compartida, de tres niveles, sin lápida. El forense no firma una orden por una corazonada." },
      actions: [ { label: { en: "Execute the exhumation order", es: "Ejecutar la orden de exhumación" }, gives: ["ev_exhume"], needs: ["ev_medical"] } ] },
    { id: "shed", ch: 3, img: "flypapers.jpg", hideImg: true, needsLab: "ev_exhume",
      name: { en: "The garden shed, 11 Ferrier Row", es: "El cobertizo, Ferrier Row 11" },
      lockedNote: { en: "You cannot take this house apart on a suspicion. Wait for the toxicology.", es: "No puede desarmar esta casa por una sospecha. Espere la toxicología." },
      actions: [ { label: { en: "Search the top shelf", es: "Registrar el estante alto" }, gives: ["ev_flypapers"] } ] },
    { id: "office", ch: 3, name: { en: "Marrow Financial, the office", es: "Marrow Financial, la oficina" },
      actions: [ { label: { en: "Search the desk", es: "Registrar el escritorio" }, gives: ["ev_saucer"] } ] },
    { id: "shop", ch: 3, name: { en: "Pell's Garden & Hardware", es: "Jardinería y Ferretería Pell" },
      actions: [ { label: { en: "Trace the fly papers", es: "Rastrear los papeles matamoscas" }, gives: ["ev_shop"], needs: ["ev_flypapers"] } ] }
  ],

  /* ---------- people ---------- */
  people: {
    dennis: { ch: 1, img: "dennis.jpg", loops: { calm: "dennis_calm.mp4", nervous: "dennis_nervous.mp4" }, voice: "rounded", name: "Dennis Marrow", age: 47,
      role: { en: "Landlord, pensions and insurance agent", es: "Casero, agente de pensiones y seguros" },
      persona: "Dennis Marrow, 47, sole principal of a small pensions and insurance practice. He talks like a man explaining a product: patient, reasonable, fond of the phrase 'perfectly legitimate', and he answers a hard question by first correcting a small detail in it. He is never loud. You are guilty: you took an elderly lodger's savings and flat for an annuity you could not afford, then soaked arsenical fly papers and fed her the liquid over three weeks. You will never volunteer any of that.",
      story: "Esther Dowd lodged with you for nine years and became a friend of the family. Last spring she asked you to arrange her affairs so she would never have to think about money again, and you set up a perfectly ordinary lifetime annuity, which you drafted at cost. She fell ill with a stomach bug, her own doctor attended her three times and certified a natural death, and you buried her simply because that is what she always said she wanted.",
      deny: "Deny or deflect: that the annuity was your idea, that your firm was ever short of client money, that you missed any annuity payment, that you knew Esther had living relatives, that you ever handled fly papers, that anything of yours was ever in that saucer.",
      composure: 85,
      secrets: [
        { id: "s_dennis_money", on: ["ev_annuity", "ev_bank", "ev_witness"],
          brief: "You admit you drafted the deed, that your own assistant witnessed it and that no independent lawyer ever saw Esther. You insist that is ugly paperwork, not a crime, and that she wanted it.",
          line: { en: "Yes, I drew it up. My assistant witnessed it. Was it tidy? No. Was it what she asked me for? Yes. There is no law that says an old woman must hire a stranger to tell her what she wants.", es: "Sí, yo la redacté. Mi asistente fue testigo. ¿Fue prolijo? No. ¿Fue lo que ella me pidió? Sí. No hay ninguna ley que obligue a una señora mayor a contratar a un desconocido para que le diga lo que quiere." } },
        { id: "s_dennis_debts", needs: ["s_dennis_money"], on: ["ev_debts"],
          brief: "You admit the practice had a client money shortfall of nearly two hundred thousand and that Esther's transfer closed it four days later. You admit you stopped paying her annuity after two months. You call it a cash flow matter.",
          line: { en: "The account was short. It is short in half the firms on this street. Her money went in and the hole closed and nobody lost a penny. And no, the last three payments did not go out. She never once asked me for them, detective.", es: "La cuenta estaba corta. Está corta en la mitad de las firmas de esta calle. Entró su dinero, se cerró el hueco y nadie perdió un centavo. Y no, los últimos tres pagos no salieron. Ella jamás me los reclamó, detective." } },
        { id: "s_dennis_burial", on: ["ev_funeral", "ev_call_log", "ev_room"],
          brief: "You admit you rang the funeral home two days before she died, chose the cheapest shared plot, told the registry she had no relatives and did not call her cousin until nine days after the burial. You claim you were exhausted and could not find a number.",
          line: { en: "I rang them early because I could see where it was going, and I am not going to apologise for being practical. I could not find a number for the cousin. When I found one, I rang it.", es: "Llamé antes porque ya veía para dónde iba la cosa, y no voy a pedir disculpas por ser práctico. No encontraba el número de la prima. Cuando lo encontré, llamé." } },
        { id: "s_dennis_end", needs: ["s_dennis_debts"], on: ["ev_exhume", "ev_flypapers", "ev_saucer", "ev_shop"], count: 2,
          brief: "Faced with the arsenic and the soaking saucer from your own desk, your calm finally goes. You do not confess. You turn on your wife: the papers were bought in her name, she was in the house, and you want a solicitor.",
          line: { en: "Arsenic. In the... Then ask my wife where she bought it, because it is her name in that shop book, not mine. I carried a tray up some stairs. That is what I did. I want a solicitor, now.", es: "Arsénico. En el... Entonces pregúntele a mi esposa dónde lo compró, porque es su nombre el que está en ese libro de la tienda, no el mío. Yo subí una bandeja por unas escaleras. Eso fue lo que hice. Quiero un abogado, ya." } }
      ],
      quick: [
        { q: { en: "Explain the annuity to me.", es: "Explíqueme la renta vitalicia." }, a: { en: "It is a standard arrangement, detective. She handed over capital, I guaranteed her an income for life and a home. Thousands of people do it. It is perfectly legitimate.", es: "Es un arreglo estándar, detective. Ella entregó un capital, yo le garanticé un ingreso de por vida y un techo. Miles de personas lo hacen. Es perfectamente legítimo." } },
        { q: { en: "Why bury her in a shared plot in two days?", es: "¿Por qué enterrarla en una fosa compartida en dos días?" }, a: { en: "Because she had no wish for a fuss. And because somebody has to pay for these things, and that somebody was me.", es: "Porque ella no quería alboroto. Y porque alguien tiene que pagar estas cosas, y ese alguien era yo." } },
        { q: { en: "Who took care of her those last two weeks?", es: "¿Quién la cuidó esas últimas dos semanas?" }, a: { en: "I did, mostly. Vera was on nights. I took her tray up every evening and sat with her. I would do it again.", es: "Yo, casi siempre. Vera estaba en turnos de noche. Le subía la bandeja todas las noches y me sentaba con ella. Lo volvería a hacer." } },
        { q: { en: "Why wasn't her cousin told?", es: "¿Por qué no le avisaron a su prima?" }, a: { en: "Because Esther never spoke of her. You are asking me to have known something nobody told me.", es: "Porque Esther nunca la mencionaba. Me está pidiendo que supiera algo que nadie me dijo." } }
      ] },
    vera: { ch: 1, img: "vera.jpg", loops: { calm: "vera_calm.mp4" }, voice: "glassy", name: "Vera Marrow", age: 43,
      role: { en: "Dennis's wife, night shift supervisor", es: "Esposa de Dennis, supervisora de turno nocturno" },
      persona: "Vera Marrow, 43, shift supervisor at a packing plant. Tired, flat, practical; she answers in short household facts and resents being handled. She is not a poisoner, but she signed and bought what her husband put in front of her, and she is beginning to work out what that means.",
      story: "Esther Dowd lodged with you for nine years and you did her washing and her meals. You went back on night shifts in the second week of her illness and Dennis took over her suppers. You bought fly papers at Pell's because the kitchen was full of flies from the yard; you bought a window screen the same day. You did not know the papers had arsenic in them until the detective told you, and you never hung them because the screen fixed the problem.",
      deny: "Deny or deflect at first: that you bought anything unusual, that you signed anything to do with Esther's money, that your husband's business was in trouble. You will not say a word against Dennis until the detective shows you something.",
      composure: 60,
      secrets: [
        { id: "s_vera_flies", on: ["ev_shop", "ev_flypapers"],
          brief: "You admit you bought the fly papers and say exactly why: the yard flies, the window screen you bought at the same time, and that you never hung a single paper. You are frightened to learn what was in them.",
          line: { en: "I bought them for the flies. The yard was crawling, I bought a screen the same day, and the screen worked, so the papers went on the shelf. He told me they were strong. He did not tell me they were that.", es: "Los compré por las moscas. El patio era un hervidero, compré un mosquitero ese mismo día, y el mosquitero funcionó, así que los papeles quedaron en el estante. Me dijo que eran fuertes. No me dijo que eran eso." } },
        { id: "s_vera_saucer", needs: ["s_vera_flies"], on: ["ev_saucer", "ev_timeline"],
          brief: "You confirm the saucer is from your kitchen set and that you have been missing one for months. You admit Dennis carried every evening tray up alone while you were on nights, and that he locked the shed after she died.",
          line: { en: "That is my saucer. I have been short one since the summer. ... He took the tray up. Every night, while I was at the plant. And he put a padlock on that shed the week she died, and I never asked why.", es: "Ese es mi platillo. Me falta uno desde el verano. ... Él subía la bandeja. Todas las noches, mientras yo estaba en la planta. Y le puso un candado a ese cobertizo la semana en que ella murió, y yo nunca pregunté por qué." } }
      ],
      quick: [
        { q: { en: "What was Esther like as a lodger?", es: "¿Cómo era Esther como inquilina?" }, a: { en: "Easy. Nine years, never late, never loud. She marked schoolbooks at my kitchen table for the first three of them.", es: "Fácil. Nueve años, nunca atrasada, nunca ruidosa. Los primeros tres corregía cuadernos en la mesa de mi cocina." } },
        { q: { en: "Who signed the paperwork about her money?", es: "¿Quién firmó los papeles de su dinero?" }, a: { en: "Dennis handles all that. I do not go near his files. I would not understand half of it.", es: "Dennis se encarga de todo eso. Yo no me meto con sus archivos. No entendería ni la mitad." } },
        { q: { en: "Were you in the house when she got worse?", es: "¿Estaba usted en la casa cuando empeoró?" }, a: { en: "Not at night. I was back on six till six from the second week. I would come in at seven and she would be asleep.", es: "De noche no. Volví a seis a seis desde la segunda semana. Llegaba a las siete y ella ya estaba dormida." } }
      ] },
    sloane: { ch: 1, img: "sloane.jpg", voice: "airy", name: "Dr. Harriet Sloane", age: 58,
      role: { en: "General practitioner, signed the certificate", es: "Médica general, firmó el certificado" },
      persona: "Dr. Harriet Sloane, 58, a tired single-handed GP with far too many patients. Defensive in a weary, professional way; she reaches for clinical language when she is ashamed. She is not a killer and not in anyone's pay. She certified a death she never properly investigated and she knows it.",
      story: "You saw Esther Dowd three times in her last illness and recorded gastroenteritis each time. On the third visit she was clearly failing, and the family told you they did not want her moved to hospital. You were called to the house after she died, saw the body, and certified acute gastroenteritis. You ordered no tests at any point.",
      deny: "Deny that anything was wrong with your certificate until the detective shows you the notes. You do not accuse Mr. Marrow of anything; you had no reason to suspect him and you still do not want to say it out loud.",
      composure: 70,
      secrets: [
        { id: "s_sloane_admit", on: ["ev_medical", "ev_cert", "ev_exhume"],
          brief: "You admit you never took a single sample, that you accepted the landlord's account of her eating and drinking, and that the peeling skin and the tingling hands and feet are classic signs you should have chased. You are ashamed, not corrupt.",
          line: { en: "I took no samples. Not one. I had forty one patients that day and a woman of seventy four with a stomach bug, and I wrote what I had written the week before. The skin, the hands... I should have chased it. I will say that to anyone who asks me.", es: "No tomé muestras. Ni una. Ese día tenía cuarenta y un pacientes y una mujer de setenta y cuatro con un cuadro gástrico, y escribí lo mismo que había escrito la semana anterior. La piel, las manos... debí investigarlo. Se lo voy a decir a quien me lo pregunte." } }
      ],
      quick: [
        { q: { en: "On what did you base the cause of death?", es: "¿En qué basó la causa de la muerte?" }, a: { en: "On three consultations and a clinical picture. Vomiting, dehydration, a woman of her age. It is the commonest thing I see.", es: "En tres consultas y un cuadro clínico. Vómitos, deshidratación, una mujer de su edad. Es lo más común que veo." } },
        { q: { en: "Why no hospital?", es: "¿Por qué no la hospitalizó?" }, a: { en: "The family said she had been clear she did not want to be moved. I recorded that. I did not verify it, and I should have.", es: "La familia dijo que ella había sido clara en que no quería que la movieran. Lo registré. No lo verifiqué, y debí hacerlo." } },
        { q: { en: "Did anyone pressure you to sign?", es: "¿Alguien la presionó para firmar?" }, a: { en: "Nobody paid me and nobody leaned on me. That is the part I would like you to write down. The rest of it is worse.", es: "Nadie me pagó y nadie me presionó. Esa es la parte que quisiera que anote. El resto es peor." } }
      ] },
    rowan: { ch: 2, hidden: true, img: "rowan.jpg", voice: "buttery", name: "Rowan Tilbury", age: 36,
      role: { en: "Home care aide", es: "Auxiliar de cuidados a domicilio" },
      persona: "Rowan Tilbury, 36, home care aide. Open, talkative, a little too eager to be helpful, and genuinely upset. He borrowed money from Esther Dowd and has not finished paying it back, which he knows looks bad and tells you anyway.",
      story: "You bathed and shopped for Esther Dowd twice a week for two years and she was your favourite client. Four days before her illness began you started a three week residential course at Thornbury College, 240 km away, and relief staff covered your visits. You came back to find her buried. Esther lent you 2,000 for your mother's roof eighteen months ago and you have paid back about half.",
      deny: "You have nothing to hide and you will hand over your course register, your hall key card record and your bank statements without being asked twice.",
      composure: 80,
      secrets: [
        { id: "s_rowan_loan", on: ["ev_bank", "ev_rowan_alibi"],
          brief: "You volunteer the loan before you are accused of it: 2,000 for your mother's roof, about half repaid, in her own handwriting in the back of her housekeeping book. You are relieved to be asked.",
          line: { en: "She lent me two thousand for my mother's roof. I have paid back about half. It is written in the back of her housekeeping book in her own hand, and I have been waiting eleven days for somebody to ask me about it.", es: "Me prestó dos mil para el techo de mi mamá. He devuelto como la mitad. Está anotado al final de su libreta de gastos, con su propia letra, y llevo once días esperando que alguien me pregunte por eso." } }
      ],
      quick: [
        { q: { en: "Where were you during her illness?", es: "¿Dónde estuvo durante su enfermedad?" }, a: { en: "Thornbury College, on a dementia care course. Three weeks, signed in every morning. I can give you the register and my card log today.", es: "En Thornbury College, en un curso de cuidados en demencia. Tres semanas, firmando cada mañana. Le puedo dar la lista y el registro de mi tarjeta hoy mismo." } },
        { q: { en: "How was her health before you left?", es: "¿Cómo estaba de salud antes de que usted se fuera?" }, a: { en: "Better than mine. She walked to the library every day and complained about the steps on the way back. That was it.", es: "Mejor que la mía. Caminaba a la biblioteca todos los días y se quejaba de los escalones a la vuelta. Nada más." } },
        { q: { en: "Did she ever talk about her money?", es: "¿Alguna vez habló de su dinero?" }, a: { en: "Once. She said Mr. Marrow had taken it all off her hands and she never had to think about it again. She said it like it was a kindness.", es: "Una vez. Dijo que el señor Marrow se había hecho cargo de todo y que ya no tenía que pensar en eso nunca más. Lo dijo como si fuera un favor." } }
      ] },
    corinne: { ch: 1, img: "corinne.jpg", voice: "glassy", name: "Corinne Dowd-Vale", age: 51,
      role: { en: "Esther's cousin, complainant", es: "Prima de Esther, denunciante" },
      persona: "Corinne Dowd-Vale, 51, a school administrator and Esther's closest living relative. Controlled, formal, furious underneath. She has read everything she could get and brings her own notes.",
      story: "Esther was your father's cousin and you saw her three or four times a year, less once she stopped travelling. You last spoke to her by phone about six weeks before she fell ill and she was fine. You learned she was dead nine days after her burial, from a neighbour on Culvert Street. Mr. Marrow then rang you for forty one seconds. You want to know what she died of.",
      deny: "You have nothing to hide. You admit freely that you were named in her old will and that you have no claim at all now.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "How did you find out she had died?", es: "¿Cómo se enteró de que había muerto?" }, a: { en: "From a tenant on Culvert Street, nine days after they put her in the ground. Nine days, detective. Then he rang me for forty one seconds.", es: "Por un inquilino de la calle Culvert, nueve días después de que la enterraran. Nueve días, detective. Después él me llamó cuarenta y un segundos." } },
        { q: { en: "When did you last speak to her?", es: "¿Cuándo habló con ella por última vez?" }, a: { en: "About six weeks before she took ill. She was planning to come to my daughter's graduation. She asked what she should wear.", es: "Unas seis semanas antes de que se enfermara. Pensaba venir a la graduación de mi hija. Me preguntó qué debía ponerse." } },
        { q: { en: "Do you gain anything from this?", es: "¿Usted gana algo con esto?" }, a: { en: "Nothing. Her old will left me her books and a thousand. The flat and the savings went to him in the spring. I am not here for money.", es: "Nada. Su testamento viejo me dejaba sus libros y mil. El departamento y los ahorros pasaron a él en la primavera. No vengo por dinero." } },
        { q: { en: "Did she ever mention the annuity?", es: "¿Alguna vez mencionó la renta vitalicia?" }, a: { en: "She said Dennis was looking after everything and she had a pension coming in every month. She did not know it had stopped. I checked.", es: "Dijo que Dennis se encargaba de todo y que le entraba una pensión cada mes. No sabía que se había detenido. Lo verifiqué." } }
      ] }
  },

  /* ---------- dispatch ---------- */
  dispatch: [
    { id: "d_start", when: { started: true }, delay: 40, from: "Sgt. Okafor", gives: ["ev_call_log"],
      text: { en: "Carrier records for Marrow are in your file. Look at what he did on day nineteen, while she was still breathing, and then look at when the cousin got her phone call.", es: "Los registros de la operadora de Marrow están en su expediente. Mire lo que hizo el día diecinueve, cuando ella todavía respiraba, y después mire cuándo recibió la prima su llamada." } },
    { id: "d_conduct", when: { found: "ev_annuity" }, delay: 45, from: { en: "Financial Conduct Office", es: "Oficina de Conducta Financiera" }, gives: ["ev_debts"],
      text: { en: "You asked about Marrow Financial. There is an open file. A client money shortfall of one hundred and ninety one thousand, a deadline to restore it, and the hole closes four days after your victim signs. Extract attached.", es: "Preguntó por Marrow Financial. Hay un expediente abierto. Un faltante de fondos de clientes de ciento noventa y un mil, un plazo para reponerlo, y el hueco se cierra cuatro días después de que su víctima firma. Adjunto el extracto." } },
    { id: "d_coroner", when: { solved: 3 }, delay: 20, from: { en: "Coroner's office", es: "Oficina del forense" },
      text: { en: "Read your submission. A certificate with no samples behind it is not a cause of death, it is an opinion. Order granted. Section G, first light, screens up and no press. Take the pathologist with you.", es: "Leí su solicitud. Un certificado sin una sola muestra detrás no es una causa de muerte, es una opinión. Orden concedida. Sección G, al amanecer, con biombos y sin prensa. Lleve al patólogo." } },
    { id: "d_tox", when: { labDone: "ev_exhume" }, delay: 3, from: { en: "Ashcombe Regional Toxicology", es: "Toxicología Regional de Ashcombe" },
      text: { en: "Detective, it is arsenic, and the hair tells you more than the liver does. Rising doses across about three weeks. Whoever did this fed her again and again, every few days, and watched it work. Go and find the source.", es: "Detective, es arsénico, y el cabello dice más que el hígado. Dosis crecientes a lo largo de unas tres semanas. Quien hizo esto se lo dio una y otra vez, cada pocos días, y vio cómo hacía efecto. Vaya a buscar el origen." } },
    { id: "d_da", when: { solved: 5 }, delay: 25, from: { en: "District Attorney's office", es: "Fiscalía" },
      text: { en: "Poison is halfway. I need the hand that carried it. Show me where the arsenic was prepared and who had the tray, and I will charge today.", es: "El veneno es la mitad. Necesito la mano que lo llevó. Muéstreme dónde se preparó el arsénico y quién tenía la bandeja, y presento cargos hoy." } }
  ],

  /* ---------- deductions ---------- */
  deductions: [
    { id: 1, ch: 1, q: { en: "Why did Esther's family hear nothing until she was in the ground?", es: "¿Por qué la familia de Esther no supo nada hasta que ya estaba enterrada?" },
      concl: { en: "Because Dennis Marrow made sure of it. He booked the funeral two days before she died, told the registry she had no relatives, and called her cousin nine days after the burial.", es: "Porque Dennis Marrow se ocupó de que así fuera. Reservó la funeraria dos días antes de que muriera, declaró en el registro que no tenía parientes y llamó a su prima nueve días después del entierro." },
      needs: ["ev_funeral", "ev_call_log"],
      hints: [
        { en: "Somebody decided how this woman would be buried, and when her family would hear about it.", es: "Alguien decidió cómo se enterraría a esta mujer y cuándo se enteraría su familia." },
        { en: "Ask the funeral home who arranged it, then read the notification log in your file.", es: "Pregunte en la funeraria quién lo organizó y luego lea el registro de avisos de su expediente." },
        { en: "Attach the funeral invoice and the notification log.", es: "Adjunte la factura funeraria y el registro de avisos." } ] },
    { id: 2, ch: 1, q: { en: "What did Esther sign, and who gains by her death?", es: "¿Qué firmó Esther y quién gana con su muerte?" },
      concl: { en: "She handed Dennis Marrow 214,000 and her flat for a lifetime annuity. Every obligation he had ended the moment she died, and he had already stopped paying.", es: "Le entregó a Dennis Marrow 214,000 y su departamento a cambio de una renta vitalicia. Todas sus obligaciones terminaron en el momento en que ella murió, y él ya había dejado de pagar." },
      needs: ["ev_annuity", "ev_bank"],
      hints: [
        { en: "Read the deed as a bet on how long she lives.", es: "Lea la escritura como una apuesta sobre cuánto vive ella." },
        { en: "Go through her papers for the agreement, then request both sets of accounts from the bank.", es: "Revise sus papeles para hallar el contrato y luego pida ambas cuentas al banco." },
        { en: "Attach the annuity agreement and the money trail.", es: "Adjunte el contrato de renta vitalicia y el rastro del dinero." } ] },
    { id: 3, ch: 2, q: { en: "Was a cause of death ever actually established?", es: "¿Alguna vez se estableció realmente una causa de muerte?" },
      concl: { en: "No. A healthy woman declined for three weeks with burning pain, peeling skin and tingling limbs, and not one sample was taken. The certificate is an opinion, and it is enough to open the grave.", es: "No. Una mujer sana se deterioró durante tres semanas con dolor ardiente, piel descamada y hormigueo en las extremidades, y no se tomó ni una muestra. El certificado es una opinión, y alcanza para abrir la tumba." },
      needs: ["ev_cert", "ev_medical"],
      hints: [
        { en: "The certificate says gastroenteritis. Ask what it is standing on.", es: "El certificado dice gastroenteritis. Pregunte en qué se apoya." },
        { en: "Request her clinic notes and read them against the certificate, visit by visit.", es: "Pida su historia clínica y léala contra el certificado, consulta por consulta." },
        { en: "Attach the death certificate and the clinic notes.", es: "Adjunte el certificado de defunción y la historia clínica." } ] },
    { id: 4, ch: 2, q: { en: "Could anyone outside the house have poisoned her?", es: "¿Pudo envenenarla alguien de fuera de la casa?" },
      concl: { en: "No. Her regular aide was 240 km away for the whole illness, the relief aide was kept out of the kitchen, and everything Esther ate or drank came up the stairs from that household.", es: "No. Su auxiliar habitual estuvo a 240 km durante toda la enfermedad, al personal de relevo no lo dejaban entrar a la cocina, y todo lo que Esther comió o bebió subió por esas escaleras desde esa casa." },
      needs: ["ev_care_log", "ev_rowan_alibi"],
      hints: [
        { en: "Somebody else was in and out of that room every week. Find out who, and where they were.", es: "Alguien más entraba y salía de ese cuarto cada semana. Averigüe quién y dónde estaba." },
        { en: "Pull the care agency roster, then check the regular aide's whereabouts.", es: "Pida la planilla de la agencia de cuidados y luego verifique el paradero del auxiliar habitual." },
        { en: "Attach the care agency roster and Rowan Tilbury's whereabouts.", es: "Adjunte la planilla de la agencia y el paradero de Rowan Tilbury." } ] },
    { id: 5, ch: 3, q: { en: "What killed Esther Dowd, and where did it come from?", es: "¿Qué mató a Esther Dowd y de dónde salió?" },
      concl: { en: "Arsenic, in repeated doses over three weeks. Four arsenical fly papers are missing from a packet in the shed, and not one was ever hung for flies.", es: "Arsénico, en dosis repetidas durante tres semanas. Faltan cuatro papeles matamoscas arsenicales de un paquete del cobertizo, y ni uno solo se colgó nunca contra las moscas." },
      needs: ["ev_exhume", "ev_flypapers"],
      hints: [
        { en: "The body will tell you what, and the house will tell you where from.", es: "El cuerpo le dirá qué, y la casa le dirá de dónde." },
        { en: "Send the exhumation samples to the lab, then search the shed and look closer at the packet.", es: "Mande las muestras de la exhumación al laboratorio y luego registre el cobertizo y mire de cerca el paquete." },
        { en: "Attach the exhumation and the arsenic fly papers.", es: "Adjunte la exhumación y los papeles matamoscas con arsénico." } ] },
    { id: 6, ch: 3, q: { en: "Whose hand put the arsenic in her food?", es: "¿Qué mano puso el arsénico en su comida?" },
      concl: { en: "Dennis Marrow's. The papers were soaked in a kitchen saucer kept in his office desk, his print is on the dropper, and he carried every evening tray up those stairs alone while his wife was on nights.", es: "La de Dennis Marrow. Los papeles se remojaron en un platillo de cocina guardado en el cajón de su oficina, su huella está en el gotero, y él subía solo cada bandeja de la noche mientras su esposa hacía turnos nocturnos." },
      needs: ["ev_saucer", "ev_timeline"],
      hints: [
        { en: "Extracting the poison takes water, a dish and privacy. Then somebody still has to carry it upstairs.", es: "Extraer el veneno requiere agua, un recipiente y privacidad. Y alguien igual tiene que subirlo." },
        { en: "Search the desk at his office and send what you find to the lab, then ask the kitchen who fed her.", es: "Registre el escritorio de su oficina y mande al laboratorio lo que encuentre, y luego pregunte en la cocina quién le daba de comer." },
        { en: "Attach the saucer from the office and the household routine.", es: "Adjunte el platillo de la oficina y la rutina de la casa." } ] }
  ],

  /* ---------- accusation ---------- */
  accuse: {
    labels: {
      weapon: { en: "How she was poisoned", es: "Cómo la envenenaron" },
      entry: { en: "Where the poison came from", es: "De dónde salió el veneno" } },
    suspects: [
      { id: "dennis", name: "Dennis Marrow" }, { id: "vera", name: "Vera Marrow" },
      { id: "sloane", name: "Dr. Harriet Sloane" }, { id: "rowan", name: "Rowan Tilbury" },
      { id: "none", name: { en: "Nobody. She died of natural causes", es: "Nadie. Murió por causas naturales" } } ],
    guilty: ["dennis"],
    motives: [
      { id: "annuity", ok: true, label: { en: "To end the annuity payments and keep her savings and her flat", es: "Para terminar los pagos de la renta y quedarse con sus ahorros y su departamento" } },
      { id: "mercy", label: { en: "To spare an old woman a long illness", es: "Para ahorrarle a una anciana una larga enfermedad" } },
      { id: "will", label: { en: "She was about to change her will back in favour of her cousins", es: "Estaba por cambiar su testamento de nuevo a favor de sus primas" } },
      { id: "flies", label: { en: "An accident with household fly papers", es: "Un accidente con papeles matamoscas de la casa" } },
      { id: "cover", label: { en: "To cover up a doctor's mistake", es: "Para encubrir el error de una doctora" } } ],
    weapon: "ev_saucer",
    entry: ["ev_flypapers", "ev_shop"]
  },

  /* ---------- debrief ---------- */
  debrief: {
    happened: { en: "Dennis Marrow's practice was short 191,400 of client money and he had six months to put it back. Esther Dowd had been his lodger for nine years and trusted him completely. He drafted a deed that handed him her savings and her flat at once, in exchange for 1,150 a month for the rest of her life, witnessed by his own assistant with no lawyer of her own anywhere near it. Four days after her money cleared, the shortfall closed. He paid her twice and then stopped.\n\nWhen his wife brought home two packets of old arsenical fly papers for the yard flies, he took four of them, soaked them in a kitchen saucer and drew off the liquid with a dropper. For three weeks he carried her supper tray up himself while his wife was on nights, and increased the dose. The doctor wrote gastroenteritis three times without taking a single sample. He booked the shared plot two days before Esther died, told the registry she had no family, and rang her cousin nine days after the burial.\n\nVera Marrow bought the papers in her own name, in daylight, along with a window screen, and hung none of them. She was charged with nothing. Dr. Sloane was not corrupt; she was overloaded and she signed what she had assumed. Rowan Tilbury was 240 km away the whole time.", es: "A la firma de Dennis Marrow le faltaban 191,400 de fondos de clientes y tenía seis meses para reponerlos. Esther Dowd llevaba nueve años como su inquilina y confiaba en él por completo. Él redactó una escritura que le entregaba de inmediato los ahorros y el departamento de ella, a cambio de 1,150 al mes por el resto de su vida, atestiguada por su propia asistente y sin que ningún abogado de ella se acercara. Cuatro días después de acreditarse el dinero, el faltante quedó cubierto. Le pagó dos meses y después dejó de pagar.\n\nCuando su esposa trajo a casa dos paquetes de viejos papeles matamoscas arsenicales por las moscas del patio, él tomó cuatro, los remojó en un platillo de cocina y extrajo el líquido con un gotero. Durante tres semanas le subió él mismo la bandeja de la cena mientras su esposa hacía turnos de noche, y aumentó la dosis. La doctora escribió gastroenteritis tres veces sin tomar una sola muestra. Reservó la fosa compartida dos días antes de que Esther muriera, declaró en el registro que no tenía familia y llamó a su prima nueve días después del entierro.\n\nVera Marrow compró los papeles a su propio nombre, a plena luz, junto con un mosquitero, y no colgó ninguno. No fue acusada de nada. La doctora Sloane no era corrupta: estaba desbordada y firmó lo que había dado por supuesto. Rowan Tilbury estuvo a 240 km durante todo el tiempo." },
    real: { en: "Inspired by a 1911 case in London. A wealthy older woman lodged with the family of an insurance superintendent and signed her savings and her property over to him in return for an annuity for life. Within months she was suffering severe stomach pains, and she died a few weeks later. A doctor certified natural causes and she was buried quickly in a cheap common grave, with the landlord arranging the funeral. Her cousins were told only after the burial and went to the authorities. The body was exhumed and arsenic was found. Investigators concluded the poison had been extracted from arsenical fly papers bought by the household, a common product at the time. The landlord was convicted and hanged in 1912; his wife, tried with him, was acquitted.", es: "Inspirado en un caso de 1911 en Londres. Una mujer mayor y acomodada vivía como inquilina con la familia de un supervisor de seguros y le firmó a él sus ahorros y su propiedad a cambio de una renta vitalicia. A los pocos meses sufría fuertes dolores de estómago y murió semanas después. Un médico certificó causas naturales y la enterraron rápido en una fosa común barata, con el casero a cargo del funeral. A sus primos les avisaron solo después del entierro y acudieron a las autoridades. El cuerpo fue exhumado y se halló arsénico. Los investigadores concluyeron que el veneno se había extraído de papeles matamoscas arsenicales comprados por la casa, un producto común en la época. El casero fue condenado y ejecutado en 1912; su esposa, juzgada junto a él, fue absuelta." },
    fact: { en: "From the real case: the elderly lodger, the transfer of everything in exchange for a lifetime annuity, the sudden stomach illness and quick death, a doctor certifying natural causes without looking hard, the rushed burial in a cheap shared grave arranged by the landlord, relatives told only afterwards, the exhumation and the arsenic, the fly papers bought by a member of the household, and the wife tried and cleared.\n\nInvented for the game: every name, Wrenmoor and Ashcombe, the client money shortfall and the audit deadline, the care agency and Rowan Tilbury's course, the saucer and dropper in the office desk, the hair segment analysis, and the phone and registry records.", es: "Del caso real: la inquilina mayor, la cesión de todo a cambio de una renta vitalicia, la enfermedad estomacal repentina y la muerte rápida, un médico certificando causas naturales sin investigar, el entierro apresurado en una fosa compartida barata organizado por el casero, los parientes avisados solo después, la exhumación y el arsénico, los papeles matamoscas comprados por alguien de la casa, y la esposa juzgada y absuelta.\n\nInventado para el juego: todos los nombres, Wrenmoor y Ashcombe, el faltante de fondos de clientes y el plazo de auditoría, la agencia de cuidados y el curso de Rowan Tilbury, el platillo y el gotero en el escritorio, el análisis por segmentos del cabello, y los registros telefónicos y del registro civil." }
  }
});
