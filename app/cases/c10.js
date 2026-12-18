/* Cold Files, case 10 "The Beach Man". Open file, inspired by an unsolved 1948 case. All people and places are fictional. */
window.CASES = window.CASES || [];
window.CASES.push({
  id: "c10", order: 10, media: "media/c10/", chapters: 2, open: true,
  length: { en: "35 min", es: "35 min" },
  title: { en: "The Beach Man", es: "El Hombre de la Playa" },
  tagline: {
    en: "A man in a good suit, dead against the sea wall. No name, no labels, no phone, and three printed words hidden in his waistband.",
    es: "Un hombre de buen traje, muerto contra el malecón. Sin nombre, sin etiquetas, sin teléfono, y tres palabras impresas escondidas en su pretina."
  },
  cover: "cover.jpg",
  intro: "opening.mp4",
  advisory: {
    en: ["Death", "Suicide (discussed)", "Unsolved case"],
    es: ["Muerte", "Suicidio (mencionado)", "Caso sin resolver"]
  },
  disclaimer: {
    en: "Inspired by real events. Names, places, dates and details have been changed. Everyone shown is fictional. Images, video and voices are AI generated.",
    es: "Inspirado en hechos reales. Se cambiaron nombres, lugares, fechas y detalles. Todas las personas son ficticias. Imágenes, video y voces generados por IA."
  },
  briefing: {
    en: "Detective. Okafor. This one is an open file, and it may stay open. A man found dead at dawn on Harlan Beach, sitting against the sea wall in a good suit. No wallet, no phone, and someone cut every label out of his clothes. Nobody has come looking for him. You will not get a confession here. Get me the best explanation the evidence supports, and be honest about what it cannot.",
    es: "Detective. Okafor. Este es un expediente abierto, y puede que siga así. Un hombre hallado muerto al amanecer en la playa Harlan, sentado contra el malecón, de buen traje. Sin billetera, sin teléfono, y alguien recortó todas las etiquetas de su ropa. Nadie ha venido a buscarlo. Aquí no va a conseguir una confesión. Tráigame la mejor explicación que la evidencia sostenga, y sea honesto sobre lo que no puede sostener."
  },

  evidence: {
    /* ---------- chapter 1: Harlan Beach ---------- */
    ev_scene_log: { ch: 1, start: true, kind: "doc", level: 0,
      name: { en: "First officer's report", es: "Informe del primer agente" },
      text: { en: "PORT ELDEN POLICE · FIRST OFFICER'S REPORT\nHarlan Beach, below the convalescent home steps\nTuesday 06:58\n\nFound 06:32 by a jogger. Adult male, 40 to 50, about 1.80 m, dead. Seated on the sand, back against the sea wall, legs stretched and crossed, head back.\n\nDress: grey-brown suit, brown knitted pullover, white shirt, red and blue tie, polished brown shoes. No hat, no coat.\nShoes: clean and dry, almost no sand on them.\nAn unlit cigarette rests on his right collar.\n\nNo wallet. No phone. No keys. No identification of any kind.", es: "POLICÍA DE PORT ELDEN · INFORME DEL PRIMER AGENTE\nPlaya Harlan, bajo la escalera del hogar de convalecientes\nMartes 06:58\n\nHallado a las 06:32 por un corredor. Hombre adulto, 40 a 50 años, cerca de 1,80 m, fallecido. Sentado en la arena, espalda contra el malecón, piernas estiradas y cruzadas, cabeza hacia atrás.\n\nVestimenta: traje gris café, suéter tejido café, camisa blanca, corbata roja y azul, zapatos café lustrados. Sin sombrero, sin abrigo.\nZapatos: limpios y secos, casi sin arena.\nUn cigarrillo sin encender descansa sobre su cuello derecho.\n\nSin billetera. Sin teléfono. Sin llaves. Sin ningún tipo de identificación." } },
    ev_witness_couple: { ch: 1, start: true, kind: "statement", level: 0,
      name: { en: "Evening walkers' statement", es: "Declaración de los paseantes" },
      text: { en: "Mr and Mrs Odell, Monday about 19:20: \"We walked past a man lying on the sand by the wall, right where they found him. He stretched his right arm up, then let it drop. We thought he'd had a few and was sleeping it off.\"\n\nA cyclist on the promenade at about 19:45 saw a man in the same spot, not moving.", es: "Señor y señora Odell, lunes cerca de las 19:20: \"Pasamos junto a un hombre tendido en la arena junto al muro, justo donde lo encontraron. Levantó el brazo derecho y lo dejó caer. Pensamos que había tomado de más y estaba durmiendo la mona.\"\n\nUn ciclista en el paseo, cerca de las 19:45, vio a un hombre en el mismo lugar, sin moverse." } },
    ev_scene: { ch: 1, kind: "image", media: "beach.jpg", level: 1,
      name: { en: "Sea wall at Harlan Beach", es: "Malecón de la playa Harlan" },
      text: { en: "The spot below the steps, photographed after the body was removed. Evidence markers on the sand. No drag marks, no footprints but his own and the jogger's, no vomit, no bottle, no cup.", es: "El lugar bajo la escalera, fotografiado después de retirar el cuerpo. Marcadores en la arena. Sin marcas de arrastre, sin huellas salvo las suyas y las del corredor, sin vómito, sin botella, sin vaso." } },
    ev_property: { ch: 1, kind: "doc", level: 0,
      name: { en: "Property list", es: "Inventario de pertenencias" },
      text: { en: "PROPERTY LIST · UNIDENTIFIED MALE\n\nRight trouser pocket: unused rail ticket, Central to Harlan, bought Monday 10:50. Used bus ticket, route 14, Central to Harlan, Monday about 11:15.\nLeft trouser pocket: aluminium comb, packet of chewing gum, box of matches.\nJacket: a cigarette pack of the Kestrel brand containing seven cigarettes of a different, cheaper brand.\nCoins: a few. No notes, no cards.\n\nNot found: wallet, phone, keys, any paper with a name.", es: "INVENTARIO · HOMBRE NO IDENTIFICADO\n\nBolsillo derecho del pantalón: boleto de tren sin usar, Central a Harlan, comprado el lunes 10:50. Boleto de bus usado, línea 14, Central a Harlan, lunes cerca de las 11:15.\nBolsillo izquierdo: peineta de aluminio, paquete de chicles, caja de fósforos.\nChaqueta: una cajetilla marca Kestrel con siete cigarrillos de otra marca, más barata.\nMonedas: unas pocas. Ni billetes ni tarjetas.\n\nNo encontrado: billetera, teléfono, llaves, cualquier papel con un nombre." } },
    ev_labels: { ch: 1, kind: "image", media: "labels.jpg", level: 0,
      name: { en: "Cut-out labels", es: "Etiquetas recortadas" },
      text: { en: "Every maker's label has been cut out of his jacket, trousers, pullover and shirt. Neat, small cuts, made with short-bladed scissors.", es: "Todas las etiquetas de fabricante fueron recortadas de su chaqueta, pantalón, suéter y camisa. Cortes pequeños y prolijos, hechos con unas tijeras de hoja corta." },
      hidden: { en: "A repair to the right trouser pocket is sewn with an unusual orange waxed thread.", es: "Un arreglo en el bolsillo derecho del pantalón está cosido con un hilo encerado naranja, poco común." } },
    ev_scrap: { ch: 1, kind: "image", media: "scrap.jpg", level: 0,
      name: { en: "Rolled scrap from the fob pocket", es: "Papelito enrollado del bolsillo relojero" },
      text: { en: "In a tiny fob pocket sewn inside the trouser waistband: a tightly rolled scrap of paper, 2 by 1.5 cm. Printed on it, in an old serif typeface, three words: \"It is ended.\"", es: "En un diminuto bolsillo relojero cosido por dentro de la pretina: un papelito muy enrollado, de 2 por 1,5 cm. Impresas en él, con una tipografía antigua, tres palabras: \"Se ha terminado.\"" },
      lab: { secs: 40, result: { en: "LAB: paper and typeface match the closing line of \"A Garden of Quatrains\", an English translation of Persian verse, from a small private press edition printed decades ago. The edge was torn, not cut.", es: "LAB: el papel y la tipografía coinciden con la línea final de \"Un Jardín de Cuartetas\", una traducción de poesía persa, de una pequeña edición privada impresa hace décadas. El borde fue rasgado, no cortado." } } },
    ev_late_witness: { ch: 1, kind: "statement", level: 0,
      name: { en: "Late witness, the promenade", es: "Testigo tardía, el paseo" },
      text: { en: "Ruth Kale came forward nine days later: \"About eleven on Monday night I was walking home along the promenade. A man in a dark coat was standing at the top of those steps, looking down at the beach, where someone was lying by the wall. Then he walked off towards Seacliff Terrace. I didn't see his face. I can't swear it was the same spot.\"", es: "Ruth Kale se presentó nueve días después: \"Como a las once del lunes en la noche iba caminando a casa por el paseo. Un hombre de abrigo oscuro estaba parado arriba de esa escalera, mirando hacia la playa, donde había alguien tendido junto al muro. Después se fue caminando hacia Seacliff Terrace. No le vi la cara. No puedo jurar que fuera el mismo lugar.\"" } },
    ev_autopsy: { ch: 1, kind: "doc", level: 1,
      name: { en: "Post-mortem report", es: "Informe de autopsia" },
      text: { en: "PORT ELDEN MORTUARY · POST-MORTEM\n\nMale, 40 to 50, 1.80 m. Fit, athletic build; strong calf muscles.\nExternal: no injuries, no needle marks, no signs of a struggle.\nHeart: normal for age. No sign of a heart attack.\nBrain, stomach, kidneys and liver: congested with blood. Spleen about three times normal size. Some blood mixed with the stomach contents.\nLast meal: a pasty, about 3 to 4 hours before death.\nTime of death: about 02:00 Tuesday.\n\nCause of death: not determined. Findings would fit a poison. Samples sent for full toxicology.", es: "MORGUE DE PORT ELDEN · AUTOPSIA\n\nHombre, 40 a 50 años, 1,80 m. En buena forma, contextura atlética; pantorrillas muy desarrolladas.\nExterior: sin lesiones, sin marcas de aguja, sin señales de lucha.\nCorazón: normal para su edad. Sin señales de infarto.\nCerebro, estómago, riñones e hígado: congestionados de sangre. Bazo unas tres veces su tamaño normal. Algo de sangre mezclada con el contenido gástrico.\nÚltima comida: una empanada, unas 3 a 4 horas antes de la muerte.\nHora de muerte: cerca de las 02:00 del martes.\n\nCausa de muerte: no determinada. Los hallazgos serían compatibles con un veneno. Muestras enviadas a toxicología completa." },
      lab: { secs: 60, result: { en: "LAB: full toxicology screen complete. The report has been sent to your messages.", es: "LAB: análisis toxicológico completo terminado. El informe fue enviado a sus mensajes." } } },
    ev_tox: { ch: 1, kind: "doc", level: 0,
      name: { en: "Toxicology report", es: "Informe toxicológico" },
      text: { en: "TOXICOLOGY · FULL SCREEN\nSamples: blood, urine, stomach contents, liver\n\nScreened for more than 1,200 drugs, poisons and their breakdown products.\nResult: nothing detected beyond traces of caffeine.\n\nPathologist's comment: \"A negative screen does not rule out poisoning. A few substances break down quickly after death, and some are in no standard screen. I am satisfied this death was not natural. I cannot tell you what caused it, or who gave it.\"", es: "TOXICOLOGÍA · ANÁLISIS COMPLETO\nMuestras: sangre, orina, contenido gástrico, hígado\n\nSe buscaron más de 1.200 fármacos, venenos y sus metabolitos.\nResultado: no se detectó nada salvo trazas de cafeína.\n\nComentario del patólogo: \"Un análisis negativo no descarta un envenenamiento. Algunas sustancias se degradan rápido después de la muerte, y otras no están en ningún análisis estándar. Estoy convencido de que esta muerte no fue natural. No puedo decirle qué la causó, ni quién lo administró.\"" } },
    ev_suitcase: { ch: 1, kind: "image", media: "suitcase.jpg", level: 0,
      name: { en: "Suitcase from the station", es: "Maleta de la estación" },
      text: { en: "A brown suitcase left at the Central Station cloakroom on Monday at 08:40 and never collected. Its own label has been torn off. Inside: shirts, a dressing gown and trousers, all with the labels cut out; small nail scissors; a stencil brush; a table knife cut down to a short, sharp blade; a card of orange waxed thread.", es: "Una maleta café dejada en la consigna de la estación Central el lunes a las 08:40 y nunca retirada. Su propia etiqueta fue arrancada. Adentro: camisas, una bata y pantalones, todos con las etiquetas recortadas; unas tijeritas de uñas; un pincel de estarcir; un cuchillo de mesa recortado hasta dejar una hoja corta y afilada; una tarjeta de hilo encerado naranja." },
      hidden: { en: "One vest still has half a laundry tag sewn in the neck. The rest was torn away. What is left reads: \"ARD\".", es: "Una camiseta aún tiene media etiqueta de lavandería cosida en el cuello. El resto fue arrancado. Lo que queda dice: \"ARD\"." } },
    ev_cloak_statement: { ch: 1, kind: "statement", level: 0,
      name: { en: "Cloakroom attendant's statement", es: "Declaración del encargado de consigna" },
      text: { en: "Cloakroom attendant, Central Station: \"Monday, twenty to nine. Tall man, alone, nice suit. Paid cash, didn't want a receipt, didn't say a word more than he had to. In a bit of a hurry. Never came back for it.\"", es: "Encargado de consigna, estación Central: \"Lunes, nueve menos veinte. Hombre alto, solo, buen traje. Pagó en efectivo, no quiso boleta, no dijo ni una palabra más de lo necesario. Medio apurado. Nunca volvió a buscarla.\"" } },

    /* ---------- chapter 2: the book ---------- */
    ev_book: { ch: 2, kind: "image", media: "book.jpg", level: 0,
      name: { en: "The book from the car", es: "El libro del auto" },
      text: { en: "A copy of \"A Garden of Quatrains\", private press edition, handed in by a driver who found it in his parked car. The last page has been torn out.", es: "Un ejemplar de \"Un Jardín de Cuartetas\", edición privada, entregado por un conductor que lo encontró en su auto estacionado. Le arrancaron la última página." },
      hidden: { en: "On the inside back cover, in faint pencil: five lines of capital letters, one of them struck through. Below them, a phone number.", es: "En el interior de la contratapa, a lápiz muy suave: cinco líneas de letras mayúsculas, una de ellas tachada. Debajo, un número de teléfono." } },
    ev_car_owner: { ch: 2, kind: "statement", level: 0,
      name: { en: "Driver's statement", es: "Declaración del conductor" },
      text: { en: "Leon Hardy, 61: \"I park on Seacliff Terrace and leave the windows down when it's warm. The book was on the floor behind the passenger seat. Somebody must have tossed it in. I think it turned up around the time that man was found, maybe the day before. I only thought of it when I saw your appeal.\"", es: "Leon Hardy, 61: \"Estaciono en Seacliff Terrace y dejo las ventanas abajo cuando hace calor. El libro estaba en el piso detrás del asiento del copiloto. Alguien debió tirarlo adentro. Creo que apareció más o menos cuando encontraron a ese hombre, quizás el día antes. Solo me acordé cuando vi su llamado.\"" } },
    ev_page_match: { ch: 2, kind: "doc", level: 0,
      name: { en: "Torn edge comparison", es: "Comparación del borde rasgado" },
      text: { en: "QUESTIONED DOCUMENTS UNIT\n\nItem 1: rolled scrap from the fob pocket.\nItem 2: \"A Garden of Quatrains\", stub of the torn final page.\n\nThe tear line, paper fibres and print position align. The scrap was torn from this copy.\n\nPrints on the book: smudged partials only, no match on file.", es: "UNIDAD DE DOCUMENTOS DUBITADOS\n\nÍtem 1: papelito enrollado del bolsillo relojero.\nÍtem 2: \"Un Jardín de Cuartetas\", resto de la última página arrancada.\n\nLa línea de rasgado, las fibras del papel y la posición de la impresión coinciden. El papelito se arrancó de este ejemplar.\n\nHuellas en el libro: solo parciales borrosas, sin coincidencias en archivo." } },
    ev_code: { ch: 2, kind: "doc", level: 0,
      name: { en: "The pencilled letters", es: "Las letras a lápiz" },
      text: { en: "CIPHER UNIT · back cover of the book\n\nGRSOAET\nLTWIAHM  (struck through)\nOBSAFTMW\nSMLHPAAEIC\nNTWATRT\n\nAnalysis: letter frequencies match the FIRST letters of words in English, not a substitution cipher. Most likely a message or notes written as initials. Without the text it stands for, it cannot be read. Several readings proposed, none confirmed.\n\nStatus: unbroken.", es: "UNIDAD DE CIFRADO · contratapa del libro\n\nGRSOAET\nLTWIAHM  (tachada)\nOBSAFTMW\nSMLHPAAEIC\nNTWATRT\n\nAnálisis: la frecuencia de letras coincide con las PRIMERAS letras de palabras en inglés, no con un cifrado por sustitución. Lo más probable es un mensaje o apuntes escritos con iniciales. Sin el texto al que corresponde, no se puede leer. Se propusieron varias lecturas, ninguna confirmada.\n\nEstado: sin descifrar." } },
    ev_number: { ch: 2, kind: "doc", level: 0,
      name: { en: "Number on the back cover", es: "Número de la contratapa" },
      text: { en: "CARRIER LOOKUP\n\nThe number pencilled on the back cover is a landline at 12 Seacliff Terrace, Harlan.\nSubscriber: Dana Morrow, 48, registered nurse.\n\nDistance from the house to the spot where the man was found: about 400 m.\nThe line made and received no calls on the Monday evening.", es: "CONSULTA A LA OPERADORA\n\nEl número escrito a lápiz en la contratapa es un teléfono fijo en Seacliff Terrace 12, Harlan.\nTitular: Dana Morrow, 48, enfermera titulada.\n\nDistancia desde la casa hasta el lugar donde se halló al hombre: unos 400 m.\nLa línea no hizo ni recibió llamadas el lunes en la noche." } },
    ev_dana_statement: { ch: 2, kind: "statement", level: 0,
      name: { en: "Dana Morrow at her door", es: "Dana Morrow en su puerta" },
      text: { en: "Dana Morrow, on her doorstep, arms folded: \"I don't know him. I've never seen him. Plenty of people have my number, I've worked at three hospitals.\" She did not ask to see a photograph, and she did not ask how he died.", es: "Dana Morrow, en el umbral, de brazos cruzados: \"No lo conozco. Nunca lo he visto. Mucha gente tiene mi número, he trabajado en tres hospitales.\" No pidió ver una fotografía, y no preguntó cómo murió." } },
    ev_bust: { ch: 2, kind: "image", media: "bust.jpg", level: 1,
      name: { en: "Plaster cast of his face", es: "Molde de yeso de su rostro" },
      text: { en: "A plaster cast of the man's head and shoulders, made at the mortuary so people could be shown his face without photographs of the dead. A few hairs were caught in the mould.", es: "Un molde de yeso de la cabeza y los hombros del hombre, hecho en la morgue para mostrar su rostro sin fotografías del cadáver. Quedaron algunos cabellos atrapados en el molde." } },
    ev_hair: { ch: 2, kind: "statement", level: 0,
      name: { en: "Hairs from the plaster cast", es: "Cabellos del molde de yeso" },
      text: { en: "Six hairs, with roots, recovered from the inside of the plaster mould. Enough for a dense DNA profile.", es: "Seis cabellos, con raíz, recuperados del interior del molde de yeso. Suficiente para un perfil de ADN detallado." },
      lab: { secs: 90, result: { en: "LAB: profile complete and uploaded to the genealogy databases that permit police use. The genealogist's report will come to your messages.", es: "LAB: perfil completo y cargado en las bases genealógicas que permiten uso policial. El informe de la genealogista llegará a sus mensajes." } } },
    ev_genealogy: { ch: 2, kind: "doc", level: 0,
      name: { en: "Genetic genealogy report", es: "Informe de genealogía genética" },
      text: { en: "FORENSIC GENETIC GENEALOGY · INTERIM REPORT\n\nMatches: two second cousins and one third cousin, all on one family line from Kellbrook, 700 km inland.\nFamily tree built back four generations.\n\nProposed identity: MICHAEL ARDEN, born 49 years ago, electrical technician, Kellbrook. Separated from his wife. No missing person report was ever filed.\n\nConfidence: strong, but not yet confirmed by a close relative.\nNote: a name does not establish how or why he died.", es: "GENEALOGÍA GENÉTICA FORENSE · INFORME PRELIMINAR\n\nCoincidencias: dos primos segundos y un primo tercero, todos de una misma rama familiar de Kellbrook, a 700 km tierra adentro.\nÁrbol genealógico reconstruido cuatro generaciones atrás.\n\nIdentidad propuesta: MICHAEL ARDEN, nacido hace 49 años, técnico electricista, Kellbrook. Separado de su esposa. Nunca se presentó una denuncia por desaparición.\n\nConfianza: alta, pero aún no confirmada por un pariente cercano.\nNota: un nombre no establece cómo ni por qué murió." } },
    ev_arden_wife: { ch: 2, kind: "statement", level: 0,
      name: { en: "Kellbrook police: the estranged wife", es: "Policía de Kellbrook: la esposa separada" },
      text: { en: "Kellbrook police spoke to Michael Arden's estranged wife. She has not seen him in two years. \"A quiet man. He read poetry and kept to himself.\" Before they separated he told her more than once that one day he would \"go somewhere nobody knows me and just stop\". He had no enemies she knew of and no debts. She does not recognise the name Dana Morrow, or Port Elden.", es: "La policía de Kellbrook habló con la esposa separada de Michael Arden. No lo ve hace dos años. \"Un hombre callado. Leía poesía y no se metía con nadie.\" Antes de separarse le dijo más de una vez que algún día se iría \"a un lugar donde nadie me conozca, y ahí me detendría\". No tenía enemigos que ella supiera, ni deudas. No reconoce el nombre Dana Morrow, ni Port Elden." } },
    ev_voss_lead: { ch: 2, kind: "statement", level: 0,
      name: { en: "Dana Morrow: the other copy", es: "Dana Morrow: el otro ejemplar" },
      text: { en: "Dana Morrow: \"Years ago, before I married, I gave a copy of that same book to a man called Peter Voss. A ship's officer. He lives down by the harbour now, I think. When you showed me that cast I was afraid it was him.\"", es: "Dana Morrow: \"Hace años, antes de casarme, le regalé un ejemplar de ese mismo libro a un hombre llamado Peter Voss. Oficial de barco. Creo que ahora vive cerca del puerto. Cuando me mostró ese molde tuve miedo de que fuera él.\"" } },
    ev_voss_copy: { ch: 2, kind: "doc", level: 0,
      name: { en: "Peter Voss's copy", es: "El ejemplar de Peter Voss" },
      text: { en: "Peter Voss, 56, alive and well, produces his own copy of \"A Garden of Quatrains\", same private press edition.\nFinal page: INTACT.\nFlyleaf: inscribed in Dana's hand, dated 22 years ago.\n\nHarbour gate log: Voss on duty as night watchman from 18:00 Monday to 06:00 Tuesday, badge scans every hour.", es: "Peter Voss, 56, vivo y sano, muestra su propio ejemplar de \"Un Jardín de Cuartetas\", misma edición privada.\nÚltima página: INTACTA.\nGuarda: dedicatoria de puño y letra de Dana, fechada hace 22 años.\n\nRegistro del portón del puerto: Voss de turno como sereno desde las 18:00 del lunes hasta las 06:00 del martes, con marcaje de credencial cada hora." } }
  },

  locations: [
    { id: "beach", ch: 1, img: "beach.jpg", level: 1, name: { en: "Harlan Beach, the sea wall", es: "Playa Harlan, el malecón" },
      note: { en: "Low tide, gulls, the convalescent home on the cliff behind. The sand where he sat has already been smoothed by the wind.", es: "Marea baja, gaviotas, el hogar de convalecientes en el acantilado detrás. La arena donde estuvo sentado ya la alisó el viento." },
      actions: [
        { label: { en: "Photograph the spot", es: "Fotografiar el lugar" }, gives: ["ev_scene"] },
        { label: { en: "Canvass the promenade", es: "Preguntar en el paseo" }, gives: ["ev_late_witness"] },
        { label: { en: "Look along the wall", es: "Recorrer el muro" }, note: { en: "Steps every hundred metres. From the top of these, the houses of Seacliff Terrace are a three minute walk.", es: "Escaleras cada cien metros. Desde lo alto de esta, las casas de Seacliff Terrace quedan a tres minutos a pie." } } ] },
    { id: "morgue", ch: 1, name: { en: "Port Elden mortuary", es: "Morgue de Port Elden" },
      actions: [
        { label: { en: "Go through his pockets", es: "Revisar sus bolsillos" }, gives: ["ev_property"] },
        { label: { en: "Examine his clothes", es: "Examinar su ropa" }, gives: ["ev_labels"] },
        { label: { en: "Check inside the waistband", es: "Revisar por dentro de la pretina" }, gives: ["ev_scrap"], needs: ["ev_labels"] },
        { label: { en: "Read the post-mortem", es: "Leer la autopsia" }, gives: ["ev_autopsy"] } ] },
    { id: "station", ch: 1, name: { en: "Central Station cloakroom", es: "Consigna de la estación Central" },
      actions: [
        { label: { en: "Ask about luggage never collected", es: "Preguntar por equipaje nunca retirado" }, gives: ["ev_suitcase"] },
        { label: { en: "Talk to the attendant", es: "Hablar con el encargado" }, gives: ["ev_cloak_statement"], needs: ["ev_suitcase"] } ] },

    { id: "desk", ch: 2, name: { en: "Harlan police front desk", es: "Mesón de la policía de Harlan" },
      actions: [
        { label: { en: "Interview the driver who found the book", es: "Entrevistar al conductor que halló el libro" }, gives: ["ev_car_owner"], needs: ["ev_book"] },
        { label: { en: "Compare the scrap with the book", es: "Comparar el papelito con el libro" }, gives: ["ev_page_match"], needs: ["ev_book", "ev_scrap"] },
        { label: { en: "Send the pencilled letters to the cipher unit", es: "Enviar las letras a lápiz a la unidad de cifrado" }, gives: ["ev_code"], needs: ["ev_book"] },
        { label: { en: "Trace the phone number", es: "Rastrear el número de teléfono" }, gives: ["ev_number"], needs: ["ev_book"] } ] },
    { id: "seacliff", ch: 2, name: { en: "12 Seacliff Terrace", es: "Seacliff Terrace 12" },
      note: { en: "A neat bungalow, net curtains, 400 m from the steps.", es: "Una casa baja ordenada, visillos, a 400 m de la escalera." },
      actions: [ { label: { en: "Knock on the door", es: "Tocar la puerta" }, gives: ["ev_dana_statement"], needs: ["ev_number"], meet: "dana" } ] },
    { id: "morgue2", ch: 2, name: { en: "Port Elden mortuary, identification room", es: "Morgue de Port Elden, sala de identificación" },
      actions: [
        { label: { en: "Look at the plaster cast", es: "Mirar el molde de yeso" }, gives: ["ev_bust"] },
        { label: { en: "Recover hairs from the mould", es: "Recuperar cabellos del molde" }, gives: ["ev_hair"], needs: ["ev_bust"] } ] },
    { id: "harbour", ch: 2, name: { en: "Harbourside flats", es: "Departamentos del puerto" },
      note: { en: "You need a name before you knock on doors here.", es: "Necesita un nombre antes de tocar puertas aquí." },
      actions: [ { label: { en: "Find Peter Voss", es: "Buscar a Peter Voss" }, gives: ["ev_voss_copy"], needs: ["ev_voss_lead"], meet: "voss" } ] }
  ],

  people: {
    dana: { ch: 2, hidden: true, img: "dana.jpg", loops: { calm: "dana_calm.mp4", nervous: "dana_nervous.mp4" }, voice: "airy", name: "Dana Morrow", age: 48,
      role: { en: "Nurse, Seacliff Terrace", es: "Enfermera, Seacliff Terrace" },
      persona: "Dana Morrow, 48, registered nurse on the night roster at Port Elden General, married, with a quiet home life on Seacliff Terrace. Guarded, clipped, polite on the surface; you answer with as few words as possible and steer back to your shifts and your husband. You glance at the door when you are uneasy. You are evasive because you are frightened of your past becoming gossip, not because you harmed anyone. You do not know for certain who the dead man is.",
      story: "You do not know the man and have never seen him. Your number is on lots of lists; you have worked at three hospitals. On Monday night you were at home with your husband; you went to bed about ten and heard nothing.",
      deny: "Deny or deflect: knowing the man, recognising his face, ever owning or giving away the book, anything about your life before your marriage. Never claim knowledge of how he died; you truly do not know. Do not make up a relationship with him.",
      composure: 75,
      secrets: [
        { id: "s_dana_number", on: ["ev_number", "ev_book"],
          brief: "You admit the number in the book is yours, but insist you have no idea why a stranger would have it and that you do not know him.",
          line: { en: "Yes. That's my number. I don't know why a stranger would have it written in a book. I don't know him. I've told you.", es: "Sí. Ese es mi número. No sé por qué un desconocido lo tendría anotado en un libro. No lo conozco. Ya se lo dije." } },
        { id: "s_dana_cast", needs: ["s_dana_number"], on: ["ev_bust"],
          brief: "Shown the plaster cast you go pale, look away and grip the table. You say it is nobody you know, but you ask the detective, almost begging, to keep your name out of the papers because you have a husband and neighbours.",
          line: { en: "No. No, it's nobody I know. Please... can you keep my name out of the papers? I have a husband. I have neighbours. I can't have this on my door.", es: "No. No, no es nadie que conozca. Por favor... ¿puede dejar mi nombre fuera de los diarios? Tengo marido. Tengo vecinos. No puedo tener esto en mi puerta." } },
        { id: "s_dana_book", needs: ["s_dana_cast"], on: ["ev_page_match", "ev_scrap", "ev_code"], gives: ["ev_voss_lead"],
          brief: "You admit that years ago, before you married, you gave a copy of the same book to a ship's officer called Peter Voss, and when you saw the cast you were terrified it was him. You still say you do not know the dead man, and you do not know how your number came to be in that copy.",
          line: { en: "Before I married, I gave that same book to a man. Peter Voss. A ship's officer. When you showed me that face I thought... I was afraid it was him. That's all. I swear that's all.", es: "Antes de casarme le regalé ese mismo libro a un hombre. Peter Voss. Oficial de barco. Cuando me mostró esa cara pensé... tuve miedo de que fuera él. Eso es todo. Le juro que es todo." } }
      ],
      quick: [
        { q: { en: "Do you know this man?", es: "¿Conoce a este hombre?" }, a: { en: "No.", es: "No." } },
        { q: { en: "Where were you on Monday night?", es: "¿Dónde estuvo el lunes en la noche?" }, a: { en: "Home. With my husband. I was off shift. Bed by ten. I heard nothing.", es: "En casa. Con mi marido. No tenía turno. A las diez en la cama. No oí nada." } },
        { q: { en: "Why would your number be in his book?", es: "¿Por qué estaría su número en su libro?" }, a: { en: "I've worked at three hospitals, detective. Half the city has had my number at some point. Ask them.", es: "He trabajado en tres hospitales, detective. Media ciudad ha tenido mi número alguna vez. Pregúnteles a ellos." } }
      ] },
    voss: { ch: 2, hidden: true, img: "voss.jpg", loops: { calm: "voss_calm.mp4", nervous: "voss_nervous.mp4" }, voice: "buttery", name: "Peter Voss", age: 56,
      role: { en: "Former ship's officer, harbour night watchman", es: "Ex oficial de barco, sereno del puerto" },
      persona: "Peter Voss, 56, former third officer on cargo ships, now night watchman at the Port Elden harbour gate. Weathered, unhurried, dry humour, a little sad. You are innocent and alive, and slightly amused to be thought dead.",
      story: "Twenty-two years ago, when you were at sea, a young nurse called Dana gave you a copy of 'A Garden of Quatrains' with an inscription. You still have it, last page and all. You have not seen her in twenty years. On Monday night you were on duty at the harbour gate from 18:00 to 06:00; the badge reader logs you every hour. If asked about the stencil brush in the suitcase: third officers on cargo ships use them to mark cargo, but so do sign painters and plenty of others.",
      deny: "You have nothing to hide. You do not know the dead man and will not guess his name.",
      composure: 100, secrets: [],
      quick: [
        { q: { en: "Did Dana Morrow give you a book?", es: "¿Dana Morrow le regaló un libro?" }, a: { en: "She did. Twenty-two years ago. Still got it, last page and all. Came out of a drawer for the first time in a decade when your lot knocked.", es: "Sí. Hace veintidós años. Todavía lo tengo, con última página y todo. Salió de un cajón por primera vez en una década cuando ustedes tocaron." } },
        { q: { en: "Where were you on Monday night?", es: "¿Dónde estuvo el lunes en la noche?" }, a: { en: "Harbour gate, six till six. The badge reader knows me better than my mother did.", es: "En el portón del puerto, de seis a seis. El lector de credenciales me conoce mejor que mi madre." } },
        { q: { en: "What do you make of the stencil brush in his suitcase?", es: "¿Qué le dice el pincel de estarcir de su maleta?" }, a: { en: "We used those at sea to mark cargo. Third officer's job. But sign painters use them too. Don't build a sailor out of a brush.", es: "En el mar los usábamos para marcar la carga. Trabajo del tercer oficial. Pero los pintores de letreros también los usan. No arme un marinero con un pincel." } }
      ] }
  },

  dispatch: [
    { id: "d_tip", when: { started: true }, delay: 45, from: "Sgt. Okafor",
      text: { en: "Pathologist says he has never been so sure a death was not natural and so unable to say why. Get the full toxicology moving. And a man who travels without a name usually left one somewhere. Try the station.", es: "El patólogo dice que nunca había estado tan seguro de que una muerte no fue natural y tan incapaz de decir por qué. Mande la toxicología completa. Y un hombre que viaja sin nombre suele haberlo dejado en alguna parte. Pruebe en la estación." } },
    { id: "d_tox", when: { labDone: "ev_autopsy" }, delay: 5, from: { en: "Toxicology lab", es: "Laboratorio de toxicología" }, gives: ["ev_tox"],
      text: { en: "Full screen on your beach man is back. Clean. I know, that is not what anyone wanted. Read the pathologist's note before you decide what it means.", es: "Volvió el análisis completo de su hombre de la playa. Limpio. Lo sé, no es lo que nadie quería. Lea la nota del patólogo antes de decidir qué significa." } },
    { id: "d_book", when: { ch: 2 }, delay: 20, from: { en: "Harlan police front desk", es: "Mesón de la policía de Harlan" }, gives: ["ev_book"],
      text: { en: "Detective, a man just walked in with a book he found in his car on Seacliff Terrace. The last page is torn out. He saw the appeal about the scrap. It is in your evidence now.", es: "Detective, acaba de entrar un hombre con un libro que encontró en su auto en Seacliff Terrace. Le falta la última página. Vio el llamado sobre el papelito. Ya está en su evidencia." } },
    { id: "d_genealogy", when: { labDone: "ev_hair" }, delay: 5, from: { en: "Forensic genealogist", es: "Genealogista forense" }, gives: ["ev_genealogy"],
      text: { en: "We have a family. Cousins on one line, all from Kellbrook. I can give you a proposed name. I cannot give you a cause of death, and I would not trust anyone who did.", es: "Tenemos una familia. Primos de una misma rama, todos de Kellbrook. Puedo darle un nombre propuesto. No puedo darle una causa de muerte, y yo no confiaría en nadie que se la diera." } },
    { id: "d_kellbrook", when: { found: "ev_genealogy" }, delay: 25, from: { en: "Kellbrook Police", es: "Policía de Kellbrook" }, gives: ["ev_arden_wife"],
      text: { en: "We spoke to the wife of the man your genealogist named. She has not seen him in two years. Her statement is attached. Some of it you will want to read twice.", es: "Hablamos con la esposa del hombre que nombró su genealogista. No lo ve hace dos años. Adjunto su declaración. Hay partes que va a querer leer dos veces." } }
  ],

  deductions: [
    { id: 1, ch: 1, q: { en: "Can his clothes tell us who he is?", es: "¿Su ropa puede decirnos quién es?" },
      concl: { en: "No, and that was deliberate. Every label was cut from his clothes, and the suitcase he left at the station himself, that morning, is stripped the same way, with the scissors and the orange thread still inside.", es: "No, y fue a propósito. Cada etiqueta fue recortada de su ropa, y la maleta que él mismo dejó en la estación esa mañana está despojada igual, con las tijeras y el hilo naranja todavía adentro." },
      needs: ["ev_labels", "ev_suitcase"],
      hints: [
        { en: "A man with nothing in his pockets left the rest somewhere.", es: "Un hombre sin nada en los bolsillos dejó el resto en algún lugar." },
        { en: "Examine his clothes at the mortuary, then ask the station about luggage nobody collected.", es: "Examine su ropa en la morgue y luego pregunte en la estación por equipaje que nadie retiró." },
        { en: "Attach the cut-out labels and the suitcase from the station.", es: "Adjunte las etiquetas recortadas y la maleta de la estación." } ] },
    { id: 2, ch: 1, q: { en: "How did he die?", es: "¿Cómo murió?" },
      concl: { en: "Nobody can say. A healthy heart, no injuries, organs that point to a poison, and a full screen that found none. Not natural, says the pathologist. Not proven, says the lab.", es: "Nadie puede decirlo. Un corazón sano, sin lesiones, órganos que apuntan a un veneno, y un análisis completo que no encontró ninguno. No fue natural, dice el patólogo. No está probado, dice el laboratorio." },
      needs: ["ev_autopsy", "ev_tox"],
      hints: [
        { en: "Start with the body, then wait for the chemistry.", es: "Empiece por el cuerpo y luego espere la química." },
        { en: "Read the post-mortem and send it to the lab for full toxicology.", es: "Lea la autopsia y mándela al laboratorio para la toxicología completa." },
        { en: "Attach the post-mortem report and the toxicology report.", es: "Adjunte el informe de autopsia y el informe toxicológico." } ] },
    { id: 3, ch: 2, q: { en: "What ties him to Seacliff Terrace?", es: "¿Qué lo vincula con Seacliff Terrace?" },
      concl: { en: "The scrap in his waistband was torn from a book thrown into a car on Seacliff Terrace, and the number in that book belongs to a nurse who lives 400 m from where he died.", es: "El papelito de su pretina se arrancó de un libro que alguien tiró dentro de un auto en Seacliff Terrace, y el número de ese libro es de una enfermera que vive a 400 m de donde murió." },
      needs: ["ev_book", "ev_page_match", "ev_number"],
      hints: [
        { en: "Three words came from somewhere. So did the book they came from.", es: "Tres palabras salieron de alguna parte. También el libro del que salieron." },
        { en: "Compare the scrap with the book at the front desk, then trace the number on the back cover.", es: "Compare el papelito con el libro en el mesón y luego rastree el número de la contratapa." },
        { en: "Attach the book from the car, the torn edge comparison and the number on the back cover.", es: "Adjunte el libro del auto, la comparación del borde rasgado y el número de la contratapa." } ] },
    { id: 4, ch: 2, q: { en: "Who is the man on the beach?", es: "¿Quién es el hombre de la playa?" },
      concl: { en: "Not Peter Voss: Voss is alive, on shift that night, with his copy intact. DNA genealogy proposes Michael Arden of Kellbrook, never reported missing. A strong lead to a name, not yet confirmed, and silent on how he died.", es: "No es Peter Voss: Voss está vivo, estaba de turno esa noche y su ejemplar está intacto. La genealogía genética propone a Michael Arden de Kellbrook, nunca denunciado como desaparecido. Una pista sólida hacia un nombre, aún sin confirmar, y que no dice nada de cómo murió." },
      needs: ["ev_genealogy", "ev_voss_copy"],
      hints: [
        { en: "The nurse was afraid of a particular face. Find out whose, and ask his hair who he was.", es: "La enfermera le tenía miedo a una cara en particular. Averigüe de quién, y pregúntele a su cabello quién era." },
        { en: "Show Dana the cast and the book until she names someone, find him, and send the hairs from the mould to the lab.", es: "Muéstrele a Dana el molde y el libro hasta que nombre a alguien, búsquelo, y mande los cabellos del molde al laboratorio." },
        { en: "Attach the genetic genealogy report and Peter Voss's copy.", es: "Adjunte el informe de genealogía genética y el ejemplar de Peter Voss." } ] },
    { id: 5, ch: 2, q: { en: "Can the pencilled letters be read?", es: "¿Se pueden leer las letras a lápiz?" },
      concl: { en: "Not yet, maybe never. They look like the first letters of words, not a true cipher. Without the text they stand for, any reading is a guess.", es: "Todavía no, quizás nunca. Parecen las primeras letras de palabras, no un cifrado real. Sin el texto al que corresponden, cualquier lectura es una suposición." },
      needs: ["ev_code", "ev_book"],
      hints: [
        { en: "Look closer at the back cover.", es: "Mire de cerca la contratapa." },
        { en: "Send the letters to the cipher unit.", es: "Mande las letras a la unidad de cifrado." },
        { en: "Attach the pencilled letters and the book from the car.", es: "Adjunte las letras a lápiz y el libro del auto." } ] }
  ],

  accuse: {
    open: true,
    labels: {
      who: { en: "What best explains his death?", es: "¿Qué explica mejor su muerte?" },
      weapon: { en: "What best shows how he died", es: "Qué muestra mejor cómo murió" },
      entry: { en: "What ties him to Harlan Beach", es: "Qué lo vincula con la playa Harlan" } },
    suspects: [
      { id: "self", pts: 40, name: { en: "He took his own life, and made sure he would not be named", es: "Se quitó la vida, y se aseguró de que nadie supiera su nombre" } },
      { id: "met", pts: 25, name: { en: "He was poisoned by someone he had come to meet", es: "Lo envenenó alguien con quien había venido a encontrarse" } },
      { id: "natural", pts: 5, name: { en: "Natural causes: a sudden illness", es: "Causas naturales: una enfermedad repentina" } },
      { id: "dana", pts: 5, name: "Dana Morrow" },
      { id: "voss", pts: 0, name: "Peter Voss" } ],
    guilty: [],
    motives: [
      { id: "end", pts: 30, label: { en: "He meant to end his life quietly, without a name: the cut labels, the hidden \"It is ended\"", es: "Quería terminar su vida en silencio, sin nombre: las etiquetas recortadas, el \"Se ha terminado\" escondido" } },
      { id: "past", pts: 15, label: { en: "He came to find someone from his past, and the meeting went wrong", es: "Vino a buscar a alguien de su pasado, y el encuentro salió mal" } },
      { id: "silence", pts: 10, label: { en: "He knew something, and someone needed him silent", es: "Sabía algo, y alguien necesitaba que callara" } },
      { id: "none", pts: 5, label: { en: "No motive: his body simply failed", es: "Ningún motivo: su cuerpo simplemente falló" } } ],
    weaponOk: ["ev_tox", "ev_autopsy"],
    entry: ["ev_book", "ev_page_match", "ev_number"]
  },

  debrief: {
    happened: { en: "What investigators know: a fit, healthy man arrived in Port Elden on Monday morning, left a suitcase at the station with every label removed, took a bus to Harlan instead of the train he had paid for, and was seen alive on the beach at 19:20. He died around 02:00, against the sea wall, with clean shoes, no wallet, no phone and every label cut from his clothes. In a hidden pocket he carried three words, \"It is ended\", torn from a rare book that turned up in a car 400 m away with a nurse's number and five lines of letters inside. DNA genealogy points to Michael Arden of Kellbrook, a quiet man who once said he would go where nobody knew him and stop.\n\nWhat they do not know: what killed him. The organs suggested poison; the laboratory found none. Whether he took it himself or was given it. Who the man at the top of the steps was, if he was anyone. Why the nurse's number was in the book, and what the letters say. The best reading of the evidence leans towards a man who chose to die without a name, but it is a reading, not a proof. The file stays open.", es: "Lo que los investigadores saben: un hombre sano y en buena forma llegó a Port Elden el lunes en la mañana, dejó una maleta en la estación sin ninguna etiqueta, tomó un bus a Harlan en vez del tren que había pagado, y fue visto vivo en la playa a las 19:20. Murió cerca de las 02:00, contra el malecón, con los zapatos limpios, sin billetera, sin teléfono y con todas las etiquetas de su ropa recortadas. En un bolsillo oculto llevaba tres palabras, \"Se ha terminado\", arrancadas de un libro raro que apareció en un auto a 400 m, con el número de una enfermera y cinco líneas de letras adentro. La genealogía genética apunta a Michael Arden de Kellbrook, un hombre callado que una vez dijo que se iría donde nadie lo conociera, y ahí se detendría.\n\nLo que no saben: qué lo mató. Los órganos sugerían un veneno; el laboratorio no encontró ninguno. Si lo tomó él mismo o se lo dieron. Quién era el hombre de lo alto de la escalera, si es que era alguien. Por qué el número de la enfermera estaba en el libro, y qué dicen las letras. La mejor lectura de la evidencia se inclina por un hombre que eligió morir sin nombre, pero es una lectura, no una prueba. El expediente sigue abierto." },
    real: { en: "Inspired by an unsolved case from Adelaide, Australia. On 1 December 1948 a well-dressed man was found dead on a beach, propped against the sea wall. He carried no identification, and the labels had been cut from his clothes. The cause of death was never established: poisoning was suspected, but no poison was found. A tiny rolled scrap of paper printed with the words \"Tamam Shud\", \"it is ended\", was found in a hidden fob pocket; it had been torn from a rare edition of a collection of Persian poetry. A copy with that page missing was later handed in after it was found in a car. It held pencilled letters that looked like a code, which has never been broken, and the phone number of a nurse who lived nearby; she said she did not know him. A suitcase he had left at the railway station also had its labels removed. In 2022 researchers proposed an identity using DNA genealogy. How he died, and why, remains unknown, and no one has ever been shown to have harmed him.", es: "Inspirado en un caso sin resolver de Adelaida, Australia. El 1 de diciembre de 1948 se halló a un hombre bien vestido muerto en una playa, apoyado contra el malecón. No llevaba identificación, y las etiquetas de su ropa habían sido recortadas. Nunca se estableció la causa de muerte: se sospechó un envenenamiento, pero no se encontró ningún veneno. En un bolsillo relojero oculto se halló un diminuto papel enrollado con las palabras impresas \"Tamam Shud\", \"se ha terminado\"; había sido arrancado de una edición rara de una colección de poesía persa. Más tarde se entregó un ejemplar al que le faltaba esa página, hallado en un auto. Tenía letras a lápiz que parecían un código, que nunca se ha descifrado, y el número de teléfono de una enfermera que vivía cerca; ella dijo que no lo conocía. Una maleta que él había dejado en la estación de trenes también tenía las etiquetas arrancadas. En 2022 unos investigadores propusieron una identidad mediante genealogía genética. Cómo murió, y por qué, sigue sin saberse, y nunca se ha demostrado que alguien le hiciera daño." },
    fact: { en: "From the real case: the well-dressed man against the sea wall, no identification, labels cut from his clothes, a death that looked like poisoning with no poison found, the rolled scrap meaning \"it is ended\" in a hidden fob pocket, the rare book of Persian poetry found in a car with the last page torn out, the pencilled letters that were never decoded, a nurse's number in the book and her denial, the suitcase at the station with labels removed, and an identity proposed through DNA genealogy.\n\nInvented for the game: every name and place, the present-day setting, the late witness at the top of the steps, Peter Voss and his copy, the estranged wife's words, the \"ARD\" laundry tag, the exact wording of the letters, and every theory's score.", es: "Del caso real: el hombre bien vestido contra el malecón, sin identificación, las etiquetas recortadas de su ropa, una muerte que parecía envenenamiento sin veneno encontrado, el papelito enrollado que significaba \"se ha terminado\" en un bolsillo relojero oculto, el libro raro de poesía persa hallado en un auto con la última página arrancada, las letras a lápiz nunca descifradas, el número de una enfermera en el libro y su negativa, la maleta de la estación sin etiquetas y una identidad propuesta mediante genealogía genética.\n\nInventado para el juego: todos los nombres y lugares, la época actual, la testigo tardía en lo alto de la escalera, Peter Voss y su ejemplar, las palabras de la esposa separada, la etiqueta de lavandería \"ARD\", el texto exacto de las letras y el puntaje de cada teoría." }
  }
});
